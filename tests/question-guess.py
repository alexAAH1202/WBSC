#!/usr/bin/env python3
"""How easy is it to pick the right answer from the wording alone, without knowing anything about umpiring?

  python3 tests/question-guess.py [questions.js] [answers.json]

Simulates a "test-wise" candidate who never read the manuals. Two kinds of guesser:
  1. Single rules a test-wise person uses: pick the longest option, the one that repeats words from the question,
     the one most like the other options ("convergence"), the one without absolute words, the most qualified one,
     the most specific one (numbers, quoted calls), the odd one out, and so on.
  2. A learned guesser: a model trained on the wording features of all the OTHER modules' questions and answers
     (leave-one-module-out), then tested on the module it never saw. This finds combinations of cues that no
     single rule catches. It is the strictest test here: it is told which answers were right in other modules.
Each result is compared with blind guessing (1 in 4) and given a p-value: the chance of doing that well by luck.
A guesser that does no better than chance means the wording does not give the answer away.
Needs numpy. Reads private/answers.json for the marked assessments (git-ignored).
"""
import json, math, os, re, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STOP = set('a an the of to and or in on at for by with from as is are be been was were it its this that their they them '
           'you your what which who when where why how does do should must may can will not no if then than into out up '
           'about over under after before while there here one two'.split())
ABS = re.compile(r"\b(always|never|regardless|every|in all cases|at all times|no matter|without exception|automatically|"
                 r"whatever|must always|must never|immediately|straight away|at once)\b", re.I)
ONLY = re.compile(r"\b(only|all|every|everything|any|none|nothing|solely|alone|exclusively)\b", re.I)
HEDGE = re.compile(r"\b(generally|usually|typically|normally|depending|depends|subject to|where possible|if needed|if necessary|"
                   r"unless|may|might|can|about|approximately|around|if|when|as the play)\b", re.I)
NEG = re.compile(r"\b(not|no|without|never|nothing|none)\b", re.I)


def load(qpath, apath):
    s = open(qpath, encoding='utf8').read()
    bank = json.loads(s[s.index('var QUIZ_BANK = ') + 16: s.rindex('};') + 1])
    ans = json.load(open(apath, encoding='utf8'))
    items = []
    for key, v in bank.items():
        for i, q in enumerate(v['questions']):
            c = ans[key][i] if key.endswith('-pca') else q.get('correct')
            if c is None:
                continue
            items.append({'key': key, 'mod': key[1:3], 'n': i + 1, 'q': q['q'] + ' ' + ' '.join(q.get('statements', [])),
                          'opts': q['options'], 'c': c})
    return items


def words(t):
    return [w for w in re.findall(r"[a-z0-9']+", t.lower()) if w not in STOP]


def jacc(a, b):
    a, b = set(a), set(b)
    return len(a & b) / len(a | b) if a | b else 0.0


def features(item):
    opts = item['opts']
    n = len(opts)
    L = np.array([len(o) for o in opts], float)
    W = [words(o) for o in opts]
    qw = words(item['q'])
    first = [o.split()[0].lower() if o.split() else '' for o in opts]
    rows = []
    for i, o in enumerate(opts):
        others = [j for j in range(n) if j != i]
        conv = np.mean([jacc(W[i], W[j]) for j in others]) if others else 0
        rows.append([
            (L[i] - L.mean()) / (L.std() + 1e-9),                       # relative length
            float(L[i] == L.max()), float(L[i] == L.min()),             # longest / shortest
            jacc(W[i], qw),                                             # echoes the question
            conv,                                                       # convergence (most like the others)
            float(bool(ABS.search(o))), float(bool(ONLY.search(o))),    # absolutes, "only"/"all"
            float(bool(HEDGE.search(o))),                               # qualified
            float(bool(re.search(r'\d', o))), float('"' in o or '“' in o),   # specific: numbers, quoted calls
            float(sum(first[j] == first[i] for j in others) == 0),      # odd one out by first word
            float(bool(NEG.search(o))),                                 # negation
            o.count(',') + o.count(';') + o.count(':'),                 # number of clauses
            float(bool(re.search(r'\b(both|neither|all of the above|none of the above)\b', o, re.I))),
        ])
    F = np.array(rows, float)
    # centre each feature within the question: only differences between options matter
    return F - F.mean(axis=0)


RULES = {
    'longest option': lambda F: F[:, 0],
    'shortest option': lambda F: -F[:, 0],
    'repeats words from the question': lambda F: F[:, 3],
    'most like the other options (convergence)': lambda F: F[:, 4],
    'no absolute words ("always", "never"...)': lambda F: -F[:, 5],
    'no "only"/"all"/"every"': lambda F: -F[:, 6],
    'most qualified ("generally", "if", "about"...)': lambda F: F[:, 7],
    'most specific (numbers, quoted calls)': lambda F: F[:, 8] + F[:, 9],
    'odd one out (different first word)': lambda F: F[:, 10],
    'no negative words': lambda F: -F[:, 11],
    'most clauses (commas, semicolons)': lambda F: F[:, 12],
}


def score_pick(scores, c):
    """Credit for a guess: 1 if the right answer is the unique top score; split evenly when tied."""
    top = np.isclose(scores, scores.max())
    return top[c] / top.sum()


def fit(Fs, cs, l2=1.0, iters=400, lr=0.1):
    d = Fs[0].shape[1]
    w = np.zeros(d)
    for _ in range(iters):
        g = l2 * w / len(Fs)
        for F, c in zip(Fs, cs):
            z = F @ w
            p = np.exp(z - z.max()); p /= p.sum()
            g += (F.T @ p - F[c]) / len(Fs)
        w -= lr * g
    return w


def pvalue(k, probs):
    """P(score >= k) for independent questions with success probabilities probs (exact, by convolution)."""
    dist = np.zeros(1)
    dist[0] = 1
    for p in probs:
        dist = np.convolve(dist, [1 - p, p])
    k = int(math.ceil(k - 1e-9))
    return float(dist[k:].sum())


def report(items, title):
    feats = [features(it) for it in items]
    chance = [1 / len(it['opts']) for it in items]
    print('\n' + title)
    print('%d questions; blind guessing scores %.1f%% on average' % (len(items), 100 * np.mean(chance)))
    print('\n  Single rules (whole bank)                      right    p-value')
    best = None
    for name, rule in RULES.items():
        k = sum(score_pick(rule(F), it['c']) for F, it in zip(feats, items))
        p = pvalue(k, chance)
        print('  %-45s %5.1f%%   %s' % (name, 100 * k / len(items), ('%.3f' % p) if p >= 0.001 else '<0.001'))
        if best is None or k > best[1]:
            best = (name, k)
    # learned guesser, leave one module out
    mods = sorted(set(it['mod'] for it in items))
    print('\n  Learned guesser (trained on the other modules)   right    chance   p-value')
    tot_k, tot_ch = 0, []
    for m in mods:
        tr = [(F, it['c']) for F, it in zip(feats, items) if it['mod'] != m]
        te = [(F, it) for F, it in zip(feats, items) if it['mod'] == m]
        w = fit([x[0] for x in tr], [x[1] for x in tr])
        k = sum(score_pick(F @ w, it['c']) for F, it in te)
        ch = [1 / len(it['opts']) for _, it in te]
        tot_k += k; tot_ch += ch
        p = pvalue(k, ch)
        print('  Module %s  %2d questions                          %5.1f%%   %5.1f%%   %s' % (
            m, len(te), 100 * k / len(te), 100 * np.mean(ch), ('%.3f' % p) if p >= 0.001 else '<0.001'))
    p = pvalue(tot_k, tot_ch)
    print('  All modules                                       %5.1f%%   %5.1f%%   %s' % (
        100 * tot_k / len(items), 100 * np.mean(tot_ch), ('%.3f' % p) if p >= 0.001 else '<0.001'))
    return feats


if __name__ == '__main__':
    qp = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'questions.js')
    ap = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'private', 'answers.json')
    report(load(qp, ap), 'Guessing from wording alone: ' + os.path.relpath(qp, ROOT))
