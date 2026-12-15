#!/usr/bin/env python3
"""Question bank spreadsheet: export, wording check and import (needs: pip install openpyxl).

  python3 tests/question-bank.py export   -> private/WBSC-question-bank.xlsx (CONFIDENTIAL: holds the answers to the marked assessments)
  python3 tests/question-bank.py import private/WBSC-question-bank.xlsx [--dry-run]
                                          -> updates questions.js and private/answers.json, rebuilds private/ANSWER_KEY.json
  python3 tests/question-bank.py audit    -> prints the wording check (also a column of the export)

One tab per assessment ("M01 Practice", "M01 Assessment", ...). Each row is a question; the row order is the pool order.
ID: M06.8 = Module 06 assessment question 8 (the id in the Monday summary and the Director's Questions tab); P06.2 = practice.
To edit: change the text, options, Correct (a letter), reference or explanation. To add a question, add a row (leave ID blank).
To remove one, clear its Question cell. Fingerprint and Wording check are for information and are ignored on import.
After an import: paste private/ANSWER_KEY.json into the ANSWER_KEY Script property if a marked assessment changed, and add the
Spanish for each changed question (the import lists them; see i18n/README.md: run node tests/i18n-extract.js, translate,
rebuild), then run the tests. Removing or reordering questions renumbers the ids after them.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QJS = os.path.join(ROOT, 'questions.js')
ANS = os.path.join(ROOT, 'private', 'answers.json')
OUT = os.path.join(ROOT, 'private', 'WBSC-question-bank.xlsx')
LETTERS = 'ABCDEFGH'
NOPTS = 4
HEAD = ['ID', 'Question', 'Statements (one per line)'] + ['Option ' + LETTERS[i] for i in range(NOPTS)] + \
       ['Correct (letter)', 'Correct answer (for reading)', 'Manual reference', 'Explanation (why)', 'Group',
        'Keep option order (Yes = do not shuffle)', 'Fingerprint', 'Wording check']


def load_js():
    s = open(QJS, encoding='utf8').read()
    i = s.index('var QUIZ_BANK = ') + len('var QUIZ_BANK = ')
    j = s.rindex('};') + 1
    return s, i, j, json.loads(s[i:j])


def fp(q):
    h, t = 0x811c9dc5, q['q'] + '|' + '|'.join(q['options'])
    # JavaScript works on UTF-16 code units; mirror that exactly
    units = []
    for ch in t:
        b = ch.encode('utf-16-le')
        units += [b[k] | (b[k + 1] << 8) for k in range(0, len(b), 2)]
    for u in units:
        h ^= u
        h = (h * 0x01000193) & 0xffffffff
    return '%08x' % h


def tab_name(key):
    return 'M%s %s' % (key[1:3], 'Assessment' if key.endswith('-pca') else 'Practice')


def qid(key, n):
    return '%s%s.%d' % ('M' if key.endswith('-pca') else 'P', key[1:3], n)


# ---------------------------------------------------------------- wording check
ABSOLUTE = re.compile(r"\b(always|never|regardless|every (?:case|time|play|situation)|in all cases|at all times|under no circumstances|"
                      r"no matter|without exception|only ever|must always|must never|automatically|whatever happens)\b", re.I)
ONLY = re.compile(r"\b(only|all|every|everything|any time|none|nothing)\b", re.I)
HEDGE = re.compile(r"\b(generally|usually|typically|normally|depending|depends|subject to|as the play develops|where possible|"
                   r"if (?:needed|necessary|possible)|unless|when (?:the|a|there)|according to)\b", re.I)


def wording_flags(q, correct):
    opts, flags = q['options'], []
    if correct is None or correct >= len(opts):
        return ''
    lens = [len(o) for o in opts]
    others = [l for i, l in enumerate(lens) if i != correct]
    if others and lens[correct] > 1.3 * max(others) and lens[correct] - max(others) >= 15:
        flags.append('right answer is clearly the longest')
    elif others and lens[correct] > 1.1 * max(others) and lens[correct] - max(others) >= 6:
        flags.append('right answer is the longest')
    only_wrong = [i for i, o in enumerate(opts) if i != correct and ONLY.search(o)]
    if only_wrong and not ONLY.search(opts[correct]):
        flags.append('"only"/"all"/"every" only in wrong options: ' + ', '.join(LETTERS[i] for i in only_wrong))
    wrong_abs = [i for i, o in enumerate(opts) if i != correct and ABSOLUTE.search(o)]
    if wrong_abs and not ABSOLUTE.search(opts[correct]):
        flags.append('absolute words ("always", "never", "regardless"...) only in wrong options: ' + ', '.join(LETTERS[i] for i in wrong_abs))
    if HEDGE.search(opts[correct]) and not any(HEDGE.search(o) for i, o in enumerate(opts) if i != correct):
        flags.append('only the right answer is qualified ("generally", "depending on"...)')
    return '; '.join(flags)


def answers():
    return json.load(open(ANS, encoding='utf8')) if os.path.exists(ANS) else {}


def correct_of(key, i, q, ans):
    if key.endswith('-pca'):
        a = ans.get(key)
        return a[i] if a and i < len(a) else None
    return q.get('correct')


# ---------------------------------------------------------------- export
def export(path=OUT):
    from openpyxl import Workbook
    from openpyxl.styles import Font, Alignment, PatternFill
    from openpyxl.utils import get_column_letter
    _, _, _, bank = load_js()
    ans = answers()
    if not ans:
        sys.exit('private/answers.json is missing: rebuild it first (see tests/answer-key-build.js)')
    wb = Workbook()
    ix = wb.active
    ix.title = 'Index'
    hdr, fill = Font(bold=True, color='FFFFFF'), PatternFill('solid', fgColor='333333')
    wrap = Alignment(wrap_text=True, vertical='top')
    ix.append(['WBSC Umpire Mechanics - question bank (CONFIDENTIAL: holds the answers to the marked assessments; never share with candidates)'])
    ix['A1'].font = Font(bold=True, size=13)
    for line in [
        'ID: M06.8 = Module 06 assessment, question 8. It is the id in the Monday summary email and on the Director page\'s Questions tab. P = practice.',
        'Fingerprint matches column C of the "Question stats" tab of the results Sheet.',
        'To edit: change the wording, options, Correct (a letter), reference or explanation, then send the file back to be imported.',
        'To add a question: add a row and leave the ID blank. To remove one: clear its Question cell. Marked assessments keep a pool of 20.',
        'Wording check: hints that the right answer may be guessable from its wording rather than its substance (see the UAT feedback).',
        '']:
        ix.append([line])
    ix.append(['Tab', 'Module', 'Title', 'Type', 'Questions in pool', 'Asked per attempt', 'Wording flags'])
    for c in ix[ix.max_row]:
        c.font, c.fill = hdr, fill
    for key in sorted(bank, key=lambda k: (k[1:3], k.endswith('-pca'))):
        v = bank[key]
        draw = str(v.get('draw', 'all'))
        if v.get('drawGroups'):
            draw += ' (' + ', '.join('%d from %s' % (n, g) for g, n in v['drawGroups'].items()) + ', the rest from the main pool)'
        ws = wb.create_sheet(tab_name(key))
        ws.append(HEAD)
        for c in ws[1]:
            c.font, c.fill, c.alignment = hdr, fill, wrap
        nflag = 0
        for i, q in enumerate(v['questions']):
            c = correct_of(key, i, q, ans)
            flags = wording_flags(q, c)
            nflag += bool(flags)
            opts = q['options'] + [''] * (NOPTS - len(q['options']))
            ws.append([qid(key, i + 1), q['q'], '\n'.join('%d. %s' % (k + 1, s) for k, s in enumerate(q.get('statements', [])))] + opts +
                      [LETTERS[c] if c is not None else '', q['options'][c] if c is not None else '', q.get('ref', ''), q.get('why', ''),
                       q.get('group', ''), 'Yes' if q.get('shuffle') is False else '', fp(q), flags])
        ix.append([tab_name(key), v['moduleShort'], v['title'], v['kind'], len(v['questions']), draw, nflag])
        widths = [8, 50, 30] + [30] * NOPTS + [9, 30, 34, 40, 7, 11, 10, 36]
        for k, w in enumerate(widths):
            ws.column_dimensions[get_column_letter(k + 1)].width = w
        for row in ws.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = wrap
        ws.freeze_panes = 'C2'
    for k, w in enumerate([18, 14, 48, 34, 10, 40, 12]):
        ix.column_dimensions[get_column_letter(k + 1)].width = w
    os.makedirs(os.path.dirname(path), exist_ok=True)
    wb.save(path)
    print('wrote', os.path.relpath(path, ROOT))


# ---------------------------------------------------------------- audit
def audit():
    _, _, _, bank = load_js()
    ans = answers()
    total = 0
    for key in sorted(bank, key=lambda k: (k[1:3], k.endswith('-pca'))):
        rows = [(qid(key, i + 1), wording_flags(q, correct_of(key, i, q, ans))) for i, q in enumerate(bank[key]['questions'])]
        rows = [r for r in rows if r[1]]
        total += len(rows)
        print('%-15s %2d of %2d flagged' % (tab_name(key), len(rows), len(bank[key]['questions'])))
        for r in rows:
            print('   %-7s %s' % r)
    print('total flagged:', total)


# ---------------------------------------------------------------- import
def cell(v):
    return '' if v is None else str(v).strip()


def import_(path, dry):
    from openpyxl import load_workbook
    src, i0, j0, bank = load_js()
    ans = answers()
    wb = load_workbook(path, data_only=True)
    names = {tab_name(k): k for k in bank}
    errors, report, retranslate, new_ans = [], [], [], dict(ans)
    for ws in wb.worksheets:
        if ws.title == 'Index':
            continue
        key = names.get(ws.title)
        if not key:
            errors.append('unknown tab "%s" (tabs must keep their names)' % ws.title)
            continue
        head = [cell(c.value) for c in ws[1]]
        col = {h: k for k, h in enumerate(head)}
        for alias, h in (('Correct', 'Correct (letter)'), ('Statements', 'Statements (one per line)'),
                         ('Keep option order', 'Keep option order (Yes = do not shuffle)')):
            if alias in col and h not in col:   # older or hand-made workbooks
                col[h] = col[alias]
        need = ['ID', 'Question', 'Correct (letter)', 'Manual reference'] + ['Option ' + LETTERS[k] for k in range(NOPTS)]
        missing = [h for h in need if h not in col]
        if missing:
            errors.append('%s: missing column(s) %s' % (ws.title, ', '.join(missing)))
            continue
        old = bank[key]['questions']
        new_qs, new_c = [], []
        for r in ws.iter_rows(min_row=2, values_only=True):
            g = lambda h: cell(r[col[h]]) if h in col and col[h] < len(r) else ''
            if not g('Question'):
                continue
            where = '%s row "%s"' % (ws.title, g('ID') or g('Question')[:40])
            opts = [g('Option ' + LETTERS[k]) for k in range(NOPTS)]
            while opts and not opts[-1]:
                opts.pop()
            if len(opts) < 2 or '' in opts:
                errors.append(where + ': needs at least two options, with no gaps')
                continue
            raw = g('Correct (letter)')
            m = re.match(r'^\s*([A-Za-z])\s*(?:[:.)]\s*(.*))?$', raw, re.S)
            letter = m.group(1).upper() if m and (m.group(2) is not None or len(raw.strip()) == 1) else ''
            text = (m.group(2) if m and m.group(2) is not None else ('' if letter else raw)).strip()
            if text:   # "C: answer text" or just the answer text: it must match an option
                hit = [LETTERS[k] for k, o in enumerate(opts) if o.strip() == text]
                if not hit and letter:   # a letter was given: it decides; the copied text is only for reading
                    report.append(where + ': Correct is %s; its copied text differs from option %s (letter used)' % (letter, letter))
                    hit = [letter]
                if not hit:
                    errors.append(where + ': the Correct text does not match any option')
                    continue
                if letter and letter not in hit:
                    errors.append(where + ': Correct says %s but its text is option %s' % (letter, hit[0]))
                    continue
                letter = hit[0]
            if not letter or LETTERS.find(letter) < 0 or LETTERS.index(letter) >= len(opts):
                errors.append(where + ': Correct must be one of ' + ', '.join(LETTERS[:len(opts)]))
                continue
            if not g('Manual reference'):
                errors.append(where + ': a manual reference is required')
                continue
            q = {'q': g('Question')}
            st = [re.sub(r'^\s*\d+[.)]\s*', '', s).strip() for s in g('Statements (one per line)').split('\n') if s.strip()]
            if st:
                q['statements'] = st
            q['options'] = opts
            c = LETTERS.index(letter)
            if key.endswith('-mkc'):
                q['correct'] = c
            q['ref'] = g('Manual reference')
            if g('Explanation (why)'):
                q['why'] = g('Explanation (why)')
            if g('Group'):
                q['group'] = g('Group')
            if g('Keep option order (Yes = do not shuffle)').lower().startswith('y'):
                q['shuffle'] = False
            # keep the stored question untouched (same key order) when nothing changed
            same = next((o for o in old if o == q), None)
            new_qs.append(same if same is not None else q)
            new_c.append(c)
        if errors:
            continue
        v = bank[key]
        oldfp = [fp(q) for q in old]
        changed = [qid(key, k + 1) for k, q in enumerate(new_qs) if fp(q) not in oldfp]
        removed = len([f for f in oldfp if f not in [fp(q) for q in new_qs]])
        if key.endswith('-pca'):
            if len(new_qs) < v.get('draw', 0):
                errors.append('%s: %d questions but each attempt asks %d' % (ws.title, len(new_qs), v['draw']))
            for g_, n in (v.get('drawGroups') or {}).items():
                if sum(1 for q in new_qs if q.get('group') == g_) < n:
                    errors.append('%s: needs at least %d question(s) in group %s' % (ws.title, n, g_))
        moved = key.endswith('-pca') and [fp(q) for q in new_qs] != oldfp
        if changed or removed or moved or (key.endswith('-pca') and new_c != ans.get(key)):
            report.append('%s: %d -> %d question(s), %d new or edited%s%s' % (
                ws.title, len(old), len(new_qs), len(changed), (' (' + ', '.join(changed) + ')') if changed else '',
                '; marked: paste the new ANSWER_KEY' if key.endswith('-pca') else ''))
        retranslate += changed
        v['questions'] = new_qs
        if key.endswith('-pca'):
            new_ans[key] = new_c
    if errors:
        print('Nothing was changed. Please fix:')
        for e in errors:
            print('  -', e)
        sys.exit(1)
    if not report:
        print('No changes.')
        return
    print('\n'.join(report))
    if retranslate:
        print('Needs Spanish (i18n/src/q-es.tsv, see i18n/README.md):', ', '.join(retranslate))
    if dry:
        print('(dry run: nothing written)')
        return
    out = src[:i0] + json.dumps(bank, indent=2, ensure_ascii=False) + src[j0:]
    open(QJS, 'w', encoding='utf8').write(out)
    json.dump(new_ans, open(ANS, 'w', encoding='utf8'))
    subprocess.run(['node', os.path.join(ROOT, 'tests', 'answer-key-build.js')], check=True)
    print('Updated questions.js and private/answers.json; rebuilt private/ANSWER_KEY.json.')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('export', 'import', 'audit'):
        sys.exit(__doc__)
    if a[0] == 'export':
        export(a[1] if len(a) > 1 and not a[1].startswith('-') else OUT)
    elif a[0] == 'audit':
        audit()
    else:
        if len(a) < 2:
            sys.exit('usage: import <file.xlsx> [--dry-run]')
        import_(a[1], '--dry-run' in a)
