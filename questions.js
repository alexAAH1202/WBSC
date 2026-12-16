// The question bank for assessment-widget.html. Add or edit questions here; the page itself does not need to change.
// Each assessment is one entry: { module, moduleShort, kind, title, nextLabel, nextHref, questions: [...] }.
// A question is { q, options: [..], correct: <index into options>, ref: 'manual section to revisit', why: 'optional explanation' }.
// MARKED assessments ('-pca') have NO `correct` here: the site is public and the answers are marked by the server (Code.gs).
// The right answers live in private/answers.json (git-ignored) and in the ANSWER_KEY Script property. After adding or editing a
// marked question, add its answer to private/answers.json (same position), run `node tests/answer-key-build.js`, and paste
// private/ANSWER_KEY.json into the ANSWER_KEY Script property. Practice ('-mkc') questions keep `correct`: they are unmarked.
// Optional: `statements: ['...', '...']` lists numbered statements under the question (for "Which statements..." questions whose
// options say "Statements 1 and 2 only"), and `shuffle: false` keeps the options in the written order (needed for "All of the above").
// `why` is optional. It is shown after the answer in practice, after a correct answer in the marked assessment,
// and in the end-of-attempts review. Leave it out and nothing extra is shown.
// Any number of questions works: the pass mark is 85% of however many are asked (the server decides).
// draw: optional, on a marked assessment. If present, each attempt asks that many questions chosen at random from the longer
// list in `questions` (preferring ones the learner did not see last time). The pass mark is 85% of `draw`. In a language other
// than English only questions that have a translation are drawn, so a new question can be added in English first.
// watchFirst: "presentations.html#..." makes the page ask the learner to confirm they have watched that presentation before the questions start.
// kind 'Presentation Competency Assessment' is the marked, recorded one; 'Manual Knowledge Check' is unmarked practice.
// Run `node tests/bank.test.js` after editing.

var QUIZ_BANK = {
  "m01-mkc": {
    "module": "Module 01 — Foundations Learning Guide",
    "moduleShort": "Module 01",
    "kind": "Manual Knowledge Check",
    "title": "Foundations Learning Guide",
    "nextLabel": "Continue to Presentations - Foundations to Appendix 4",
    "nextHref": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "Using Good Pelvic Alignment (GPA), where should the Plate Umpire's navel point?",
        "options": [
          "Between the centre and the outside front corner of the plate",
          "At the inside front corner, toward the batter's hands",
          "Straight at the pitcher, square to the pitcher's plate",
          "Between the centre and the inside front corner of the plate"
        ],
        "correct": 0,
        "ref": "Foundations Learning Guide, section 9.6.5 Good Pelvic Alignment (GPA), page 80",
        "why": "With hips and shoulders at about 15 degrees to the pitcher, the navel points between the centre of the front of home plate and no further than the outside front corner. The feet then fall naturally into a heel-and-toe stance.",
        "shuffle": false
      },
      {
        "q": "Your tag-play start becomes a force play. Why does the guide warn against moving diagonally toward the base?",
        "options": [
          "You stay the same distance away, so the angle barely improves",
          "You end up too far from the base, unable to judge the runner's touch",
          "You move into the path of the throw from the fielder",
          "You turn your back on the batter-runner and on the incoming throw"
        ],
        "correct": 0,
        "ref": "Foundations Learning Guide, section 9.9.3 Base Calls, \"Moving from Runner on base starting positions to force play positioning\", page 93",
        "why": "Moving diagonally toward the base largely keeps the same working distance, which limits the angle and the visual separation. Moving at right angles or more to the baseline creates both."
      },
      {
        "q": "You have no doubt that a swipe tag was made. Which call does the guide recommend?",
        "options": [
          "A point with a strong \"Tag!\", then a selling out signal",
          "A routine out signal, with no verbal description of the tag",
          "A point with a strong \"No tag!\", then a safe signal",
          "A quiet \"Out\" while you check the Plate Umpire"
        ],
        "correct": 0,
        "ref": "Foundations Learning Guide, section 9.9.3 Base Calls, \"Swipe Tag\", pages 94–95",
        "why": "Point with the left hand and give a strong one-word description, \"Tag!\", followed by a selling out signal. If you have doubt or think the tag was missed, use \"No tag!\" and a selling safe signal."
      },
      {
        "q": "The catcher does not catch a third strike and first base is empty. What does the guide say the Plate Umpire should do?",
        "options": [
          "Signal the strike, drop your arm and call \"Strike three!\" loudly",
          "Signal the strike and call \"Strike three, you're out!\"",
          "Give no signal until the batter reaches first base",
          "Call \"Strike three\" quietly, so as not to alert the batter-runner"
        ],
        "correct": 0,
        "ref": "Foundations Learning Guide, section 9.6.2 At the Plate, \"Strike 3\", page 78",
        "why": "Give the strike signal promptly and drop the arm straight away, to show you have called only a strike, and verbalise \"Strike three!\" loudly. If you are certain the ball was not caught, a brief safe signal may help."
      },
      {
        "q": "When should every umpire on the crew be alert for a possible time play?",
        "options": [
          "With two outs, or a non-force play while a runner may score",
          "When the bases are loaded, and there are fewer than two outs",
          "When the Plate Umpire signals for help, if the play is close",
          "On a force out at first base with two outs"
        ],
        "correct": 0,
        "ref": "Foundations Learning Guide, section 10.6 Time Play (Run Count), pages 104–105",
        "why": "A time play is possible any time there are two outs, or any time a non-forced runner is played on while another runner may score. It is a crew situation, not just the Plate Umpire's."
      }
    ]
  },
  "m01-pca": {
    "module": "Module 01 — Foundations Learning Guide",
    "moduleShort": "Module 01",
    "kind": "Presentation Competency Assessment",
    "title": "Foundations Learning Guide",
    "nextLabel": "Continue to Module 02 - One-Umpire Field Mechanics",
    "nextHref": "manuals.html#module-02",
    "questions": [
      {
        "q": "In the slot, what alignment reference does the 2026 Foundations Learning Guide give for the Plate Umpire's head?",
        "options": [
          "The inside ear in line with the inside edge of the plate",
          "The eyes just inside the inside edge of the plate",
          "The nose in line with the inside corner of the plate",
          "The chin directly over the catcher's inside shoulder"
        ],
        "ref": "Foundations Learning Guide, section 9.6.4 Working the Slot Position, page 79",
        "why": "The guide moves the reference from the inside ear to the eyes, just inside the inside edge of the plate. Any further inside and the batter's hands and arms can block the view.",
        "shuffle": false
      },
      {
        "q": "You start in a close runner-on-base position, about 3.5–4 m from the base, and the play becomes a force play. Which first movement does the guide recommend?",
        "options": [
          "Diagonally toward the base, keeping the same distance",
          "At right angles or more to the baseline",
          "No movement: hold the position, as for a tag play",
          "Along the baseline toward the next base"
        ],
        "ref": "Foundations Learning Guide, section 9.9.3 Base Calls, \"Moving from Runner on base starting positions to force play positioning\", page 93",
        "why": "The added instruction focuses on the movement path. A first movement at right angles or more to the baseline creates distance and improves visual separation. Moving diagonally toward the base largely preserves the close tag-play distance."
      },
      {
        "q": "A wild throw pulls the first baseman up the line and they swipe-tag the runner. You are the responsible Base Umpire and the tag was hard to see. What does the guide say you should do?",
        "options": [
          "Pass the call to the Plate Umpire, who had a better look at the swipe tag",
          "Make a decision, then ask the crew afterwards for any help you need",
          "Call the runner out, since the ball clearly beat the runner to the base",
          "Hold the call until a coach asks for a crew conference"
        ],
        "ref": "Foundations Learning Guide, section 9.9.3 Base Calls, \"Swipe Tag\", pages 94–95",
        "why": "The responsible umpire should make a decision and then consult the crew if needed. A partner may have seen the tag but missed another part of the play, so the call should not simply be transferred. Never guess an out."
      },
      {
        "q": "A third strike is not caught. First base is occupied and there is one out. What should the Plate Umpire call?",
        "options": [
          "Call \"Strike three\", signal and call \"Out!\", and repeat the out if the batter runs",
          "Give the strike signal, and let the players work out whether the batter is out",
          "Call \"No catch\" and point the batter toward first base",
          "Call \"Strike three\" and wait for the defence to appeal before calling the out"
        ],
        "ref": "Foundations Learning Guide, section 9.6.2 At the Plate, \"Strike 3\", page 78",
        "why": "With first base occupied and fewer than two outs, the batter is automatically out on the third strike even if it is not caught. The guide expressly requires clear communication of the strike and the out, including reinforcement if the batter starts toward first base."
      },
      {
        "q": "There are two outs. A runner is about to cross home plate while another runner is tagged at second base. What does the guide say the Base Umpire should preferably do?",
        "options": [
          "Say \"Tag\" loudly at the exact moment of the tag",
          "Wait for the Plate Umpire to rule on the run first",
          "Point to home plate to show the run counts",
          "Signal \"Out\" after the runner from third touches home"
        ],
        "ref": "Foundations Learning Guide, section 10.6 Time Play (Run Count), pages 104–105; and sections 7.1.21–7.1.22 Time Play signals, pages 58–59",
        "why": "The guide recommends an immediate, loud \"Tag\" cue at the point of contact. This helps the Plate Umpire compare the tag with the touch of home plate while the calling umpire judges ball control. The cue does not by itself declare an out; if the runner is safe, use the safe signal and verbal call as required."
      },
      {
        "q": "On a tag play at second base you are almost directly over the base, so the ball, fielder, runner and base line up. Which adjustment does the guide recommend?",
        "options": [
          "Move closer, so the base is directly below your eyes",
          "Move just short of the leading edge, with a slight angle",
          "Step into line with the throw, to see the ball arrive in the glove",
          "Hold your position and listen for the tag"
        ],
        "ref": "Foundations Learning Guide, sections 3.2.1 Leading Edge and 3.2.2 90-Degree Angle, pages 17–18",
        "why": "Working just short of the leading edge, with an appropriate angle and depth, keeps the elements visually separated and helps you judge the timing of the tag and the touch of the base."
      },
      {
        "q": "You reach a good observation position on a tag play, but the fielder then moves into your line of sight. What does the guide say you should do?",
        "options": [
          "Call it from the observation position, since that is your set spot",
          "Return to the holding zone and call it from there",
          "Adjust to a calling position with a clear view, then signal",
          "Stay put, and rule on what the fielder's movement usually suggests"
        ],
        "ref": "Foundations Learning Guide, sections 3.1.8 Observation Position and 3.1.9 Calling Position (page 17), and 9.1 General Mechanics, pages 70–71",
        "why": "The observation position is an area from which to read the play, not necessarily the final calling position. Adjust as the play develops so you can see the complete action before signaling."
      },
      {
        "q": "On a tag play, the 90-degree position leaves the fielder between you and the tag. How does the guide treat the 90-degree angle?",
        "options": [
          "As a guide: adjust to get a clear view of all four elements",
          "As a fixed rule: hold it, even if the tag is hidden from view",
          "As unnecessary: move directly over the base instead",
          "As a guide for force plays, but a fixed rule for tag plays"
        ],
        "ref": "Foundations Learning Guide, section 3.2.2 90-Degree Angle (page 18) and 9.1.5 Angle is always more desirable than distance, page 73",
        "why": "The 90-degree angle is a guideline, not an absolute requirement. Seeing the play clearly takes priority over reaching an exact angle. The earlier manual already required angle adjustments; the 2026 guide makes this reference concept explicit."
      },
      {
        "q": "A runner slides away from a tag and the fielder reaches across. What does the guide say you should focus on?",
        "options": [
          "The runner's foot, judging the tag by the fielder's reaction",
          "The glove alone, since the tag decides the play",
          "The ball and glove into the tag, with the other elements in view",
          "The base itself, waiting for the runner's hand or foot to arrive"
        ],
        "ref": "Foundations Learning Guide, section 9.1.3 Tag Plays, page 72",
        "why": "The guide explicitly links movement to the ball-glove combination and tag application. Keep the Four Essential Elements in view, adjust when required, and maintain head and eye focus throughout."
      },
      {
        "q": "A fly ball is hit into your coverage area. From your pre-pitch read of the outfielders' depth, there is no real chance of a catch. What does the guide say you should do?",
        "options": [
          "Stay in for base coverage and communicate with the crew",
          "Go out, since the ball is in your coverage area",
          "Go out partway, then return once the ball lands",
          "Signal \"No catch\" straight away, so the whole crew can rotate"
        ],
        "ref": "Foundations Learning Guide, section 9.2.1 Pre-Pitch Preparation and Outfield Coverage (page 74); see also 3.3.4 Going Out (page 19) and 9.9.1 Decisions on Bases, page 90",
        "why": "The guide cautions against going out on balls with no real likelihood of being caught, so that bases stay covered. Any fly ball that could be caught, trapped, or is close to the foul line or pole still needs an umpire to go out."
      },
      {
        "q": "An outfielder first touches a fly ball over fair territory, juggles it into foul territory and drops it there. Under the first-touch principle, what is the ruling and when do you signal?",
        "options": [
          "Foul: signal once the ball is dropped in foul territory",
          "Fair: signal at first touch without waiting for the drop",
          "Fair: but wait until the play is complete before signalling",
          "Foul: the fielder was standing in foul territory at the drop"
        ],
        "ref": "Foundations Learning Guide, section 9.1.6 Fair/Foul Signal (First Touch Principle), pages 73–74",
        "why": "The added section separates fair/foul timing from catch/no-catch timing. For this fly ball, fair/foul status is determined by the ball's position at first touch, and the indication should not wait for a completed catch."
      },
      {
        "q": "At first base, the fielder is clearly off the base well before the throw arrives, and the runner reaches first untagged. How should you signal?",
        "options": [
          "A routine safe call and signal; save the \"Off\" point for a close play",
          "A vigorous point and a loud \"Off\" call, however obvious the play is",
          "An out signal, since the ball arrived before the runner",
          "No ruling, since the pulled foot was obvious to everyone"
        ],
        "ref": "Foundations Learning Guide, section 9.9.3 Base Calls, \"Pulled Foot\" (page 93), and 9.10 Helpful Hints for Base Umpires, page 98",
        "why": "The 2026 guide says not to sell an obvious pulled foot unnecessarily. The stronger descriptive mechanic is for a late or close pulled foot where the reason for the safe ruling needs to be clear. Saving this type of mechanic for the best impact, only when required."
      },
      {
        "q": "The ball is dead and the Plate Umpire is busy with substitutions. Extra offensive players gather near home plate with the on-deck batter. Who does the guide say should normally deal with this?",
        "options": [
          "The Plate Umpire, once the substitutions are finished",
          "The Base Umpire nearest the offensive dugout",
          "The Base Umpire at second base, who has the widest view",
          "The Base Umpire nearest the defensive dugout"
        ],
        "ref": "Foundations Learning Guide, section 11.5.1 Base Umpire Responsibilities During Dead Balls – On-Deck Batter Management, page 113",
        "why": "The added dead-ball section gives Base Umpires specific responsibilities while the Plate Umpire handles notifications. Use preventive officiating, manage unauthorized players and maintain a safe working area around home plate."
      },
      {
        "q": "Play is suspended for lightning. Twenty minutes after the last lightning, thunder is heard. Subject to the competition's procedures, when may play resume at the earliest?",
        "options": [
          "Ten minutes later, completing the original 30 minutes",
          "30 minutes after that thunder",
          "Straight away, if no lightning has been seen since",
          "As soon as both head coaches agree to restart"
        ],
        "ref": "Foundations Learning Guide, section 6.8.2 Lightning safety protocol, page 38",
        "why": "The 2026 protocol measures the waiting period from the last lightning sighting or thunder heard. Later thunder starts a fresh 30-minute wait. Consult the UIC or tournament officials and apply the competition procedures."
      },
      {
        "q": "In the changing area after the game, you want to question a partner's call on a difficult play. What does the guide recommend?",
        "options": [
          "Tell them what went wrong first, then hear their view",
          "Let them share their view first, and ask before questioning it",
          "Leave difficult calls out of the debrief, to protect morale",
          "Raise it near the teams, so everyone hears the reason"
        ],
        "ref": "Foundations Learning Guide, section 6.9.2 Crew debriefs, pages 38–39",
        "why": "The expanded debrief guidance asks umpires to let partners share their observations and seek permission before questioning them. Keep the discussion confidential and constructive, and listen to all perspectives."
      },
      {
        "q": "What does the guide say is the difference between a player removed for a rule violation and a person ejected for misconduct?",
        "options": [
          "Removed: may stay in the dugout and coach. Ejected: must leave the venue.",
          "Removed: must leave the venue. Ejected: may stay in the dugout and coach.",
          "Both may stay in the dugout, but neither may coach.",
          "Both must leave the venue for the rest of the game."
        ],
        "ref": "Foundations Learning Guide, section 6.7 Ejections, \"Important Distinction\", pages 36–37; Rule 3.5.1 c)",
        "why": "The guide distinguishes ejection from removal. Its stated instruction is that an ejected person leaves the venue; a player removed for a rule violation may remain in the dugout and coach. This does not make the removed player eligible to continue playing."
      },
      {
        "q": "After a crew consultation based on credible new information, you decide to change your call. In what order does the guide say you should communicate?",
        "options": [
          "Inform both coaches together, then give the final ruling",
          "Inform the team affected first and explain simply, then rule",
          "Give the final ruling, then explain to whichever team asks",
          "Signal the new ruling and restart; explain at the next break"
        ],
        "ref": "Foundations Learning Guide, section 10.1.4 Getting the Call Right, page 101",
        "why": "Crew consultation occurs away from players and coaches. If the call changes, inform the affected team first, explain simply and communicate the final ruling clearly. The consultation must be based on information, not pressure alone."
      },
      {
        "q": "The DP takes over the FLEX's defensive position and the FLEX leaves the game. What extra step does the guide add to lineup management?",
        "options": [
          "Confirm with the coach and scorer that the team is now playing with nine",
          "Tell the scorer the team still has ten players, since the DP is still batting",
          "Let the coach report the change straight to the scorer",
          "Record the change at the end of the inning"
        ],
        "ref": "Foundations Learning Guide, section 12.1 Lineup Card Management, pages 116–118",
        "why": "For an adjustment involving the DP or FLEX leaving or resuming the game, the guide explicitly directs the umpire to confirm with the coach and scorer whether the team is playing with nine or ten. Here the FLEX has left, so the team has nine."
      },
      {
        "q": "After several demanding pitches, your concentration starts to fade. Which between-pitch routine does the guide recommend?",
        "options": [
          "Stay down in the set position for the whole at-bat",
          "After the call, step back and relax before you refocus",
          "Replay the last pitch in your mind, as the next is delivered",
          "Speed up your timing, if needed, to force yourself to concentrate"
        ],
        "ref": "Foundations Learning Guide, section 9.6.2 At the Plate (page 78) and 9.6.10 Timing and Rhythm, page 82",
        "why": "The guide adds a deliberate cycle of focusing for each pitch and briefly resetting between pitches. The reset follows the completed pitch and call and must not distract from continuing plays by the catcher or runners."
      },
      {
        "q": "At a tournament, a coach asks you to ignore a clear violation because it is normally tolerated in their domestic competition. What does the guide's WBSC framework say?",
        "options": [
          "Apply the WBSC standard to both teams, as from the first pitch",
          "Apply the batting team's domestic standard for that play",
          "Relax enforcement for teams new to international play",
          "Let it go late in a close game, to avoid deciding the result"
        ],
        "ref": "Foundations Learning Guide, section 6.1 Managing the Game Within the WBSC Framework, pages 33–34",
        "why": "The added framework states that championship play does not vary with domestic enforcement customs. Apply a consistent WBSC standard from the first pitch to the final out, balancing clear enforcement with avoiding over-officiating trivial technicalities."
      }
    ],
    "draw": 10
  },
  "m02-mkc": {
    "module": "Module 02 — Foundations: One-Umpire Field Mechanics",
    "moduleShort": "Module 02",
    "kind": "Manual Knowledge Check",
    "title": "Foundations - One-Umpire Field Mechanics",
    "nextLabel": "Continue to Presentations - Foundations to Appendix 4",
    "nextHref": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "In the One-Umpire System, what are the Four Essential Elements the umpire tries to keep in view?",
        "options": [
          "The ball, the defence, the offence, and the base or area of play",
          "The ball, the runners, the base coaches, and the base being played",
          "The ball, the pitcher, the batter-runner, and the next base to be used",
          "The ball, the fielders, the foul lines and home plate"
        ],
        "correct": 0,
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3"
      },
      {
        "q": "In the One-Umpire System, a ball is hit close to the foul line. What does the plate umpire do to make the fair/foul call?",
        "options": [
          "Move to the line and straddle it",
          "Stay behind the catcher and sight down the line",
          "Move in front of the plate toward the pitcher's area",
          "Move to the line and wait for a fielder to touch it"
        ],
        "correct": 0,
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Plate Umpire Starting Position\", page 4",
        "why": "If the ball is close to the foul line, the plate umpire moves to the line and straddles it to make the fair/foul call."
      },
      {
        "q": "Per the Conventions section, how is the plate umpire referred to throughout this manual?",
        "options": [
          "\"Umpire-in-Chief\" or \"UIC\"",
          "\"Home\" or \"HU\"",
          "\"Base Umpire\" or \"BU\"",
          "\"Plate\" or \"PU\""
        ],
        "correct": 3,
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Conventions\", page 4"
      },
      {
        "q": "According to the Plate Umpire Starting Position guidance, how many warm-up pitches are allowed for each pitcher in the first inning and with each new pitcher?",
        "options": [
          "Three",
          "Seven",
          "Five",
          "Ten"
        ],
        "correct": 2,
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5"
      },
      {
        "q": "In the One-Umpire System, what does the plate umpire do first, before taking a position behind the catcher?",
        "options": [
          "Sweep the plate and check the field is clear and ready",
          "Check the line-up cards with both coaches",
          "Inspect the pitcher's glove and the game balls",
          "Agree the number of warm-up pitches with the catcher"
        ],
        "correct": 0,
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Plate Umpire Starting Position\", page 4",
        "why": "In all cases the plate umpire sweeps home plate and checks that the field is clear and ready for play, then takes a position behind the catcher."
      }
    ]
  },
  "m02-pca": {
    "module": "Module 02 — Foundations: One-Umpire Field Mechanics",
    "moduleShort": "Module 02",
    "kind": "Presentation Competency Assessment",
    "title": "Foundations - One-Umpire Field Mechanics",
    "nextLabel": "Continue to Module 03 - Two-Umpire Field Mechanics",
    "nextHref": "manuals.html#module-03",
    "questions": [
      {
        "q": "There are no runners on base, and the batter hits a routine ground ball to the shortstop. Per the mechanics for \"No Runners on Base,\" where should the plate umpire move to get the best view of the play?",
        "options": [
          "Into foul territory toward third base, staying close to the foul line",
          "With purpose, out in front of home plate towards the pitcher's area",
          "Straight up the first base line, trailing the batter-runner to first",
          "Stay behind the catcher and make the call from the plate"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"No Runners on Base\", Ball hit to the infield, page 6"
      },
      {
        "q": "A runner is on third base only, and the batter hits a ground ball to the third baseman. Per the mechanics for \"Runner at Third Base,\" what movement should the plate umpire make?",
        "options": [
          "Move into foul ball territory toward third base",
          "Move out in front of home plate towards the pitcher's area, as with no runners on base",
          "Remain stationary behind the catcher",
          "Sprint directly to first base"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Runner at Third Base\", Ball hit in the infield, page 9"
      },
      {
        "q": "With the bases loaded, the batter hits a fly ball to shallow right field. Consistent with the \"Bases Loaded\" mechanics (which follow the same pattern as Runner at Third Base), where should the umpire move?",
        "options": [
          "Out in front of home plate toward the pitcher's area",
          "Toward the right field foul line",
          "Into fair territory, directly behind second base",
          "Into foul ball territory toward third base"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Bases Loaded\", Ball hit to the outfield, page 13"
      },
      {
        "q": "The plate umpire has moved into position for a possible play at first base on a ground ball. What sequence does the manual give for making the call?",
        "options": [
          "Call as the ball arrives, then stop and signal",
          "Signal first, then give the verbal call",
          "Stop… Wait… Call and Signal",
          "Call while still moving, to keep pace with the play"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"No Runners on Base\", Ball hit to the infield, page 6"
      },
      {
        "q": "A fly ball is hit to the outfield with no runners on base. Before moving toward the base where the play will be made, what must the umpire judge?",
        "options": [
          "Whether the ball lands fair or foul",
          "Whether the batter-runner has touched first base",
          "Whether the fielder can make a throw in time",
          "Catch or no catch"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"No Runners on Base\", Ball hit to the outfield, page 6"
      },
      {
        "q": "The ball has come back to the infield after a play in the outfield, and all play has ceased. What does the manual say the plate umpire may do?",
        "options": [
          "Call and signal \"Time\", and return behind the plate",
          "Call \"Time\" and keep moving with the runners until the pitcher has the ball",
          "Return behind the plate without calling \"Time\"",
          "Call \"Time\" once the catcher is back behind the plate"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"No Runners on Base\", Ball hit to the outfield, page 6"
      },
      {
        "q": "With runners on first and second base, a fly ball is hit to left field that may or may not be caught. Consistent with the One-Umpire System's instruction to give priority in positioning, which runner should most influence the umpire's positioning?",
        "options": [
          "The batter-runner heading to first base, if the throw goes there",
          "The runner on first base",
          "The runner on second base (the lead runner)",
          "Whichever runner is physically closest to the umpire's current position"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3"
      },
      {
        "q": "With a runner on first base, the first play is a routine throw to first, but the runner from first may try to advance. What does the manual tell the umpire to do?",
        "options": [
          "Stay on the play at first until it is fully completed, then move",
          "Shift toward the next possible play, especially a tag play",
          "Call \"Time\" as soon as the throw is released",
          "Watch the ball until it is back with the pitcher"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3"
      },
      {
        "q": "A ground ball is hit sharply down the third base line with a runner on third base. Besides moving into foul ball territory toward third base, what additional responsibility does the manual assign the umpire in this situation?",
        "options": [
          "Stay close to the line to call fair/foul",
          "Immediately signal \"Out\" before the play concludes",
          "Call the runner out for running outside the baseline",
          "Request assistance from the third base coach"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Runner at Third Base\", Ball hit in the infield, page 9"
      },
      {
        "q": "While moving with purpose into position for a developing play, what does the One-Umpire overview say your chosen position must not do?",
        "options": [
          "Put you in the way of a player or a thrown ball",
          "Take you more than a few steps from home plate",
          "Leave you facing away from the pitcher's area",
          "Put you into foul territory"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3"
      },
      {
        "q": "Between innings in the One-Umpire System, where does the plate umpire stand?",
        "options": [
          "Near the pitcher's plate, facing home, out of the way of the warm-ups",
          "Behind the catcher, in the usual plate position, ready for the next pitch",
          "A third of the way toward first or third, alternating each half inning",
          "At second base, facing home plate, out of the way of the fielders"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5",
        "why": "The umpire stands facing the diamond with the hands relaxed at the sides, with the mask under the left arm."
      },
      {
        "q": "Between innings in the One-Umpire System, which side does the plate umpire stand on?",
        "options": [
          "The side of the team taking the field",
          "The side of the team coming off the field",
          "The side of the home team's dugout",
          "The side of the visiting team's dugout"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5",
        "why": "The umpire also hustles the teams on and off the field."
      },
      {
        "q": "How many warm-up pitches are normally allowed at the start of each subsequent half inning when the same pitcher continues from the previous inning?",
        "options": [
          "Five",
          "Two",
          "Three",
          "Eight"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5",
        "why": "Five warm-up pitches are allowed in the first inning and for each new pitcher. A pitcher who continues from the previous inning normally has three at the start of each later half inning."
      },
      {
        "q": "During the warm-up pitches, what should the plate umpire tell the catcher?",
        "options": [
          "When the second to last warm-up pitch has been thrown",
          "When the first of the warm-up pitches has been thrown",
          "No signal is needed; the catcher counts the pitches",
          "When the last warm-up pitch has been thrown"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5",
        "why": "After the warm-up pitches the umpire sweeps the plate and takes a position behind the catcher."
      },
      {
        "q": "On every hit in the One-Umpire System, how does the plate umpire exit from behind the catcher?",
        "options": [
          "By stepping straight backwards",
          "Via the right, even on a right-handed batter",
          "Via the side of the batter",
          "Via the left, even on a left-handed batter"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Plate Umpire Starting Position\", page 4",
        "why": "If the ball is close to the foul line the umpire moves to the line and straddles it to make the fair/foul call."
      },
      {
        "q": "As you track a hit with runners advancing, what should you look for as they reach each base?",
        "options": [
          "The runner on third base, who is the lead runner",
          "Whether each runner touches each base, including home plate",
          "The fielder with the ball, to judge any throw that comes",
          "The batter-runner, as the runner most likely to be put out"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3",
        "why": "On every hit the umpire moves out from behind the plate into the infield for the best view of the play that develops."
      },
      {
        "q": "Apart from balls and strikes, what does the One-Umpire System manual say about where you make your calls?",
        "options": [
          "Leave the other plays to the teams and coaches to decide",
          "Move out from behind the plate first, unless the call is at home",
          "Make them from behind the plate, unless a player is in the way",
          "Make each call from wherever you are standing as the ball arrives"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3",
        "why": "The single umpire has no partner to assist, so must move with purpose to get the best possible position to stop and make the call."
      },
      {
        "q": "What reason does the manual give for knowing where the runners are every time the ball is thrown?",
        "options": [
          "To know which base to cover next",
          "To judge whether a runner left a base early",
          "In case the ball is thrown out of play",
          "To know which runner has priority in your positioning"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"One Umpire System\", page 3",
        "why": "The umpire must also take a quick look at the runners as they touch bases, especially when scoring at home."
      },
      {
        "q": "Where does the plate umpire carry the mask between innings in the One-Umpire System?",
        "options": [
          "On the head",
          "Under the right arm",
          "Under the left arm",
          "Hanging from the right hand"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Starting Position - Plate umpire\", page 5",
        "why": "During the first half inning and when there is a change of pitchers the umpire may put on the mask to observe the warm-up pitches."
      },
      {
        "q": "In the One-Umpire System, which calls is the umpire responsible for?",
        "options": [
          "Every call in the game",
          "Balls, strikes and plays at home plate",
          "Every call except obstruction and interference",
          "Balls and strikes; coaches help with the rest"
        ],
        "ref": "Appendix 1 (One-Umpire Field Mechanics), \"Plate Umpire Starting Position\", page 4",
        "why": "It is obvious that not everything that happens will be seen, so the single umpire must hustle around and inside the diamond for the best position."
      }
    ],
    "draw": 10
  },
  "m03-mkc": {
    "module": "Module 03 — Foundations: Two-Umpire Field Mechanics",
    "moduleShort": "Module 03",
    "kind": "Manual Knowledge Check",
    "title": "Foundations - Two-Umpire Field Mechanics",
    "nextLabel": "Continue to Presentations - Foundations to Appendix 4",
    "nextHref": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "According to the Two-Umpire System manual, which of the following is NOT one of the 'Four Essential Elements' an umpire must keep in unobstructed view?",
        "options": [
          "The ball",
          "Where the throw came from",
          "The offensive players",
          "The defensive players"
        ],
        "correct": 1,
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Two Umpire System - Four Essential Elements, page 3",
        "why": "The Four Essential Elements are the ball, defensive players, offensive players, and the base or area of play."
      },
      {
        "q": "Under the Division Principle, and subject to its stated exceptions, which umpire normally takes calls at home plate and third base?",
        "options": [
          "Both umpires jointly.",
          "Base Umpire.",
          "Whichever umpire arrives first.",
          "Plate Umpire."
        ],
        "correct": 3,
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Three Basic Principles - Division Principle, page 3",
        "why": "The Plate Umpire normally covers home and third; the Base Umpire normally covers first and second. The stated exceptions modify this division."
      },
      {
        "q": "Per the Infield/Outfield Principle, where does the Base Umpire move when the ball is hit to the outfield?",
        "options": [
          "Into the infield",
          "Further into the outfield, toward the ball",
          "To a position on the foul line",
          "Behind home plate"
        ],
        "correct": 0,
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Three Basic Principles - Infield/Outfield Principle, page 3",
        "why": "With the ball in the outfield, the Base Umpire moves into the infield to keep the play in front."
      },
      {
        "q": "Under the Leading Runner Principle, why does the Base Umpire start in a position up with the lead runner?",
        "options": [
          "A catcher's pick-off throw is expected to go to the lead runner",
          "The lead runner is the one most likely to try to steal the next base",
          "The Plate Umpire cannot see the lead runner's base",
          "The lead runner must be watched for leaving the base early"
        ],
        "correct": 0,
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Leading Runner Principle, page 4",
        "why": "The expected pickoff on the lead runner determines the Base Umpire's starting-position priority."
      },
      {
        "q": "With no runners on base, where does the Base Umpire start?",
        "options": [
          "5.5 m (18 ft) behind first base, in foul territory",
          "4–5 m (15 ft) behind first base, in fair territory",
          "3.5 m (10–12 ft) behind first base, on the foul line",
          "Behind the second baseman, shading toward first base"
        ],
        "correct": 0,
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Base Umpire Position for Calls; No Runners on Base - Starting position, pages 5, 7",
        "why": "With no runners, the Base Umpire starts about 5.5 meters (18 feet) behind first base in foul territory and 150 mm (6 inches) off the line."
      }
    ]
  },
  "m03-pca": {
    "module": "Module 03 — Foundations: Two-Umpire Field Mechanics",
    "moduleShort": "Module 03",
    "kind": "Presentation Competency Assessment",
    "title": "Foundations - Two-Umpire Field Mechanics",
    "nextLabel": "Continue to Module 04 - Three-Umpire Field Mechanics",
    "nextHref": "manuals.html#module-04",
    "questions": [
      {
        "q": "With no runners on base, the batter hits a routine ground ball to shortstop, who throws to first base. Who calls the play at first?",
        "options": [
          "Plate Umpire, because it is a force play.",
          "Whichever umpire is closer to the base.",
          "Base Umpire.",
          "Plate Umpire, because the batted ball was fair."
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), No Runners on Base - Ball hit in the infield, page 8",
        "why": "The Base Umpire moves into fair territory, lets the ball turn them into the play, then stops, waits, calls and signals. The Base Umpire has the play at first."
      },
      {
        "q": "With a runner on first base, a ground ball may become a double play. What does the manual tell the Base Umpire to do?",
        "options": [
          "Move quickly toward the base where the first play will be made",
          "Stay set near first base until the throw to first is complete",
          "Move quickly toward third base to cover the runner's advance",
          "Leave first base to the Plate Umpire and move to take second"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Runner at First Base - Ball hit in the infield, page 11",
        "why": "Anticipate the double play and move toward the base where the first play will occur. Let the ball turn you into the play, then stop, wait, call and signal."
      },
      {
        "q": "With a runner on first base, the batter hits a fly ball to the outfield that is caught. Which umpire is responsible for the tag-up call at first base?",
        "options": [
          "Plate Umpire",
          "Base Umpire",
          "Both umpires jointly",
          "Neither - tag-ups are not judged on caught fly balls"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Runner at First Base - Ball hit to the outfield, page 12",
        "why": "With a runner at first and a fly ball to the outfield, the Base Umpire moves inside and takes the tag-up at first. The Plate Umpire judges catch/no catch."
      },
      {
        "q": "With runners on first and second, the runner on second steals third on the pitch. Which umpire has the call at third?",
        "options": [
          "Plate Umpire, under the Division Principle",
          "Whichever umpire is nearer home plate",
          "Whichever umpire has the clearer angle",
          "Base Umpire, under the steal exception"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Three Basic Principles - Division Principle, Exceptions, page 3",
        "why": "A steal from second to third is an explicit exception to the normal division: the Base Umpire makes the call."
      },
      {
        "q": "With runners on second and third, the batter hits the ball to the outfield. How does the guide divide the coverage?",
        "options": [
          "BU: R2 and the batter-runner into third. PU: the tag-up at third, then third or home.",
          "BU: the batter-runner to second. PU: both runners, and the batter-runner at third.",
          "BU: R3 to home plate. PU: the batter-runner through the bases.",
          "BU: R2 and the batter-runner to second. PU: the tag-up at third, then home."
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Runners at Second & Third Base - Ball hit to the outfield, page 27",
        "why": "Page 27 assigns the original runner from second to the Base Umpire at third, along with the batter-runner through third. The Plate Umpire watches the tag-up at third and anticipates third/home action. Communicate any necessary deviation."
      },
      {
        "q": "With the bases loaded, a ground ball is fielded and the first throw goes home for a force play. Which umpire calls the play at home?",
        "options": [
          "Base Umpire, as it is the first play on the infield",
          "Whichever umpire is nearer the pitcher",
          "Both umpires, signalling together",
          "Plate Umpire, who anticipates the play at home"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Division Principle; Runner at Third Base - Ball hit in the infield; Bases Loaded - Ball hit to the infield, pages 3, 17, 29",
        "why": "The Plate Umpire covers home and must anticipate the play there. Do not read the Base Umpire's first-throw assignment as transferring home-plate coverage."
      },
      {
        "q": "The batter hits the ball to the outfield and advances all the way to third base. Who takes the call on the batter-runner at third?",
        "options": [
          "Plate Umpire, under the Division Principle",
          "Base Umpire",
          "Whichever umpire started closer to third base",
          "Plate Umpire, as the Base Umpire stays in the infield"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Division Principle, Exceptions; No Runners on Base - Ball hit to the outfield, pages 3, 9",
        "why": "The batter-runner advancing to third is an explicit exception to the normal division. The Base Umpire takes the batter-runner through first, second and third."
      },
      {
        "q": "With a runner on second base only, where is the Base Umpire positioned before the pitch?",
        "options": [
          "5.5 m (18 ft) behind first base, in foul territory",
          "Behind and off the second baseman, shading toward first",
          "Behind and off the shortstop, shading toward the runner",
          "Behind second base, on the outfield grass"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Runner at Second Base - Starting Position, page 13",
        "why": "With a runner at second only, the Base Umpire starts behind and off the shortstop, shading toward that runner, while maintaining a view of the pitcher, runner and home-plate area."
      },
      {
        "q": "The Base Umpire is set up for a play at first base. The throw pulls the first baseman off the base, so the play becomes a tag rather than a force. What adjustment should the Base Umpire make?",
        "options": [
          "Move to about 3.5 m (10-12 ft), at an angle that shows tag and base",
          "Stay at about 5.5 m (18 ft), the distance for a force play at first",
          "Move to 4-5 m (15 ft) behind the baseline, to see the throw arrive",
          "Retreat further into foul territory, for a wider angle on the whole play"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Base Umpire Position for Calls, page 5. Umpire Foundations guide 9.1.3, 9.1.5",
        "why": "The guide gives approximately 5.5 meters (18 feet) for force plays and 3.5 meters (10-12 feet) for tag plays. Adjust for the tag play while keeping the Four Essential Elements in front."
      },
      {
        "q": "With runners on first and third, a ground ball is hit. The defence gets a force out at second, then throws home for the runner from third. Who calls the play at home?",
        "options": [
          "Base Umpire, who calls the throws on an infield ground ball",
          "Both umpires, signalling together",
          "Whichever umpire is in fair territory",
          "Plate Umpire, who has succeeding plays at third and home"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Runners at First & Third Base - Ball hit in the infield, page 23",
        "why": "After the first infield play, the Plate Umpire covers succeeding plays at third or home. In this scenario the throw home is the subsequent play."
      },
      {
        "q": "With runners on first and second, the batter hits a ground ball and the defence makes its first play at third base. Who has that call?",
        "options": [
          "Plate Umpire, under the Division Principle",
          "Base Umpire, as it is the first call on the infield",
          "Plate Umpire, since the runner at third was forced",
          "Whichever umpire is nearer third base"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Division Principle, Exceptions; Runners at First & Second - Ball hit in the infield, pages 3, 20",
        "why": "The first infield call on a base belongs to the Base Umpire even when it is at third. The Plate Umpire prepares for succeeding plays at third or home."
      },
      {
        "q": "With no runners on base, a fly ball is hit close to the right-field foul line. What does the guide require of the Plate Umpire?",
        "options": [
          "Stay behind the catcher; the Base Umpire has the ball",
          "Trail the batter-runner toward first base",
          "Move to the line, straddle it and judge catch/no catch",
          "Move toward third base for a possible play"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Plate Umpire Starting Position; No Runners on Base - Ball hit to the outfield, pages 5, 9",
        "why": "The Plate Umpire moves toward the flight of the ball and judges its status. On a hit close to a foul line, straddle the line for the fair/foul decision. The Base Umpire takes the batter-runner through the bases."
      },
      {
        "q": "A developing play means you must depart from the normal division of coverage in the Two-Umpire System. What must you do?",
        "options": [
          "Communicate the change to your partner",
          "Leave your partner to work out the change",
          "Call \"Time\" to reset the coverage",
          "Take the plays at both bases yourself, if you can"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Three Basic Principles - Division Principle, Exceptions, page 3",
        "why": "The exceptions section expressly requires communication when umpires must deviate. Clear communication helps the crew maintain coverage and avoid competing calls."
      },
      {
        "q": "As the pitcher comes set (hands together), how should the Base Umpire place their feet?",
        "options": [
          "One foot well ahead of the other, with the weight moving forward",
          "Close together, with the weight settled back on the heels",
          "As wide as possible, knees locked, so the body stays still",
          "At least shoulder width, a comfortable distance, relaxed but still"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Base Umpire Ready Position, page 5",
        "why": "As the pitcher brings the hands together, place the feet a comfortable distance apart, at least shoulder width, and remain relaxed but still. At release, unlock the knees slightly, with weight lightly on the balls of the feet and hands near the belt."
      },
      {
        "q": "The batter is left-handed and hits the ball. Which way does the guide say the Plate Umpire exits from behind the catcher?",
        "options": [
          "To the right, for a left-handed batter",
          "To whichever side the catcher moves away from",
          "No exit: stay behind the catcher until runners settle",
          "To the left, even for a left-handed batter"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Plate Umpire Starting Position, page 5",
        "why": "The guide states that on every hit the Plate Umpire exits to the left of the catcher, even with a left-handed batter, then moves to the required position."
      },
      {
        "q": "With no runners initially on base, the throw to first following an infield hit gets away but remains in play. The batter-runner advances. What should the Base Umpire do next?",
        "options": [
          "Remain outside first base and leave both second and third to the Plate Umpire.",
          "Cut into the infield and prepare to take the batter-runner at second and third.",
          "Call \"Dead Ball\" solely because the throw was an overthrow.",
          "Follow the ball into the outfield and abandon the batter-runner."
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), No Runners on Base - Ball hit in the infield, page 8",
        "why": "On an overthrow following this infield play, the Base Umpire cuts into the infield and prepares for second and third. The scenario states that the ball remains in play."
      },
      {
        "q": "Before the pitch, which starting position should the Base Umpire use?",
        "options": [
          "In front of the infielders, square to the batter",
          "Level with the nearest infielder, facing home plate",
          "In front of the infielders, with a clear view of home plate",
          "Behind the infielders, with a clear view of home plate"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Base Umpire - Starting Position in Relation to Fielders, page 5",
        "why": "Before the catcher receives the pitch or the ball is batted, the Base Umpire must not set up ahead of an infielder and must retain an unobstructed view of home plate."
      },
      {
        "q": "On an infield hit with no runners on base, what does the Plate Umpire do?",
        "options": [
          "Move out toward second base, for a possible play on the runner there",
          "Trail the batter-runner about a third of the way to first",
          "Move into foul territory toward third base",
          "Stay behind the plate, ready if a play comes home"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Plate Umpire Starting Position; No Runners on Base - Ball hit in the infield, pages 5, 8",
        "why": "With no runners on an infield hit, the Plate Umpire trails the batter-runner about one third of the way to first, watching for possible interference or obstruction and assisting as needed."
      },
      {
        "q": "Between innings in the Two-Umpire System, where does the plate umpire stand?",
        "options": [
          "Off the third base line, about a third of the way to third",
          "Off the first base line, about a third of the way to first",
          "Behind the catcher, ready to brush the plate",
          "Near the pitcher's plate, facing home"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Between Inning Position - Starting position, page 6",
        "why": "Between innings, the Plate Umpire stands in foul territory just off the third-base line, about one third of the way to third. The Base Umpire uses the corresponding position on the first-base side."
      },
      {
        "q": "In the Two-Umpire System, who is responsible for calling illegal pitches?",
        "options": [
          "The Plate Umpire, who watches each pitch",
          "Whichever umpire is closer to the pitcher's plate",
          "Both umpires share the responsibility",
          "The Base Umpire, who sees the pitcher's feet"
        ],
        "ref": "Appendix 2 (Two-Umpire Field Mechanics), Plate Umpire Starting Position; No Runners on Base - Starting position, pages 5, 7",
        "why": "Both umpires share responsibility for illegal pitches. The Plate Umpire also has the listed fair/foul and batting-infraction responsibilities; specific pitching responsibilities are developed in the Foundations guide."
      }
    ],
    "draw": 10
  },
  "m04-mkc": {
    "module": "Module 04 — Foundations: Three-Umpire Field Mechanics",
    "moduleShort": "Module 04",
    "kind": "Manual Knowledge Check",
    "title": "Foundations - Three-Umpire Field Mechanics",
    "nextLabel": "Continue to Presentations - Foundations to Appendix 4",
    "nextHref": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "In the Three-Umpire System, what are the Four Essential Elements an umpire keeps in unobstructed view?",
        "options": [
          "The ball, the defence, the offence, and the base or area of play",
          "The ball, the pitcher, the catcher, and the base being played",
          "The ball, the runners, the coaches, and the next base",
          "The ball, the fielders, the foul lines and the bases"
        ],
        "correct": 0,
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Four Essential Elements, page 4",
        "why": "The four elements are the ball, defensive players, offensive players, and the base or area of play."
      },
      {
        "q": "Under the general Division Principle, who normally covers third base and home after a Base Umpire goes out on a fly ball?",
        "options": [
          "The remaining Base Umpire",
          "The Plate Umpire",
          "Whichever umpire is closest to third base",
          "Both umpires jointly"
        ],
        "correct": 1,
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Two Basic Coverage Principles - Division Principle, page 4",
        "why": "The general division gives home and third to the Plate Umpire and first and second to the remaining Base Umpire. Apply the stated exceptions and the detailed scenario instructions."
      },
      {
        "q": "What does \"clearing the catcher\" mean for the Plate Umpire in the Three-Umpire System?",
        "options": [
          "Moving back toward the backstop to watch for interference",
          "Asking the catcher to shift over before the pitch",
          "Taking a small step to the left, out from behind the catcher",
          "Moving straight behind the catcher, for the best angle on the plate"
        ],
        "correct": 2,
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Plate Umpire Responsibilities and Positions - Clearing the Catcher, page 5",
        "why": "Clearing the catcher means a small step to the Plate Umpire's left, creating space and opening the view before the play develops."
      },
      {
        "q": "In the Base Umpire Ready Position described in this manual, when should the umpire adopt the 'ready' position by unlocking the knees slightly and resting weight on the balls of the feet?",
        "options": [
          "As soon as the pitcher assumes the set position",
          "During the pre-game meeting",
          "After the ball is put in play",
          "As the pitcher starts the pitch"
        ],
        "correct": 3,
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Base Umpire Ready Position, page 5",
        "why": "The feet are placed comfortably apart when the pitcher sets. As the pitcher starts the pitch, unlock the knees slightly, with weight lightly on the balls of the feet and hands near the belt."
      },
      {
        "q": "Per the Infield/Outfield Principle in the Three-Umpire System, what should a base umpire who is NOT going out on a fly ball do once the ball is in the outfield?",
        "options": [
          "Move out beyond the base line to back up the play",
          "Remain in the ready position at their original base",
          "Rotate inside the diamond",
          "Follow the ball toward the outfield fence"
        ],
        "correct": 2,
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Two Basic Coverage Principles - Infield/Outfield Principle, page 4",
        "why": "Base umpires not going out rotate inside when the ball is in the outfield. When an umpire goes out, the remaining Base Umpire must rotate inside."
      }
    ]
  },
  "m04-pca": {
    "module": "Module 04 — Foundations: Three-Umpire Field Mechanics",
    "moduleShort": "Module 04",
    "kind": "Presentation Competency Assessment",
    "title": "Foundations - Three-Umpire Field Mechanics",
    "nextLabel": "Continue to Module 05 - Appendix 4: Elite Positioning Philosophies",
    "nextHref": "manuals.html#module-05",
    "questions": [
      {
        "q": "No runners on. The batter-runner is safe at first and advances to second. Who covers the play at second?",
        "options": [
          "The Plate Umpire, trailing the batter-runner to second",
          "U1, staying at first base to cover second as well",
          "U3, after rotating from third to second base",
          "U3, staying at third base in case the runner advances"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), No Runners on Base - Ball Hit to Infield, page 18",
        "why": "U3 rotates to second, in line with the Plate Umpire, ready for a call if the batter-runner is safe at first and continues to second."
      },
      {
        "q": "With no runners on base, U1 goes out on a fly ball to the outfield. If the ball is not caught, which umpire is responsible for taking the batter-runner into second base and around to third base?",
        "options": [
          "The Plate Umpire",
          "U3",
          "U1 returns from the outfield to take the runner",
          "Coverage is shared equally between the Plate Umpire and U3"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), No Runners on Base - Umpire 1 Goes Out, page 21",
        "why": "For this specific scenario, U3 moves inside and takes the batter-runner into second and around to third if the ball is not caught. The Plate Umpire initially assists with a possible first-base play and then prepares for home."
      },
      {
        "q": "With a runner on first base, a ground ball is hit to the infield presenting a potential double play. What does U3 do in anticipation of the throw to second base?",
        "options": [
          "Steps forward towards second base to get an angle on the throw",
          "Moves to third base to cover a possible advance",
          "Remains in the original ready position off the third base line",
          "Goes out toward the outfield to back up the throw"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on First Base - Ball Hit to Infield - Potential Double Play, page 23",
        "why": "U3 usually steps forward toward second and adjusts to obtain the best angle for the throw to second. U1 prepares for the subsequent play at first."
      },
      {
        "q": "With a runner on second base only, a ground ball is hit to the infield. Which umpire is responsible for calls at both first and second base in this situation?",
        "options": [
          "U3",
          "The Plate Umpire",
          "Both U1 and U3 share the calls",
          "U1"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on Second Base - Ball Hit to Infield, page 27",
        "why": "U1 moves toward the initial play and is responsible for first and second. U3 prepares for the runner advancing from second toward third."
      },
      {
        "q": "With a runner on third base only, a ground ball is hit to the infield. If U3 cannot release R1 at third (R1 does not go home), which umpire may have to take the batter-runner into second?",
        "options": [
          "U1",
          "U3, after releasing third base",
          "The Plate Umpire, moving up the first base line",
          "The Plate Umpire, once R1 has scored"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on Third Base - Ball Hit to Infield, page 31",
        "why": "If the runner remains at third and U3 cannot release that coverage, U1 may need to take the batter-runner to second. Read the runners and the other umpires' positions."
      },
      {
        "q": "With a runner on third base, U1 goes out on a fly ball. Which umpire moves to the holding zone between home and third to watch R1's tag-up and prepare for a play at home?",
        "options": [
          "U3",
          "The Plate Umpire",
          "U1, before leaving for the outfield",
          "U3 and the Plate Umpire together"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on Third Base - Umpire 1 Goes Out, page 34",
        "why": "The Plate Umpire uses the holding zone between home and third to observe the tag-up at third, then moves as needed for a play at third or home. U3 moves inside to cover the batter-runner."
      },
      {
        "q": "With the bases loaded, U1 goes out on a fly ball in U1's coverage area, away from the right-field-line exception. How do the remaining umpires divide the tag-ups?",
        "options": [
          "PU: first and second. U3 stays out: third.",
          "U3: the three tag-ups. PU: the catch.",
          "PU: third. U3 moves inside: first and second.",
          "PU: home and third. U3: first base."
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runners on First, Second and Third Base - Umpire 1 Goes Out, page 50",
        "why": "When U1 goes out in this scenario, the Plate Umpire observes the tag-up at third and prepares for third/home action. U3 moves inside to observe first and second. Observe first touch and the runners' contact with their bases."
      },
      {
        "q": "With runners on second and third, a ground ball is hit to the infield and R1 (the runner on third) heads home. What does U3 do?",
        "options": [
          "Stays on the line at third, watching R1 run home",
          "Follows R1 toward home plate",
          "Rotates toward first base",
          "Steps into fair territory for a play on R2 at third"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runners on Second and Third Base - Ball Hit to the Infield, page 40",
        "why": "If the lead runner advances home, U3 steps into fair territory to prepare for the runner coming from second. If the lead runner stays at third, U3 retains third-base coverage."
      },
      {
        "q": "With a runner on first base, the ball is hit through the infield to the outfield and no umpire goes out. As R1 progresses toward second base, where does the Plate Umpire rotate to in preparation for a possible call?",
        "options": [
          "First base",
          "Third base",
          "The Plate Umpire remains at home plate",
          "Second base, alongside U3"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on First Base - Ball Hit Through the Infield, page 24",
        "why": "As the runner from first progresses to second, the Plate Umpire rotates toward third for a possible call. The crew must also maintain home coverage as the rotation develops."
      },
      {
        "q": "With a runner on second base, the ball is hit through the infield toward right field. Per the manual's note, if there is a possibility of a play at third base on the throw-back, what should U3 do?",
        "options": [
          "Release to cover home plate",
          "Move back out beyond the base line in fair territory",
          "Remain on the foul line even with the base",
          "Rotate inside the diamond"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Runner on Second Base - Ball Hit Through the Infield, Note, page 28",
        "why": "On a hit to right or right-center, U3 may read the play from near the line. If a throwback play at third is possible, rotate inside. If the throw is home with no immediate third-base play, the guide allows movement back beyond the baseline in fair territory."
      },
      {
        "q": "A Base Umpire has gone out and the fly ball is caught. The remaining Base Umpire comes inside the diamond in front of the last runner. Under the stated exception, when may they take that runner into third?",
        "options": [
          "At once, without telling the Plate Umpire",
          "Once the outfield umpire is back to cover home",
          "After communicating it with the Plate Umpire",
          "Once the runner has rounded second base"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Two Basic Coverage Principles - Division Principle, Exceptions, page 4",
        "why": "After a caught fly ball, the remaining Base Umpire who comes inside in front of the last runner may take that runner into third, but only after communicating with the Plate Umpire."
      },
      {
        "q": "Before turning their back to go out on a fly ball, what should the umpire do?",
        "options": [
          "Look at partners, then signal and call \"Going\"",
          "Wait for the Plate Umpire to call the fly ball",
          "Give the other base umpire the first chance to go out",
          "Run straight out calling \"Mine\", as fly balls are yours"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Outfield Coverage Key Points, page 7",
        "why": "Watch the flight of the ball, make umpire-to-umpire eye contact, then indicate and verbalize \"Going\" before turning your back to take the fly ball."
      },
      {
        "q": "In which direction do umpires signal an out on a caught fly ball in the outfield?",
        "options": [
          "Towards home plate, so the crew can see it",
          "Towards the infield, where play usually continues",
          "Towards the ball, after stopping and deciding",
          "Towards the Plate Umpire, to confirm the catch"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Outfield Coverage Key Points, page 7",
        "why": "Stop, decide and communicate. Signal the out toward the ball. Give a no-catch signal for a trapped ball when needed; an obvious no-catch does not require a routine safe signal."
      },
      {
        "q": "Once an umpire has gone out to the outfield, what must they do?",
        "options": [
          "Stay out until play ends, still watching the infield",
          "Return to the infield straight after the catch",
          "Come back to second base as soon as possible",
          "Stay out, watching the outfielder and the ball until it is thrown in"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Outfield Coverage Key Points, page 7",
        "why": "The umpire who goes out remains in the outfield until all play has ceased, while continuing to observe infield action in case information is needed in a crew discussion."
      },
      {
        "q": "Who signals a home run in the Three-Umpire System?",
        "options": [
          "The plate umpire, who has the best view of the fence",
          "The umpire nearest the ball, if it leaves the field",
          "U1 for right field, U3 for left field",
          "The outfield umpire; the plate umpire if none went out"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Outfield Coverage Key Points, page 7",
        "why": "The outfield umpire signals the home run. If no Base Umpire moves to the outfield, that responsibility belongs to the Plate Umpire."
      },
      {
        "q": "A base umpire mistakenly does not go out on a fly ball. Who makes the call?",
        "options": [
          "The umpire at second base, if there is one",
          "The plate umpire",
          "The base umpire nearest the ball",
          "The base umpire who did not go out"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Outfield Coverage Key Points, page 7",
        "why": "If a Base Umpire mistakenly does not go out on a fly ball, the Plate Umpire makes the call. Base umpires may assist on trapped balls. This does not require the crew to abandon its remaining coverage."
      },
      {
        "q": "With a runner on third, the runner's lead blocks U3's view of home plate. What starting-position adjustment does the guide allow?",
        "options": [
          "Move in front of the shortstop, with the runner behind you",
          "Stay on the foul line and accept the blocked view",
          "Move further up the line toward home plate",
          "Move into foul territory, up to 2 m off the line"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Mechanic for U3 at Third Base; Runner on Third Base - Starting Positions and Outfield Coverage, pages 6, 13",
        "why": "U3 must avoid being screened by the runner leading off or returning to third. The wider starting position in foul territory preserves the view needed for dead-ball situations and assistance on checked swings."
      },
      {
        "q": "At the pre-game meeting in the Three-Umpire System, where does U1 stand?",
        "options": [
          "Behind the plate, between the batters' boxes",
          "At the infield end of the right-hander's box",
          "At the infield end of the left-hander's box",
          "On the first base line, a third of the way up"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Three Umpire Field Mechanics and Coverage - Pre-Game Meeting Positioning, page 8",
        "why": "U1 stands at the infield end of the left-handed batter's box facing the back net. U3 takes the corresponding position at the right-handed batter's box."
      },
      {
        "q": "After the third out with no runners on base, who sweeps the pitcher's plate on the way to the base lines?",
        "options": [
          "U3",
          "Whoever is closest to the dugout",
          "The plate umpire",
          "U1"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Completion of Innings, page 10",
        "why": "The closest Base Umpire normally sweeps the pitching plate. With no runners on, or if both Base Umpires are equally distant, U3 takes the responsibility."
      },
      {
        "q": "On a play-back tag at first base, U1's first position does not give a clear view of the tag and the leading edge. What adjustment does the guide allow?",
        "options": [
          "Stay fixed where you are, and judge the tag from the runner's reaction",
          "Adjust, even into foul territory, keeping the leading edge in view",
          "Move directly behind the fielder for a close look",
          "Watch the glove, and judge the base from the runner's slide"
        ],
        "ref": "Appendix 3 (Three-Umpire Field Mechanics), Mechanic for a Tag Play at First Base in the Three-Umpire System, page 6",
        "why": "The first-base playback is often a swipe tag. The guide permits a foul-territory position when needed to keep the Four Essential Elements in front, but U1 must still see the leading edge. Adjust as the play develops."
      }
    ],
    "draw": 10
  },
  "m05-mkc": {
    "module": "Module 05 — Appendix 4: Elite Umpire Mechanics, Positioning Philosophies",
    "moduleShort": "Module 05",
    "kind": "Manual Knowledge Check",
    "title": "Appendix 4: Elite Positioning Philosophies",
    "nextLabel": "Continue to Presentations - Foundations to Appendix 4",
    "nextHref": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "In Appendix 4's Key Concepts and Glossary, what are the Four Essential Elements an umpire must observe together to make an accurate decision?",
        "options": [
          "The umpire's position, the angle, the distance and the base",
          "The pitcher, the catcher, the batter and the plate",
          "The ball, the defence, the offence and the base or area of play",
          "The starting position, calling position, focal point and leading edge"
        ],
        "correct": 2,
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 1 Key Concepts and Glossary, \"Four Essential Elements\", page 4"
      },
      {
        "q": "How does Appendix 4 define parallax error?",
        "options": [
          "Distortion from viewing a play at an angle, not in line with it",
          "Misjudging the timing, by signalling before the play has ended",
          "Losing sight of the ball as you move into position",
          "Starting too far from the base to see the tag"
        ],
        "correct": 0,
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 1 Key Concepts and Glossary, \"Parallax Error\", page 5; see also section 8 Parallax Error in Softball Umpiring, pages 12–13"
      },
      {
        "q": "Where is the Point of Plate (POP) position generally located?",
        "options": [
          "On the foul line, level with first base",
          "3–4 m (10–12 ft) directly behind home plate",
          "Halfway between home plate and the pitcher's plate",
          "3–4 m behind second base, on the diagonal"
        ],
        "correct": 1,
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 1 Key Concepts and Glossary, \"Point of Plate (POP) Position\", page 5"
      },
      {
        "q": "What disciplined sequence does Appendix 4 identify as the technique umpires use to avoid anticipation and cognitive bias before making and communicating a decision?",
        "options": [
          "See - Move - Decide - Call",
          "Position - Track - Judge - Signal",
          "Watch - Wait - Confirm - Announce",
          "Stop - See - Decide - Signal"
        ],
        "correct": 3,
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 1 Key Concepts and Glossary, \"Timing (Stop-See-Decide-Signal)\", page 6; see also section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, page 15"
      },
      {
        "q": "How does Appendix 4 describe its relationship to Appendix 5?",
        "options": [
          "Appendix 4 replaces Appendix 5 for umpires below elite level",
          "Appendix 4 and 5 cover the same content in different formats",
          "Appendix 4 provides the why; Appendix 5 will provide the how",
          "Appendix 4 is for trainers, while Appendix 5 is for umpires"
        ],
        "correct": 2,
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 11 Preparing for Appendix 5: Applying Elite Mechanics, page 16"
      }
    ]
  },
  "m05-pca": {
    "module": "Module 05 — Appendix 4: Elite Umpire Mechanics, Positioning Philosophies",
    "moduleShort": "Module 05",
    "kind": "Presentation Competency Assessment",
    "title": "Appendix 4: Elite Positioning Philosophies",
    "nextLabel": "Continue to Module 06 - Appendix 5: Elite Field Mechanics",
    "nextHref": "manuals.html#module-06",
    "watchFirst": "presentations.html#pres-01-05",
    "questions": [
      {
        "q": "On a bang-bang tag at third, the umpire clearly sees the glove touch the runner's leg but does not track whether the runner's hand was already on the base, and calls the runner out. Which risk from Appendix 4 does this show?",
        "options": [
          "Anticipatory signalling: the \"out\" was prepared before the play",
          "Affirmation bias: the glove contact \"confirmed\" an out too early",
          "Parallax error: the umpire was too far from the play",
          "Primary responsibilities: the umpire was at the wrong base"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, \"Affirmation Bias: Focusing Only on the Tag\", page 15",
        "why": "Focusing on the glove touching the runner can lead you to decide “out” too early. See both the tag and the runner’s contact with third base as all the elements come together so you can judge which happened first."
      },
      {
        "q": "A sharp line drive passes close to the third-base line, and the Plate Umpire must judge fair or foul from behind the plate. What does Appendix 4 say about this?",
        "options": [
          "No concern: the plate position lines up with the whole field",
          "Call it from memory of where the ball should have gone, not where it went",
          "Parallax matters for home runs, but not for line drives near a base",
          "Parallax can mislead: take a snapshot, then move to the line for another"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 8 Parallax Error in Softball Umpiring, \"Fair/Foul on Line Drives\", page 12",
        "why": "From behind the catcher, the Plate Umpire sees the ball at an angle to the foul line. That angle can make the ball appear to pass on the wrong side of the line. PU should also move to the foul line a view directly along the line gives a clearer basis for the fair/foul decision."
      },
      {
        "q": "To avoid a swipe tag at second base, a runner slides to the back corner of the bag, away from the umpire on the Second Base Diagonal Angle. What does Appendix 4 direct the umpire to do?",
        "options": [
          "Stay on the Diagonal Angle, the set reference for the play",
          "Move to the Point of Plate for a better angle",
          "Adjust along or off the diagonal to keep a clear view",
          "Hold position, then reposition after the play ends"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 1 Key Concepts and Glossary, \"Second Base Diagonal Angle\", page 5",
        "why": "As the runner slides toward the back corner of second, the best viewing angle may change. Move along or off the Second Base Diagonal Angle as needed to keep the tag and the runner’s touch of the base in view."
      },
      {
        "q": "On a potential tag play, a runner runs straight at the umpire, who must move suddenly to avoid a collision. What does Appendix 4 say this indicates?",
        "options": [
          "The umpire was in the wrong place or did not let the play develop",
          "The runner interfered, and should be called out for it",
          "The umpire read it well and should hold their ground next time",
          "It is normal: just a part of elite mechanics when played at full speed"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 4 Observation and calling positions, pages 7–8",
        "why": "Having to move suddenly to avoid the runner suggests you were in the runner’s path or moved too early. From your observation position, read the runner’s path and the fielder’s movement, then adjust to a clear angle on the tag."
      },
      {
        "q": "The umpire near second base clearly sees the pitcher's stepping foot land completely outside the pitching lane. The Plate Umpire's angle does not allow a clear view. What does Appendix 4 say the umpire near second base may do?",
        "options": [
          "Stay silent: illegal pitches are the Plate Umpire's call",
          "Tell the Plate Umpire privately at the next break",
          "Call the illegal pitch, if certain",
          "Signal the Plate Umpire if certain, but leave the call to them"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 6 Managing Pitching Philosophy, \"Responsibility and the Pitching Lane\", pages 9–10",
        "why": "The umpire near second may have a clearer view of the stepping foot than the Plate Umpire. Call an illegal pitch when you clearly see the stepping foot land completely outside the pitching lane."
      },
      {
        "q": "An umpire starts forming an \"out\" signal in their mind while the fielder is still completing the tag. What is this habit likely to do?",
        "options": [
          "Disrupt timing and lead to calling early",
          "Make no difference for an experienced umpire",
          "Speed up the reaction on bang-bang plays",
          "Affect force plays, but not tag plays"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, \"Anticipatory Signalling because the brain shifts focus away from processing the final elements of the action\", page 15",
        "why": "Preparing the out signal before the tag is complete draws your attention away from the end of the play and can lead to an early call. See the play through, process what happened, then decide and signal."
      },
      {
        "q": "In a Four-Umpire system, a fly ball goes into the gap where U1's and U2's areas overlap, and two outfielders converge on it. Which umpire should go out first, according to Appendix 4?",
        "options": [
          "U2 from the centre; U1 goes only if U2 cannot",
          "U1 and U2 together, to double-cover the ball",
          "The Plate Umpire, on converging fly balls",
          "U1; U2 goes only if U1 or U3 does not"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 7 Outfield coverage, \"In a Four-Umpire system\", page 11",
        "why": "When two outfielders converge in the area shared by U1 and U2, U1 has the first opportunity to go out. U2 goes out if U1 does not. If U1 goes out, U2 moves inside to cover first and second."
      },
      {
        "q": "Why does Appendix 4 say umpires must identify where on the runner's body the tag is applied?",
        "options": [
          "It decides the true race between the tag and the base",
          "It shows whether the tag was made with the bare hand",
          "It tells the crew which umpire has the call",
          "It decides whether the runner interfered with the fielder"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, \"Tag Location and Distance to the Base\", page 15",
        "why": "The point of contact on the runner's body determines the true race between the tag and the runner reaching the base. Misreading the tag location can lead to the wrong sequence of events."
      },
      {
        "q": "A Base Umpire deciding how to go out on a fly ball has two choices: one closer to the play with a partly blocked view, one farther away with a clean angle. Which reflects Appendix 4's principle?",
        "options": [
          "The farther one: angle takes priority over distance",
          "The closer one: proximity gives the most accurate view",
          "Whichever the Plate Umpire signals for",
          "The closer one: distance matters more in the outfield"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 7 Outfield coverage, pages 10–11",
        "why": "Angle takes priority over distance. The farther position gives you a clear view of the ball, the fielder, and the ground, helping you judge whether the ball was caught or trapped."
      },
      {
        "q": "A developing umpire treats their textbook starting position at second base as the place every call must be made from, even as the throw and tag pull the play toward the leading edge. Which principle in Appendix 4 does this miss?",
        "options": [
          "Primary responsibilities: rotate to another base first",
          "Dynamic positioning: there is no \"X marks the spot\"",
          "Pre-pitch preparation: anticipate the outfielders' depth",
          "Parallax error: get on the plane of the call, not \"in line\""
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 2.1 Dynamic Positioning and Adjustments, page 6",
        "why": "The starting position gives you an initial view of the play. As the throw and tag move toward the leading edge, adjust as needed to keep the ball, runner, fielder, and base in view when the tag is applied."
      },
      {
        "q": "What is the purpose of the 'mental snapshot' technique described in Appendix 4?",
        "options": [
          "To compare the call with a replay later",
          "To confirm the call against a partner's view",
          "To keep a mental picture of the play in case there is an appeal",
          "To combine two or more angles into a clearer 3D picture"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 8 Parallax Error in Softball Umpiring, \"Mental Snapshots\", page 12",
        "why": "Good judgement comes from gathering as much visual information as possible; obtaining the correct angle often matters more than physical proximity."
      },
      {
        "q": "Which sequence does Appendix 4 give for good timing on a play?",
        "options": [
          "Stop, see the play, decide, signal, process the play",
          "See the play, stop, process the play, signal, decide",
          "Stop, see the play, process the play, decide, signal",
          "See the play, process the play, stop, decide, signal"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, \"Anticipatory Signalling\", page 15",
        "why": "Preparing the signal before the play is complete shifts the brain's focus away from the final elements of the action and encourages early calling."
      },
      {
        "q": "According to Appendix 4, what does the brain tend to do when the eyes are not lined up with the play?",
        "options": [
          "Fill in the missing information, often incorrectly",
          "Slow the play down, so the call becomes easier",
          "Rely on the sound of the play, which is usually accurate",
          "Set the missing part aside, and judge the rest of the play"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 9 Visual Discipline and Cognitive Bias in Umpire Judgment, \"Affirmation Bias\", page 15",
        "why": "Poor angle or parallax combined with affirmation bias increases the likelihood of an incorrect call; when the eyes are not aligned with the play, the brain fills in missing information, often incorrectly."
      },
      {
        "q": "Under WBSC rules, what standard must be met before the umpire near second base calls an illegal pitch for the stepping foot?",
        "options": [
          "The pivot foot leaving the lane before the ball is released",
          "The pivot foot landing outside the lane",
          "Either foot landing partly outside the lane",
          "The stepping foot landing wholly outside the lane"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 6 Managing Pitching Philosophy, \"Responsibility and the Pitching Lane\", pages 9–10",
        "why": "Only the stepping foot must land within the pitching lane. The standard for enforcement is clear and obvious; the adjustment to see it is temporary and must not compromise primary responsibilities."
      },
      {
        "q": "According to Appendix 4, who can accurately judge whether a deep fly ball passes inside or outside the foul pole?",
        "options": [
          "The plate umpire, from behind the catcher",
          "An umpire on the foul line, with a clear view of the pole",
          "The umpire inside the diamond nearest the ball",
          "The umpire near second base, in line with centre field"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 8 Parallax Error in Softball Umpiring, \"Home Run Judgments\", page 12",
        "why": "Adding distance, or viewing from inside the diamond, increases parallax error; an umpire near second base is at an angle that distorts the judgement."
      },
      {
        "q": "From the slot, which parts of the strike zone does Appendix 4 say the plate umpire sees most clearly?",
        "options": [
          "The inside and the top; the outside and bottom are harder",
          "The outside and the bottom; the inside and top are harder",
          "The middle of the plate; the edges are harder",
          "The top and the bottom; the inside and outside are harder"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 8 Parallax Error in Softball Umpiring, \"Balls & Strikes\", page 12",
        "why": "The plate umpire's eyes are aligned with the inside and top planes; for the outside and low pitches the pitcher's release point and the catcher's glove movement give additional inputs."
      },
      {
        "q": "According to Appendix 4, how far behind second base is the standard starting position for U2 or U3?",
        "options": [
          "About 1 m (3 ft), on the diagonal",
          "About 3–4 m (10–12 ft)",
          "About 8–10 m (26–33 ft), directly behind",
          "About 6 m (20 ft), on the outfield grass"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 5 Starting position at second base: U2 or U3, page 8",
        "why": "This position establishes a proactive observation point and lets the umpire move efficiently around the base; starting further away increases the movement arc."
      },
      {
        "q": "According to Appendix 4, which hits must a base umpire in a 3- or 4-umpire system go out on?",
        "options": [
          "Balls hit over or near the fence, for a home run",
          "Balls the Plate Umpire points out to them",
          "Possible catches, outfield fair or foul calls and home runs",
          "Balls that will land in front of an outfielder for a hit"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 7 Outfield coverage, pages 10–11",
        "why": "In all cases angles take priority over distance."
      },
      {
        "q": "In a Four-Umpire system, what does U2 do when U1 goes out on a fly ball toward right field?",
        "options": [
          "Moves inside to cover first and second",
          "Goes out as well, to back up U1",
          "Stays at second base for a play there",
          "Rotates toward home plate"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 7 Outfield coverage, pages 10–11",
        "why": "U1 going out on hits to right field improves coverage of the bases closer to home plate."
      },
      {
        "q": "In a Three-Umpire system with U1 at first and U3 at third, how is the outfield divided for going out?",
        "options": [
          "Split by field: U1 takes right and centre, U3 takes left",
          "Whichever of U1 and U3 is nearer the ball",
          "The plate umpire takes them, unless a line call is needed",
          "Down the middle: U1 centre to right, U3 centre to left"
        ],
        "ref": "Appendix 4 (Elite Mechanics and Positioning Philosophies), section 7 Outfield coverage, pages 10–11",
        "why": "If an umpire starts at second base the split changes: the plate umpire covers fly balls from the left fielder (or right fielder) to the foul line."
      }
    ],
    "draw": 10
  },
  "m06-mkc": {
    "module": "Module 06 — Appendix 5: Elite Three, Four, Five and Six-Umpire Field Mechanics",
    "moduleShort": "Module 06",
    "kind": "Manual Knowledge Check",
    "title": "Appendix 5: Elite Field Mechanics",
    "nextLabel": "Continue to Presentations - Appendix 5, Part A: Key Concepts",
    "nextHref": "presentations.html#pres-5a",
    "questions": [
      {
        "q": "In Appendix 5a's Four Essential Element Theory (FEET), what are the four elements umpires observe together to make a correct call?",
        "options": [
          "The pitcher, the catcher, the batter and the base umpire",
          "The ball, the defence, the offence and the base or area of play",
          "The strike zone, the runner's lead, the tag and the glove",
          "The starting, observation and calling positions, and the base path"
        ],
        "correct": 1,
        "ref": "Appendix 5a (Elite Key Concepts), Key Concepts Introduction - Four Essential Element Theory (FEET), page 7",
        "why": "The ball, defensive player, offensive players and base or area of play must be seen together, including control of the ball and the tag/base relationship."
      },
      {
        "q": "Where is the Point of Plate (POP) area?",
        "options": [
          "A spot about 1-2 m (3-6 ft) behind home plate",
          "An area about 6-12 m (20-40 ft) behind home plate",
          "On the first-base line extension, behind first base",
          "An area about 2-4 m (6-12 ft) behind home plate"
        ],
        "correct": 3,
        "ref": "Appendix 5a (Elite Key Concepts), Point of Plate (POP) Position, page 17",
        "why": "POP is an area approximately 2-4 meters behind home, not a fixed calling spot. Use it when primary duties permit and adjust as the play develops."
      },
      {
        "q": "According to Appendix 5a, what does \"backfilling\" mean?",
        "options": [
          "Clearing the catcher to get a clear view of the whole field",
          "Moving to the leading edge of a base for a tag",
          "Counter-rotating to cover a base another umpire has left",
          "Returning to the starting position after the play has ended"
        ],
        "correct": 2,
        "ref": "Appendix 5a (Elite Key Concepts), Backfilling, pages 17, 18",
        "why": "Backfilling counter-rotates an umpire into coverage left vacant because another umpire must cover a play elsewhere. Read the play and communicate."
      },
      {
        "q": "What does Appendix 5a give as the purpose of the Five- and Six-Umpire Systems?",
        "options": [
          "Two outfield umpires take fly balls and the rest stay on the bases",
          "Two extra umpires take the Plate Umpire's base duties at third",
          "Rotations between the bases are no longer needed, as each base is covered",
          "The umpires can work from foul territory"
        ],
        "correct": 0,
        "ref": "Appendix 5a (Elite Key Concepts), Purpose of the Five and Six-Umpire Systems, page 22",
        "why": "Dedicated outfield coverage allows the remaining umpires to maintain infield/base coverage, particularly at third and home. This purpose is stated in Appendix 5a itself; detailed system mechanics are not assessed here."
      },
      {
        "q": "What is the purpose of the holding position described in Appendix 5a?",
        "options": [
          "To read whether third or home needs coverage, then move there",
          "To give a fixed calling spot, near third base, for each play",
          "To keep U1 near first base, instead of rotating home",
          "To let the Plate Umpire call two bases from a distance"
        ],
        "correct": 0,
        "ref": "Appendix 5a (Elite Key Concepts), Holding Position, page 17",
        "why": "The holding position is an oval area that permits active observation and adjustment. It can be nearer the likely play while still allowing movement to the other base if needed."
      }
    ]
  },
  "m06-pca": {
    "module": "Module 06 — Appendix 5a: Key Concepts",
    "moduleShort": "Module 06",
    "kind": "Presentation Competency Assessment",
    "title": "Appendix 5a: Key Concepts",
    "nextLabel": "Continue to Presentation - Appendix 5b: Three-Umpire System",
    "nextHref": "presentations.html#pres-5b",
    "watchFirst": "presentations.html#pres-5a",
    "questions": [
      {
        "q": "You are set for a force play when the fielder leaves the base to catch a wild throw and tries a swipe tag. What should you do?",
        "options": [
          "Keep your view and judge only whether the throw beat the runner",
          "Watch the runner, and assume the catch from the corner of your eyes",
          "Adjust so all four elements stay in view, then judge the play",
          "Move directly over the base for the closest possible look"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Four Essential Element Theory; Dynamic Movement; Force Plays; Making the Call, pages 7, 8, 11, 14",
        "why": "A developing tag can require a different angle from the initial force-play view. Preserve sight of all four elements, including control and the base touch, rather than assuming the original calling position remains sufficient."
      },
      {
        "q": "According to Appendix 5a, when does parallax error most commonly happen?",
        "options": [
          "When the umpire is too far from the play, at any angle, to judge it",
          "When the umpire is straight-lined with runner, fielder, ball and base",
          "When the umpire moves during the play and the view changes",
          "When the umpire is on the plane of the call, such as on a foul line"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Parallax Error, page 9",
        "why": "Parallax error can affect judgment before the umpire becomes completely straight-lined. An unsuitable angle can distort the apparent relationship between the runner, base and tag point, and greater distance can compound the problem. Straight-lining is particularly dangerous because the elements overlap, reducing depth perception and potentially hiding whether the runner touched the base before the tag. Use the leading edge when it provides the required view, and adjust purposefully to maintain an unobstructed angle and visual separation."
      },
      {
        "q": "An umpire wants to remove parallax error on a fair/foul call. What does Appendix 5a say they should do?",
        "options": [
          "Stand well back from the line, to see the whole field of play",
          "Let a base umpire take the call",
          "Wait for the ball to stop rolling before deciding, if you can",
          "Get on the plane of the call, such as the foul line"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Parallax Error, page 9",
        "why": "For a fair/foul decision, move onto the relevant fair/foul line so the ball can be judged against that plane directly. Additional timing and angle adjustments may still be needed for other elements of the play."
      },
      {
        "q": "With a runner on second, the umpire working the 2BDA may need to cover first base if U1 goes out. Which starting position does Appendix 5a prefer?",
        "options": [
          "Slightly toward the first-base side of the 2BDA",
          "Slightly toward the third-base side of the 2BDA",
          "Farther back on the 2BDA, for a wider view",
          "On the extension of the line from first through second"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Second Base Diagonal Angle, page 21",
        "why": "With a runner on second, starting on 1B side, the preferred side or slightly toward the first-base side of 2BDA helps the umpire move inside and cover first if U1 goes out. The position must still provide an unobstructed view of home and the batter and allow the umpire to establish the required angle and distance for the developing play. U2 does not then have to worry about the runners lead off from 2B."
      },
      {
        "q": "On a play, what distance from the base does Appendix 5a give for a force play and for a tag play?",
        "options": [
          "About 3 m (10 ft) for a force play and 5 m (16 ft) for a tag play",
          "About 5 m (16 ft) for a force play and 3 m (10 ft) for a tag play",
          "About 5 m (16 ft) for both",
          "About 3 m (10 ft) for both"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Optimising Angle and Distance, page 10",
        "why": "Appendix 5a gives approximately 5 meters for a force play and 3 meters for a tag play. These are working distances, not the separate before-pitch starting distances. Angle takes priority when angle and distance cannot both be ideal; retain room to adjust and reach the leading edge."
      },
      {
        "q": "U1 needs to come inside to cover more than one base, and stay able to adapt to a late going-out decision or a backfill. Which technique does Appendix 5a describe?",
        "options": [
          "A button hook, turning around the left shoulder",
          "A pivot, keeping the right foot planted near first base",
          "A drop step back toward the fence, then across",
          "A button hook, turning around the right shoulder"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Advanced Base Umpire Movements - U1 Using Button Hook, page 16",
        "why": "Button-hooking turns around the left shoulder after entering the diamond. It supports multiple-base coverage and adaptation to a changed rotation, backfill or a partner's late decision. U2 also uses it in the four-umpire example when U1 goes out."
      },
      {
        "q": "Why does Appendix 5a say an umpire must never be directly over a base when making a call?",
        "options": [
          "It is too close, so you cannot follow the throw into the glove",
          "It breaks the 90-degree angle to the throw",
          "It blocks the view of a secondary play at another base, behind you",
          "The ball, tag and leading edge line up and depth is lost"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Starting Position, Observation Position and Calling Position, page 12",
        "why": "Calling directly over the base can collapse the elements into a straight-lined view. This reduces visual separation and may distort whether the runner touched the base before the tag. A position just short of the leading edge, with appropriate angle, depth and adjustment, helps the umpire see the elements come together clearly."
      },
      {
        "q": "A ball is hit to the outfield and no umpire goes out. U2 can keep all Four Essential Elements in front from outside the diamond. What does Appendix 5a allow?",
        "options": [
          "All umpires may stay outside until the ball returns to the infield",
          "U2 must still come inside, just like the other base umpires do",
          "U2 may stay outside, but all come inside if anyone goes out",
          "U2 may stay outside, even if a partner goes out"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Advanced Base Umpire Movements - Inside/Outside Theory, page 16",
        "why": "Coming inside is the usual response to the ball in the outfield. Section 5a expressly allows U2 to remain outside if all four elements stay in front and nobody goes out. Any umpire going-out situation requires the remaining Base Umpires to come inside for coverage and in particular backfilling."
      },
      {
        "q": "In the four-umpire backfill example, U2 or U3 goes out and the Plate Umpire says they are staying at home for a play. What do the other base umpires do?",
        "options": [
          "U2/U3 covers third; U1 comes inside for first and second, if clear",
          "Both stay where they are until the play at home has ended",
          "U1 pushes the Plate Umpire to third, even though the play is at home",
          "U2/U3 covers second; U1 comes inside, if clear, and backfills first"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Advanced Base Umpire Movements - Backfilling, pages 17, 18",
        "why": "The Plate Umpire's home-coverage communication triggers this example. The remaining U2/U3 backfills third. If U1 cannot enter without interference, U1 moves toward the fence near the first-base dugout and the partner stays aware of possible second-base coverage."
      },
      {
        "q": "On a close force play, the runner reaches the base and then the fielder catches the throw. What error does Appendix 5a say an umpire who rushes the call is likely to make?",
        "options": [
          "Call the runner safe, since the throw arrived late",
          "Call the runner out, still processing the catch",
          "Call obstruction, since the fielder blocked the base",
          "Call the runner safe, and wait for an appeal on the catch"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Errors Due to Timing and Focus, page 21",
        "why": "The runner is safe in the stated sequence, but a rushed umpire may react to the later catch and call out. A slight pause allows all inputs to be processed in order before deciding and communicating."
      },
      {
        "q": "U1 must rotate home while the lead runner advances. What does Appendix 5a's home-coverage priority call for?",
        "options": [
          "Wait in the old first-base holding area until the runner has reached first",
          "Stop on the third-base line extension for a possible swipe tag",
          "Release first early, before the tag-up, and go straight to third",
          "Finish the first-base check, release and push PU to third, then go to POP"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Optimising Coverage at Home Plate; Starting Position, Observation Position and Calling Position; POP, pages 11, 12, 17",
        "why": "Lead-runner and home coverage have priority. Observe required tag-ups and the batter-runner's touch of first, including over the right shoulder when appropriate, then rotate promptly. The old U1 first-base holding area is omitted and only a reference point because it delays home coverage. POP is a flexible observation reference, not a fixed final call."
      },
      {
        "q": "What does Appendix 5a mean by \"active feet\"?",
        "options": [
          "Jogging in place between pitches, so you stay ready to move",
          "Taking small, quick steps on your toes while the ball is in the air",
          "Moving both feet when adjusting, on the balls of the feet",
          "Keeping one foot planted when the call is made"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Dynamic Movement; Making the Call, pages 8, 13, 14",
        "why": "Move both feet when possible to remain balanced on the balls of the feet and ready to adjust. This does not mean moving unnecessarily: remain stationary if the view is stable and clear; adjust when the view into the tag narrows or is blocked, keeping the head and eyes controlled."
      },
      {
        "q": "With a runner on first, or on first and third, where may the alternate starting position at second base be, provided the batter and home plate stay in view?",
        "options": [
          "About 3.5 m back, on the first-base side of the 2BDA",
          "About 3.5 m back, on the first-to-second line extension",
          "About 3.5 m back, just off the 2BDA on the third-base side",
          "About 6 m back, just off the 2BDA on the first-base side"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Second Base Diagonal Angle - Standard and Alternative Starting Positions, pages 18, 19, 20",
        "why": "The alternate is conditional, not the preferred default. Use it within the stated runner configurations when it provides an unobstructed view of home and the batter. Check the sightline for both left- and right-handed batters, including the effect of the pitcher’s exit path. The umpire must remain able to adjust toward 2BDA, reach the leading edge, or move inside to cover first if U1 goes out. They must not move farther toward the first-base-line extension."
      },
      {
        "q": "From the third-base-side alternate position at second, why must the umpire not move toward the extension of the line from first through second?",
        "options": [
          "The base can come between umpire and play, adding parallax",
          "It moves the umpire away from the 90-degree angle to the throw",
          "It can take the umpire too far from the tag",
          "It leaves the umpire outside the starting area, out of position"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Second Base Diagonal Angle - Alternative Starting Position and Further Guidance, pages 20, 21",
        "why": "The alternate already places the umpire on the third-base side of 2BDA. Moving farther toward 1BLE can place the base between the umpire and the tag, reducing visual separation and distorting whether the runner remains in contact with the base. Read the play and move toward 2BDA in the first instance, then adjust toward the first-base side or leading edge as required. The priority is an unobstructed view of the elements, rather than a fixed angle to the throw or remaining within a starting area."
      },
      {
        "q": "On a passed ball or wild pitch, the Plate Umpire does not need to rotate toward third, and a runner heads home. What does Appendix 5a say PU should do?",
        "options": [
          "Clear right with the catcher, then hold that calling position",
          "Stay behind the catcher during the retrieval, then call the tag at home",
          "Move straight onto the third-base line extension, ready for the play",
          "Clear left or right with the catcher, then find a calling position"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Plate Movement; Making the Call, pages 13, 14",
        "why": "The usual initial left movement has exceptions. On a passed ball or wild pitch without a required third-base rotation or coverage, clear according to the catcher's turn, then read and adjust for the play at home. Avoid 3BLE when it places the plate between you and the runner."
      },
      {
        "q": "What information does Appendix 5a say umpires should use in pre-pitch preparation?",
        "options": [
          "The game situation, then the standard rotation patterns",
          "The game situation plus players' speed, range and throwing arms",
          "The defensive alignment, to reach the calling position before contact",
          "The lead runner's speed and the nearest fielder; the rest after the hit"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Pre-Pitch Preparation, pages 14, 15",
        "why": "PPP combines the correct starting setup with knowledge of the game situation and players’ capabilities. Consider the count, outs, score, runners’ speed and intentions, outfield positioning and arms, and fielders’ range and ability to execute a play. Use that information to anticipate possibilities and adapt quickly. Anticipating a play does not mean committing to its outcome or moving early to a predetermined calling position."
      },
      {
        "q": "What should a base umpire do before deciding to go out on a fly ball, according to Appendix 5a?",
        "options": [
          "Choose coverage from the outfielders' positions as the ball is hit",
          "Go out if the ball heads into your area; your partners will adjust to it",
          "Leave the first chance to the umpire at second base",
          "Read the flight and catch chance, then check partners and communicate"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Pre-Pitch Preparation and Outfield Coverage, page 15",
        "why": "Watch the actual flight before committing. Pre-pitch knowledge of outfielder depth and ability supports the decision but does not replace reading the ball. Check partners and communicate. The corner umpire has the first option over the umpire at second; with both corners occupied in the three-umpire example, U1 has first option. Go out when the play requires it within the assigned coverage, while avoiding unnecessary movement that weakens base or home-plate coverage."
      },
      {
        "q": "A routine hit has clearly landed and is bouncing in the outfield. No catch, fair/foul or home-run call needs you to go out, and several runners are advancing. What should you do?",
        "options": [
          "Go out to see how the ball is fielded; partners cover the bases",
          "Move toward the outfielder for a better angle on the throw",
          "Stay with your base coverage, watching the ball and runners",
          "Stay with your base until the ball is fielded, then follow the ball"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Pre-Pitch Preparation and Outfield Coverage, page 15",
        "why": "Once the ball has clearly landed and no outfield judgment requires going out, maintain the assigned base coverage and prepare for advancing runners and secondary plays. Keep the ball and runners in view, read the developing throw, and adjust to obtain the required angle and distance. Unnecessary going out can weaken coverage, particularly at third and home."
      },
      {
        "q": "After the outfield call, the umpire who went out sees a nearby base left uncovered by a missed rotation, with a play about to happen there. What may that umpire do under Appendix 5a?",
        "options": [
          "Cover that base, and say so clearly to the crew",
          "Leave it: an umpire who went out has no more base duties",
          "Make the call there, and explain the change after the play",
          "Signal the nearest partner to leave their base and cover it"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), Advanced Base Umpire Movements - Umpire Goes Out, Infield Awareness; Backfilling, pages 16, 18",
        "why": "This is a specific elite correction for missing coverage, not routine drift back into an occupied area. The umpire who goes out must look back and observe infield plays. Clear communication such as \"I'm here\" and the umpire's name tells partners the empty location has been covered."
      },
      {
        "q": "All play is over and U1 is at home plate. What releases the crew to counter-rotate for the next pitch?",
        "options": [
          "The pitcher holding the ball in the circle, with runners back",
          "U1 calling \"Time\" at home plate",
          "U2 or U3 starting back to their position",
          "The Plate Umpire calling \"Play\" as they move back toward home"
        ],
        "ref": "Appendix 5a (Elite Key Concepts), End of Play Counter Rotations, page 21",
        "why": "When all plays have concluded and U1 is at home, U1 calls time to release the crew for counter-rotation. The return is coordinated: an umpire retains responsibility until released by the incoming umpire taking control. Possession in the pitcher’s circle alone does not initiate this sequence, and leaving early can create an uncovered base."
      }
    ],
    "draw": 10
  },
  "m07-mkc": {
    "module": "Module 07 — Appendix 5b: Three-Umpire System",
    "moduleShort": "Module 07",
    "kind": "Manual Knowledge Check",
    "title": "Appendix 5b: Three-Umpire System",
    "nextLabel": "Continue to Presentation - Appendix 5b: Three-Umpire System",
    "nextHref": "presentations.html#pres-5b",
    "questions": [
      {
        "q": "With no runners on, where does U3 start in the three-umpire system (Appendix 5b)?",
        "options": [
          "About 3.5 m behind third, up to 2 m off the line in foul territory",
          "About 5.5 m behind third, just off the line in foul territory",
          "About 4.5 m behind third, just off the line in foul territory",
          "About 3.5 m back near 2BDA, on the first-base side of second"
        ],
        "correct": 1,
        "ref": "Appendix 5b (Three-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions, page 23; see also the presentation slides 3, 4, 5",
        "why": "The no-runner reference is about 5.5 meters behind third, just off the line. The other distances and locations relate to different runner configurations. Depth is approximate and must permit timely movement and a clear view."
      },
      {
        "q": "U3 starts near 2BDA and reads a pickoff throw to second. How should U3 adjust (Appendix 5b)?",
        "options": [
          "Back up about 3 m from the starting position, then read the tag",
          "Hold the starting position, since 2BDA is the calling spot",
          "Move to about 3 m from the base, keeping all four elements in view",
          "Move onto the first-base line extension, ready for a swipe tag"
        ],
        "correct": 2,
        "ref": "Appendix 5b (Three-Umpire System), Pickoff Plays; Free runner from 2B to 3B, page 24; see also the presentation slides 6, 7, 21",
        "why": "About 3 meters describes the working distance from the base, not a prescribed three-meter backward movement. Read the runner and fielder and adjust for an unobstructed view. The PDF heading identifies U3 although the sentence beneath it mistakenly says U2."
      },
      {
        "q": "Three-umpire system, runners on first and third. How is the lead-off call (leaving the base too early) shared (Appendix 5b)?",
        "options": [
          "U1 takes first; U3 takes second; the Plate Umpire takes third",
          "The umpire nearest each runner takes that runner",
          "U1 takes first and second; U3 takes third",
          "U1 takes first; the Plate Umpire takes second and third"
        ],
        "correct": 2,
        "ref": "Appendix 5b (Three-Umpire System), Tag Ups; Leadoffs; Batter Runner or Last Runner to third base, page 25",
        "why": "The leadoff allocation is U1 at first and second, U3 at third. Do not confuse leaving early on the pitch with tag-up responsibilities on a caught fly ball."
      },
      {
        "q": "Three-umpire system, runner on first, U1 at first and U3 at second. Why does U1 take right field, even some balls behind U3?",
        "options": [
          "U1 has a good line and trap angle, and U3 can rotate inside more easily",
          "U3 must stay outside at second, so their angle on the tag does not change",
          "U1 going out can remove first-base duties until the ball comes in",
          "U1's deeper route, behind the runner, gives U1 priority on outfield balls"
        ],
        "correct": 0,
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Area, page 32; see also the presentation slides 13, 14",
        "why": "The allocation combines useful line and trap-ball angles with efficient base coverage. U3 can enter the diamond, watch the tag-up and cover first/second more readily than U1 can time a button hook around the runner."
      },
      {
        "q": "Three-umpire system: a Base Umpire goes out and the fly ball is not caught. Who takes the batter-runner through to third?",
        "options": [
          "The Plate Umpire, so the other Base Umpire can take first and second",
          "The other Base Umpire, telling the Plate Umpire so they can cover home",
          "The outfield umpire, returning to third once the catch is ruled on",
          "The other Base Umpire, as far as second; the Plate Umpire takes third"
        ],
        "correct": 1,
        "ref": "Appendix 5b (Three-Umpire System), Tag Ups; Leadoffs; Batter Runner or Last Runner to third base; Outfield Fly-Ball Coverage Area, pages 25, 31; see also the presentation slides 15, 23",
        "why": "The remaining Base Umpire covers first and second and takes the batter-runner to third. For a caught fly ball, taking the last runner to third depends on reaching an advantageous position and communicating with the Plate Umpire."
      }
    ]
  },
  "m08-mkc": {
    "module": "Module 08 — Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "moduleShort": "Module 08",
    "kind": "Manual Knowledge Check",
    "title": "Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "nextLabel": "Continue to Presentation - Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "nextHref": "presentations.html#pres-5c",
    "questions": [
      {
        "q": "How does the crew line up at the plate meeting in the four-umpire system?",
        "options": [
          "PU behind the boxes; U1, U2, U3 in a line from first base toward third",
          "PU behind the boxes; the Base Umpires behind PU in their rotation order",
          "PU behind the boxes; U2, U1, U3 in front, from the first-base side",
          "PU in front of the boxes facing the catcher; Base Umpires at third"
        ],
        "correct": 2,
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays, page 40",
        "why": "The stated U2, U1, U3 arrangement in front of the boxes allows the crew to peel off to their assigned starting positions. PU remains behind the boxes at the point of the plate."
      },
      {
        "q": "Four-umpire system, runner on first. Where does U1 start?",
        "options": [
          "About 5.5 m behind first, the same depth as when there are no runners",
          "About 3.5 m behind first in foul territory, with home in view",
          "About 4.5 m behind first in fair territory, in line with the second baseman",
          "About 3.5 m back at 2BDA, leaving the first-base pickoff to U2"
        ],
        "correct": 1,
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays, page 40; see also the presentation slides 3, 4",
        "why": "The runner-at-first reference is approximately 3.5 meters behind the base in foul territory. Keep the home-plate view clear and remain ready to adjust for the runner's return or a developing tag."
      },
      {
        "q": "U2 goes out on a fly ball. Which crew allocation includes the correct third-base tag-up responsibility?",
        "options": [
          "U1 watches first and third while PU watches the catch.",
          "U3 keeps third while U1 watches first and second.",
          "U2 watches third, U3 watches second and U1 watches first.",
          "PU watches third, U3 watches second and U1 watches first."
        ],
        "correct": 3,
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41; see also the presentation slide 9",
        "why": "U3 rotates to second, including its tag-up. PU has the third-base tag-up while U1 retains first. The movement and tag-up responsibilities must be coordinated."
      },
      {
        "q": "A fly ball could be taken by U2 or by a corner umpire. Who has the first option in the four-umpire system?",
        "options": [
          "U2, since the central position gives U2 priority if both could take it",
          "The corner umpire (U1 or U3); U2 goes if the corner umpire does not",
          "Whoever the Plate Umpire chooses once the outfielder reaches the ball",
          "Both go out at first, and the one farther away returns to the bases"
        ],
        "correct": 1,
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Area, page 43; see also the presentation slide 7",
        "why": "Corner priority combines useful line and pole angles with efficient base coverage. Reading the ball and partners before committing helps avoid overlapping coverage and unnecessary rotation."
      },
      {
        "q": "Four-umpire system, no runners or a runner on first only. What does the Plate Umpire do on an infield hit?",
        "options": [
          "Rotate to third as soon as the batter-runner leaves the box",
          "Stay at POP and leave interference near first to U1",
          "Trail about a third of the way toward first, then return home",
          "Trail the batter-runner through first and second, then hand home to U3 if needed"
        ],
        "correct": 2,
        "ref": "Appendix 5c (Four-Umpire System), Live Ball Play from Infield; Ground Ball to Outfield, page 42",
        "why": "The infield-play instruction is to trail for possible interference, tag or assistance, while retaining fair/foul responsibility, then return home as the batter-runner reaches first. Other runner configurations use POP."
      }
    ]
  },
  "m07-pca": {
    "module": "Module 07 — Appendix 5b: Three-Umpire System",
    "moduleShort": "Module 07",
    "kind": "Presentation Competency Assessment",
    "title": "Appendix 5b: Three-Umpire System",
    "nextLabel": "Continue to Presentation - Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "nextHref": "presentations.html#pres-5c",
    "watchFirst": "presentations.html#pres-5b",
    "questions": [
      {
        "q": "Which complete between-inning arrangement follows Appendix 5b, with all umpires standing off the fair/foul lines?",
        "options": [
          "PU one-third toward third; U1 halfway toward first; U3 two-thirds toward third.",
          "PU halfway toward third; U1 one-third toward first; U3 two-thirds toward third.",
          "PU one-third toward third; U1 two-thirds toward first; U3 halfway toward third.",
          "PU one-third toward first; U1 halfway toward first; U3 two-thirds toward third."
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions, page 23",
        "why": "The specified arrangement is PU one-third up the third-base side, U1 halfway up the first-base side, and U3 two-thirds up the third-base side, all off the lines."
      },
      {
        "q": "With a runner on first only, where does U1 start in the three-umpire system (Appendix 5b)?",
        "options": [
          "About 3.5 m behind first and 2-3 m into foul territory, like U3 with a runner on third",
          "About 5.5 m behind first, just off the line in foul territory",
          "About 3.5 m behind first, near the line in foul territory, with a clear view of home",
          "About 3.5 m back on the third-base side of 2BDA"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions, page 23; see also the presentation slides 4, 5, 18",
        "why": "U1 starts about 3.5 meters behind first in foul territory. The line-side position supports a quick playback and fair/foul coverage. U1 may adjust slightly for a clear home-plate view; U3's wider third-base offset is not automatically copied at first."
      },
      {
        "q": "With a runner on third, why may U3 start about 3.5 m behind third and up to 2 m into foul territory?",
        "options": [
          "To line up with the catcher's throw on any pickoff play",
          "To get an earlier route to second base before the runner commits toward home",
          "To have one close calling spot that suits the expected tag",
          "So a runner leading off in foul territory does not block the view of home"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions, page 23; see also the presentation slides 5, 22",
        "why": "The offset protects U3's view through the pitch and lead-off, especially when a runner leads widely in foul territory. U3 reads the runner's return and fielder's tag and adjusts rather than holding a fixed calling spot."
      },
      {
        "q": "U1 starts at first and reads a pickoff throw back to first. How should U1 position (Appendix 5b)?",
        "options": [
          "Keep the 5 m force-play distance, and stay at 90 degrees to the throw throughout",
          "Work to about 3 m into foul territory, or step fair for a leading-edge view",
          "Move onto the first-base line extension and use that spot for the pickoff",
          "Move beside the fielder's glove and judge by when the ball arrives"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pickoff Plays; Free runner from 2B to 3B, page 24; see also the presentation slide 18",
        "why": "Read the runner's path and fielder's action. The guide permits a foul-territory angle within the stated limit or a step inside for a leading-edge view. The objective is to see the tag and base contact together. The speed of the play may dictate the umpires movement, foul is often the best option staying aware of the leading edge."
      },
      {
        "q": "The bases are loaded and one Base Umpire goes out on a fly ball. Which statements about the tag-ups are correct?",
        "statements": [
          "The remaining Base Umpire watches the tag-ups at first and second.",
          "The Plate Umpire watches the tag-up at third.",
          "The remaining Base Umpire rotates inside.",
          "If a rotation stops you seeing first touch and the runner together, use your partner's view and say who has it."
        ],
        "options": [
          "Statements 1 and 2 only.",
          "Statements 1, 3 and 4 only.",
          "Statements 2, 3 and 4 only.",
          "All four statements."
        ],
        "ref": "Appendix 5b (Three-Umpire System), Tag Ups; Leadoffs; Batter Runner or Last Runner to third base, page 25; see also the presentation slide 16",
        "why": "All four are correct. Remaining inside coverage is divided so the Base Umpire watches first/second tag-ups and PU watches third. If a rotation prevents seeing first touch and the runner together, use partner information and communicate who has the observation; do not infer it."
      },
      {
        "q": "A runner is on second and U3 is stationed at third. Who has the lead-off call at second as the pitch is delivered?",
        "options": [
          "U1, who has lead-offs at first and second",
          "U3, since U3 also has the tag-up at second",
          "U3, who has lead-offs at second and third",
          "U1 and U3 together; the first to signal decides"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Tag Ups; Leadoffs; Batter Runner or Last Runner to third base, page 25; see also the presentation slide 16",
        "why": "U1 has the second-base lead-off responsibility. A leadoff on the pitch and a tag-up on a caught fly ball are different observations with different allocation provisions; the tag-up exception does not change this leadoff assignment."
      },
      {
        "q": "No runners, U1 at first and U3 at third. The centre fielder runs toward right field for a fly ball. Who takes it?",
        "options": [
          "U3, since the centre fielder started in U3's central sector; U1 holds first",
          "U1 goes out toward right; U3 rotates inside for base coverage",
          "The Plate Umpire, whenever the centre fielder moves; both Base Umpires hold",
          "U1 and U3 both go out until it is clear who will make the catch"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Area, page 31; see also the presentation slides 9, 14",
        "why": "From the corner starts, U1 covers the normally positioned center fielder moving toward right and the right-field foul sector. U3 covers center toward left. Read flight and partners and communicate before committing."
      },
      {
        "q": "Runner on first, U1 at first and U3 at second. The left fielder runs toward the left-field foul line for a fly ball. Who rules fair/foul and catch/no catch?",
        "options": [
          "U3, as the umpire responsible for the third-base side",
          "U1, crossing the centre; U3 covers first",
          "The Plate Umpire, in the open left-field line sector",
          "U3 rules the catch; the Plate Umpire rules fair/foul"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Area; Outfield Fly-Ball Coverage Movements, pages 32, 36; see also the presentation slides 12, 13",
        "why": "With U3 starting at second, PU covers the left fielder toward the open left-field foul line. U3 covers the center sector and the left fielder moving toward center. Specifying the fielder's direction avoids the ambiguity of simply saying \"to F7.\""
      },
      {
        "q": "No runners. U1 goes out toward right and a play may develop on the batter-runner at first. Who covers first (Appendix 5b)?",
        "options": [
          "U3 takes the first play at first; the Plate Umpire stays at home",
          "The Plate Umpire, then hands first to U3 as the batter-runner passes",
          "U1 comes back in for the play at first, then hands it to U3",
          "The Plate Umpire, following the batter-runner around to third"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Movements, page 33; see also the presentation slide 15",
        "why": "The no-runner/U1-out case is an exception to a blanket first/second-base allocation. PU handles the possible initial first-base play. U3 rotates inside and assumes first/second after the batter-runner passes first, then takes the batter-runner toward third while PU prepares home."
      },
      {
        "q": "No runners and an infield ground ball. What does the Plate Umpire do (Appendix 5b)?",
        "options": [
          "Stay at POP, then rotate to third if the batter-runner advances",
          "Rotate at once to third, leaving first-base observations to U3",
          "Trail the batter-runner to first, then keep following toward second if they go",
          "Trail about a third of the way to first, then rotate to third if they advance"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Live Ball Play from Infield, page 26; see also the presentation slides 2, 15",
        "why": "PU trails for potential interference, a tag nearer home and assistance at first, while retaining fair/foul responsibility. Once the batter-runner reaches first and advances toward second, PU prepares third-base coverage rather than duplicating U3 at second."
      },
      {
        "q": "PU or U1 is covering home from the POP observation area. Which statements follow the Appendix 5b presentation?",
        "statements": [
          "If the catcher already has the ball and the play is at the leading edge, move forward and left as needed.",
          "If ball and runner arrive together and a swipe tag develops outside, move forward and right to look into the tag.",
          "Move early toward the third-base line extension, ready for a swipe tag.",
          "Read the runner's path, the timing of the ball and any obstruction or interference, keeping the elements in view."
        ],
        "options": [
          "Statements 1, 2 and 4 only.",
          "Statements 1 and 3 only.",
          "Statements 2 and 3 only.",
          "All four statements."
        ],
        "ref": "Appendix 5b (Three-Umpire System), Live Ball Play from Infield; Ground Ball to Outfield, pages 28, 29, 30; see also the presentation slides 27, 28",
        "why": "Statements 1, 2 and 4 are correct. The catcher's possession, the runner's approach and the ball's arrival help identify the likely contact area. Read and adjust from POP, preserving the view and ability to respond to a change. A rare swipe-tag position is not the routine destination."
      },
      {
        "q": "Runner on first; U3 starts on the first-base side of 2BDA. An infield throw makes a force play at second. How should U3 move?",
        "options": [
          "Move right toward 2BDA, the same move as for a steal tag",
          "Move closer along the same line, keeping about the same angle",
          "Move left toward the leading edge, about 90 degrees to the throw",
          "Move right toward the first-to-second line extension to centre the base"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Live Ball Play from Infield, page 28; see also the presentation slides 6, 21",
        "why": "Being closer to second does not correct a poor angle. From the standard first-base-side start, read the force play and work to your left toward the leading edge. Do not move right automatically on a force play. An adjustment toward 2BDA may suit a developing steal tag, but that is a different play. Keep possession, fielder/base contact and the runner visible, and adjust again if a tag develops."
      },
      {
        "q": "Runner on first only. Where does U3 start at second in the three-umpire system (Appendix 5b)?",
        "options": [
          "On the third-base side alternate as the default, since a steal comes first",
          "About 3.5 m back, first-base side of 2BDA; the third-base side is an option",
          "Toward the first-base line extension, for a view of any swipe tag",
          "About 6 m back, deeper than the fielders, so the pitcher cannot block the batter"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions, page 23; see also the presentation slides 6, 7, 8, 21",
        "why": "The presentation identifies the first-base-side start as preferred because it preserves the shorter inside route, including first-base coverage. The alternate is conditional, close to 2BDA, and must preserve the view throughout the pitch. From the alternate, initial movement is toward 2BDA, not farther toward 1BLE."
      },
      {
        "q": "Runners on first and second, none on third, and neither Base Umpire goes out. The Plate Umpire has a fly ball in the right-field line sector. Who watches the tag-ups?",
        "options": [
          "U1 watches first and U3 watches second; the Plate Umpire judges the catch",
          "U1 watches both, since U1 has the lead-offs at first and second",
          "The Plate Umpire watches both, as well as judging the catch",
          "U3 watches first and U1 watches second; the Plate Umpire judges the catch"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Tag Ups; Leadoffs; Batter Runner or Last Runner to third base, page 25; see also the presentation slide 16",
        "why": "With first and second occupied and third empty, U3 has the second-base tag-up. The presentation explains that U3 can see that relationship while U1 rotates inside and has first to watch. Leadoff responsibility on the pitch is a separate allocation."
      },
      {
        "q": "Only a runner on third, U1 at first and U3 at third. An infield ground ball is hit. What should U3 do?",
        "options": [
          "Rotate inside as soon as the ball is fielded; the Plate Umpire takes third",
          "Stay at third until the plays at first and second have finished",
          "Hold third until the runner commits home, then rotate to second",
          "Follow the runner home; the Plate Umpire rotates to third"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Live Ball Play from Infield, page 27; see also the presentation slides 15, 17",
        "why": "Do not abandon a runner who can still be played on at third. Once the runner commits home, U3 can release and rotate. U1 reads U3's movement and covers both first and second if U3 cannot release."
      },
      {
        "q": "No runners, Base Umpires on the corners. A ground ball reaches the outfield. What does U1 do (Appendix 5b)?",
        "options": [
          "Rotate to POP at contact, leaving any force play at first to the Plate Umpire",
          "Button-hook to second and leave home to the Plate Umpire until the play ends",
          "Stay at first throughout; the Plate Umpire covers third and home",
          "Watch first for a throw-in, then rotate to POP as the runner heads to third"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Ground Ball to Outfield, page 29; see also the presentation slides 17, 18",
        "why": "With no original runners, U1 first protects the possible outfield-to-first play. The batter-runner's advance from second toward third triggers U1's home rotation in this case. Do not apply this timing to a runner-on-first case where the lead runner can threaten home earlier."
      },
      {
        "q": "U1 at first, U3 at third. U3 starts out, then reads that the ball will not be caught. U1 has already started inside. What should happen?",
        "options": [
          "U3 returns to third without a word; U1 keeps second, third and home",
          "U3 takes second without a word, and expects U1 to notice and adjust",
          "U3 keeps going out, as signalled, to avoid confusing the crew",
          "U3 calls and signals that they have second; U1 adjusts toward home"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Area; Three-Umpire System Rotation Memory Map, pages 31, 39; see also the presentation slide 10",
        "why": "The correction restores the three-umpire infield rotation and improves coverage around the diamond. The communication is essential because U1 may already have responded to U3's initial movement. Read and coordinate rather than silently reversing the coverage."
      },
      {
        "q": "U3 has gone out. U1 is inside and a tag develops at second, but the fielder blocks U1's view of the tag. What should U1 do?",
        "options": [
          "Copy the outside 2BDA angle from inside, and keep it through the tag",
          "Toward third for a leading-edge tag, toward first for one outside the base",
          "Move straight in closer, using distance to make up for the blocked angle",
          "Hold the lane picked from the throw, and adjust on the next play instead"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Movements, pages 34, 35; see also the presentation slides 24, 25, 26",
        "why": "Inside positioning has different restrictions from an outside start. Read the likely tag location and use the lane that keeps it in front, then adapt if it changes. These are inside working lanes, not permission to move farther toward 1BLE from the outside third base side alternate. Protect element separation and avoid simply mirroring outside mechanics."
      },
      {
        "q": "How does U3 position for a pickoff throw to third (Appendix 5b)?",
        "options": [
          "Stay at about the starting depth, using the catcher's throw line as the angle",
          "Move into fair territory to the leading edge, as soon as the pickoff starts",
          "Work to about 3 m from third in foul territory, then adjust to the tag",
          "Move behind the returning runner to line up runner, glove and base"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Pickoff Plays; Free runner from 2B to 3B, page 24; see also the presentation slide 22",
        "why": "The runner's return path and fielder's action guide the angle. The foul-territory reference is about 3 meters with the 45-degree limit. Adjust to look into the actual tag; do not assume every return uses the same contact point."
      },
      {
        "q": "U1 has gone out on a fly ball. What does U3 do (Three-Umpire Rotation Memory Map)?",
        "options": [
          "Rotate inside to cover first and second, ready to take the runner to third",
          "Stay outside near 2BDA and cover first and second from there",
          "Move to the third-base holding area, leaving first and second to PU",
          "Hold third for the next throw, leaving first open until U1 comes back inside"
        ],
        "ref": "Appendix 5b (Three-Umpire System), Outfield Fly-Ball Coverage Area; Outfield Fly-Ball Coverage Movements; Three-Umpire System Rotation Memory Map, pages 31, 33, 39; see also the presentation slides 15, 23",
        "why": "The memory map puts U3 inside, past the pitcher to second line, for first and second when U1 goes out. Read the runner and communicate continued third base coverage. With no original runners, the detailed U1-out case gives PU the initial first-base play before U3 assumes it after the batter-runner passes first."
      }
    ],
    "draw": 10
  },
  "m08-pca": {
    "module": "Module 08 — Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "moduleShort": "Module 08",
    "kind": "Presentation Competency Assessment",
    "title": "Appendix 5c & d: Four, Five and Six-Umpire Systems",
    "nextLabel": "You've completed all eight required modules - view your full assessment record",
    "nextHref": "#top",
    "watchFirst": "presentations.html#pres-5c",
    "questions": [
      {
        "q": "Which U2 between-inning position is specified for the four-umpire system?",
        "options": [
          "One-third of the way from home to first, off the line.",
          "Two-thirds of the way from home to third, off the line.",
          "One-third of the way from home to third, off the line.",
          "Two-thirds of the way from home to first, off the line."
        ],
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays, page 40",
        "why": "U2 uses the first-base side about two-thirds of the way from home to first. U1 is one-third up the same side; PU and U3 use the corresponding thirds on the third-base side."
      },
      {
        "q": "Four-umpire system, a runner on any base. Where does U2 start?",
        "options": [
          "About 3.5 m behind second, adjusting for a clear view of the pitch",
          "About 4.5 m behind second, the same depth that is used with no runners",
          "About 5.5 m behind second, the same depth as the corners",
          "On the third-base side alternate whenever a runner is on base"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays, page 40; see also the presentation slides 3, 5, 6",
        "why": "The guide reduces U2's reference depth from about 4.5 meters with no runners to about 3.5 meters with a runner. These are approximate starts, selected to preserve sightlines and the ability to move inside or adjust to a play. The alternate is conditional, not automatic."
      },
      {
        "q": "A fly ball goes straight into the central outfield sector. Neither corner umpire has taken it, and it is not carrying toward a line. Who goes out?",
        "options": [
          "U1, since the corner umpires have priority on fly balls",
          "The Plate Umpire, who keeps central-field calls from home",
          "U2, after reading the flight and telling the crew",
          "U3, since U2 must stay at second with runners on"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Area, page 43; see also the presentation slide 7",
        "why": "U2 has the central sector. U1 and U3 have first option on appropriate overlapping balls, but that does not transfer every central ball to a corner. Read the actual flight and partners and then be decisive."
      },
      {
        "q": "Four-umpire system: U1 goes out on a fly ball with a runner on first. Who watches the tag-up at first?",
        "options": [
          "U2, who will cover first and second once inside",
          "The Plate Umpire, while U2 rotates inside",
          "U3, who has a corner-to-corner angle from third",
          "U1, watching back while going out to the ball"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41; see also the presentation slide 8",
        "why": "PU has the first-base tag-up when U1 goes out. U2 takes second and U3 takes third. A future base-call responsibility does not automatically assign an earlier tag-up when the rotation limits the umpire's view."
      },
      {
        "q": "Runners on base and U2 goes out. How are the tag-ups shared?",
        "options": [
          "U1 watches first and second, U3 third; the Plate Umpire stays at home",
          "The Plate Umpire watches first and second; U1 goes home; U3 keeps third",
          "U1 watches first, U3 watches second, the Plate Umpire watches third",
          "U3 watches first, U1 watches second, the Plate Umpire watches third"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41; see also the presentation slide 9",
        "why": "When U2 goes out, U3 takes second including the tag-up there. U1 retains first and PU takes third. The umpire going out does not continue to judge the infield tag-ups from the outfield."
      },
      {
        "q": "Four-umpire system: what is U1's normal route, and what does U1 do if the Plate Umpire stays home for a quick play (a backfill)?",
        "options": [
          "Button-hook inside on the ball and keep first and second throughout",
          "Go out or rotate home; if PU stays home, support first and second coverage",
          "Stay at first until the runners stop; U2 makes a home rotation unnecessary",
          "Go out or rotate home; if PU stays home, still take home"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements; Four-Umpire System Rotation Memory Map, pages 46, 47; see also the presentation slides 9, 10",
        "why": "The memory map says U1 does not need a button hook for the normal four-umpire route. That is not an absolute ban on adjusting or working inside during an exceptional backfill. Read PU, communicate and protect the next required coverage without crowding the home play."
      },
      {
        "q": "No runners and no umpire goes out. A ground ball reaches left field. What does U2 do?",
        "options": [
          "Stay outside for the angle on the throw from left field",
          "Button-hook inside, as on a ball to right field",
          "Rotate to third, so that U3 can take the throw at second",
          "Move toward first and leave the next play at second to U1"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Live Ball Play from Infield; Ground Ball to Outfield; Four-Umpire System Rotation Memory Map, pages 42, 47",
        "why": "The detailed ground-ball section specifies staying outside for the left-field return angle. Stating no runners also matches the memory-map example. This does not override the inside rotation required when a Base Umpire goes out."
      },
      {
        "q": "U1 goes out toward right field with runners on second and third. How does the rest of the crew cover?",
        "options": [
          "U2 keeps second, U3 keeps third, PU moves toward first to help",
          "U3 rotates to second, U2 backfills first, PU covers both home and third",
          "U2 stays outside for first and second, U3 keeps third, PU keeps home",
          "U2 button-hooks in for first and second, U3 keeps third, PU keeps home"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements, page 44; see also the presentation slides 7, 8",
        "why": "When U1 goes out, U2 covers first and second and U3 retains third. A play may develop at home, PU prioritises home and POP rather than initiating the U2/U3-going-out rotation. This is one reason U1 going out supports efficient coverage."
      },
      {
        "q": "U2 goes out. When does U1 rotate home if there were no runners at the start, compared with runners on?",
        "options": [
          "No runners: as the runner passes second. Runners on: after the touch at first",
          "No runners: at contact. Runners on: once the batter-runner passes second",
          "No runners: after the touch at first. Runners on: as the runner passes second",
          "In both cases: once the batter-runner has passed second and is going to third"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements, pages 45, 46; see also the presentation slide 9",
        "why": "The detailed PDF distinguishes the no-runner trigger from runners-on timing. The presentation emphasizes not waiting unnecessarily at first when the lead runner advances to potentially score at home; use the shoulder check, communicate, and trust the inside umpire's subsequent first-base coverage."
      },
      {
        "q": "U2 has gone out. The Plate Umpire reads a quick play at home before U1 can get there, and says they are staying home. What should the crew do?",
        "options": [
          "U3 stays at second; U1 still takes home, as was first assigned to them",
          "U1 continues to POP and shares the home call with PU",
          "The outfield umpire leaves the catch and runs in to cover third base",
          "U3 backfills third; U1 supports first and second, clear of the play"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements; Four-Umpire System Rotation Memory Map, pages 45, 46, 47; see also the presentation slide 10",
        "why": "The first home play remains the priority. PU's decision triggers the backfill: the remaining U3 fills third, with U1 adjusting as needed for first/second."
      },
      {
        "q": "Compare U1 (runner on first) with U3 (runner on third). How do their starting positions differ?",
        "options": [
          "Both 3.5 m back and 2-3 m into foul ground, using the same offset for each",
          "Both 3.5 m back; U3 may sit further into foul ground, since the runner leads at U3",
          "Both 3.5 m back; U1 sits further into foul ground, to look across the returning runner",
          "Both 3.5 m back, each may use an offset chosen before the pitch and kept"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays; Free runner from 2B to 3B; Tag-ups; Leadoffs, pages 40, 41; see also the presentation slides 3, 4, 11, 15",
        "why": "The corners are not mirror-image starts. At first, the runner leads away from U1, so U1 starts just off the line in foul territory with an unobstructed view of home. Starting 2-3 meters off the line unnecessarily lengthens the route inside if the tag requires it. At third, the runner can lead in front of U3, so U3 may need a greater foul-territory distance from the line to retain the view of the pitcher, runner, batter and plate. Both read the actual tag and adjust; neither position is a fixed calling position."
      },
      {
        "q": "Runners on base and U3 goes out. How are the tag-ups shared?",
        "options": [
          "U1 watches first and second, U2 watches third, PU watches the catch",
          "PU watches first and second; U1 stays at first; U2 moves toward home",
          "U1 watches first, U2 watches second, PU watches third",
          "U2 watches first, PU watches second, U1 watches third"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41; see also the presentation slides 9, 14",
        "why": "The remaining crew covers the tag-ups at first, second and third through U1, U2 and PU respectively. Rotating inside does not permit guessing a first-touch or base-contact relationship that was not actually seen."
      },
      {
        "q": "Runner on second. U1 goes out on a hard line drive caught in right field. U2 cannot get inside in time to see both the catch and the tag-up at second. What should U2 do?",
        "options": [
          "Judge the tag-up from where the runner is after the catch",
          "Use the sound of the catch as proof of the first touch",
          "Get U3's view of the tag-up before ruling on any appeal",
          "Keep the call, since assigned coverage rules out crew help"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41",
        "why": "The guide expressly allows U2 to seek U3's help in this hard-flat-catch case. Rotate promptly and use a shoulder glance when possible, but if the timing relationship was missed, ask for the actual observation rather than reconstructing it from assumptions."
      },
      {
        "q": "Four-umpire system: who judges a runner leaving a base too early on the pitch?",
        "options": [
          "The Plate Umpire, who has the best view of the delivery",
          "U1 at first and second, U3 at third, as with three umpires",
          "U2 at first and second, so U1 and U3 can watch fly balls",
          "Each Base Umpire at their own base"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs, page 41",
        "why": "Four-umpire leadoffs are assigned to the umpire at each base. Do not carry across the three-umpire first/second allocation or confuse a leadoff on the pitch with the separately assigned tag-up on a caught fly ball."
      },
      {
        "q": "U2 starts on the first-base side of 2BDA. An infield throw makes a force play at second. How should U2 move?",
        "options": [
          "Move left toward the leading edge, about 90 degrees to the throw",
          "Move right toward 2BDA, the same move as for a steal tag",
          "Move closer along the same line, keeping about the same angle",
          "Move right toward the first-to-second line extension to centre the base"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Live Ball Play from Infield; Ground Ball to Outfield, page 42; see also the presentation slides 12, 13",
        "why": "Being closer does not correct a poor angle. From the standard first-base-side start, the presentation shows a move left toward the leading edge for a force play, aiming for about 90 degrees to the throw and no more than 45 degrees off the leading edge. Do not make a routine rightward movement merely because the start is closer to second. A rightward adjustment toward 2BDA may suit an actual steal tag; it is not the default force-play movement. Read the throw, fielder, runner and base contact, and adjust again if a tag develops or the view becomes obstructed."
      },
      {
        "q": "Runner on second and U1 goes out to right. The Plate Umpire has home and is at POP; the throw and tag have not developed yet. What should PU do?",
        "options": [
          "Move early toward the third-base line extension, getting ready for a swipe tag",
          "Stay at POP and read the throw and runner, then adjust as the tag develops",
          "Pick the leading edge as the calling spot early, and hold it",
          "Follow the throw toward the third-base line extension"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements, page 44; see also the presentation slides 8, 16, 17",
        "why": "With U1 out, PU retains home while U2 covers first/second and U3 covers third. POP is an observation area, not a commitment to a predetermined tag angle. Track the runner for possible obstruction or interference and read the throw and fielder. Moving prematurely toward 3BLE can put the plate between the umpire and runner, obscure the tag or touch, and make a return to the leading edge difficult. Move left toward the leading edge or make another necessary adjustment as the actual play develops. A small rightward adjustment may reveal a swipe tag; it does not justify an early move all the way toward 3BLE."
      },
      {
        "q": "U3 goes out. Before U1 reaches home, PU comes back for the first play at the plate and calls the backfill. Who covers third after that?",
        "options": [
          "U1, crossing straight over from first; U2 stays at second",
          "U2, while U1 supports first and second",
          "PU, running to third after the home call",
          "U3, coming back in from the outfield"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements; Four-Umpire System Rotation Memory Map, pages 46, 47; see also the presentation slides 10, 14",
        "why": "When U3 is out, U2 is the remaining inside Base Umpire who can backfill third after PU takes home. U1 reads the changed coverage and avoids unnecessary movement into the play. Crew awareness and communication protect both the first and next play."
      },
      {
        "q": "Which statements correctly describe U2's starting choices and movement from the third-base-side alternate?",
        "statements": [
          "The preferred start is on the first-base side, between 2BDA and the third-base line extension, with depth set by the runners.",
          "The third-base-side alternate is for a runner on first, or first and third, and home must stay in view.",
          "To adjust from the alternate, move toward 2BDA first, not toward the first-base line extension, which can hide the tag.",
          "On a force play, move toward the leading-edge angle; if the elements are already clear, no move is needed."
        ],
        "options": [
          "Statements 1 and 2 only.",
          "Statements 2 and 3 only.",
          "Statements 1, 3 and 4 only.",
          "All four statements."
        ],
        "ref": "Appendix 5c (Four-Umpire System), Pre-Game Plate Meeting and Between Innings Positions; Starting Positions – Base Umpires; Pickoff Plays; Live Ball Play from Infield; Ground Ball to Outfield, pages 40, 42; see also the presentation slides 5, 6, 12, 13",
        "why": "All four are correct. The standard first-base-side position remains preferred; the alternate is conditional. From the alternate, do not move farther toward 1BLE. That can put the base between the umpire and the runner/tag, increasing parallax and obscuring contact with the base. When an adjustment is required, move toward 2BDA first and continue toward the required leading-edge view as the play dictates. On a force play this may require crossing 2BDA to gain about 90 degrees to the throw and no more than 45 degrees off the leading edge. An existing clear view does not require movement for its own sake."
      },
      {
        "q": "A runner is going from second to third and the fielder sets up for a tag. What does U3 do?",
        "options": [
          "Go to the third-base line extension early, and get ready for a swipe tag",
          "Go straight to the leading edge, and hold that same angle through the tag",
          "Read the runner and fielder, then adjust to the angle the tag needs",
          "Judge from the starting depth, using the moment the ball enters the glove"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Free runner from 2B to 3B; Tag-ups; Leadoffs; Live Ball Play from Infield; Ground Ball to Outfield, pages 41, 42; see also the presentation slides 15, 17",
        "why": "The guide permits foul territory when it provides an unobstructed look into the tag. It is an observation choice, not a fixed destination. Retain access to the leading edge and adjust to the actual point of contact and base touch."
      },
      {
        "q": "U2 has gone out with runners on. U1 leaves first to rotate home and PU prepares for third. What does U3 now cover?",
        "options": [
          "Second and first, ready to backfill third if PU stays home",
          "Second, since U1 keeps first even if they rotate home",
          "Third, since first and second pass to the Plate Umpire",
          "Home, alongside U1, until U2 returns from the outfield"
        ],
        "ref": "Appendix 5c (Four-Umpire System), Outfield Fly-Ball Coverage Movements; Four-Umpire System Rotation Memory Map, pages 46, 47; see also the presentation slides 9, 10, 14",
        "why": "U3 rotates inside when U2 goes out and picks up the runner released by U1 at first as well as second-base coverage. Watch PU and U1: a quick home play taken by PU changes the required third-base coverage and triggers backfill."
      },
      {
        "q": "Six-umpire crew. A deep fly ball is followed by a possible play at a base. How does the crew cover it?",
        "options": [
          "A Base Umpire goes out and the infield crew uses the four-umpire rotation",
          "ULF/URF take the ball; three infield umpires rotate as with three",
          "ULF/URF take the ball; infield umpires keep their bases, adjusting angles",
          "ULF/URF take the ball; infield umpires hold their exact starting spots"
        ],
        "ref": "Appendix 5d (Five and Six-Umpire Systems), Six-Umpire System; Five and Six Umpire – Fly-ball Coverage Area ULF & URF, pages 49, 50; see also the presentation slides 19, 21, 22",
        "why": "The six-umpire system has PU plus three Base Umpires and two outfield umpires. The outfield pair handles the stated outfield judgments, and there are no base rotations. Each infield umpire still reads and adjusts for angle, separation and the tag at their assigned responsibility.",
        "group": "5d"
      },
      {
        "q": "In the six-umpire system, which statements correctly describe the outfield/infield division and ULF/URF technique?",
        "statements": [
          "No Base Umpire goes out and there are no rotations between bases; infield umpires still adjust their angles.",
          "ULF/URF start in front of the outfielders, about midway, up to about 1 m inside fair territory near the line.",
          "If an outfielder runs toward the foul pole, the nearest Base Umpire takes over and starts the four-umpire rotation.",
          "Outfield umpires set their angle and clearly claim the call, using the line for fair/foul and pole calls."
        ],
        "options": [
          "Statements 1 and 3 only.",
          "Statements 1, 2 and 4 only.",
          "Statements 2, 3 and 4 only.",
          "All four statements."
        ],
        "ref": "Appendix 5d (Five and Six-Umpire Systems), Six-Umpire System; Five and Six Umpire – Fly-ball Coverage Area ULF & URF, pages 49, 50; see also the presentation slides 20, 21",
        "why": "Statements 1, 2 and 4 are correct. Dedicated outfield umpires keep Base Umpires on their assigned infield duties. The outfield start protects the batter view and trap angle; claim the call clearly and use the line and suitable depth for line/pole judgments. A going-out trigger for the Base Umpires is not part of this six-umpire allocation.",
        "group": "5d"
      }
    ],
    "draw": 10,
    "drawGroups": {
      "5d": 1
    }
  }
};
