# Plan (live state)

Current: series A = The Last Stage (next: part 5, the season finale). Series B = Night Shift at Block Burger (next: part 3). Next post: series A, part 5.

Twists used: winner replaces the sign holder; hidden message on the back; one winner too many; the villain is a lonely kid; the viewer is player four; the customer is the restaurant's own roof statue; the last stage is stage one, going back for the player who never jumped; the monster in the freezer is a tiny pickle, the giant's best friend (that is why he orders no pickles).

Lessons: none yet (5 posts; too few views to conclude). Watch time of The Last Stage 1 to 3 is 5 to 10 s out of 35, under a third: strong image in the first second, shots of 1 to 2 s.

Results read on 28 December 2026, 18:24 UTC (views / average watched): Last Stage 1: 361 / 6.8 s. Last Stage 2: 168 / 8.7 s. Last Stage 3: 168 / 6.6 s. Night Shift 1: 138 / 5.7 s after 37 minutes. Last Stage 4 was published just after.
Results read on 29 December 2026, about 00:10 UTC (views / average watched / full watched): Last Stage 1: 654 / 7.3 s / 11.2%. 2: 180 / 9.7 s / 11.3%. 3: 174 / 6.7 s / 5.8%. 4: 217 / 5.7 s / 7.1%. Night Shift 1: 214 / 6.1 s / 9.1%. No viewer comment with an idea yet.
First reading: opening on a fall (Last Stage 4) did not raise the watch time. Too few views to conclude.
To test: Night Shift 2 is shorter (31.6 s), opens on the knocking freezer with no set-up, shots of about 1.3 s; compare its average watched with Night Shift 1.
Done: Last Stage 4 opens on a fall, with no set-up shot; compare its average watched with parts 1 to 3.

## Planning rules
- A series is a season of 4 to 6 episodes with a real ending. Each episode must also make sense alone: its first line gives the situation.
- Alternate two series, A and B, from one post to the next, so that the account never depends on one story. When one ends, the next in the bank takes its place. Pick a different genre from the one still running.
- After 3 episodes, compare a series' views at a similar age with the account's median. Well below: end it properly in the next episode. Well above: one more season is allowed, with a new place and a new problem. Few views in total means no conclusion yet.
- Watch time matters more than views: if the average watched is under a third of the length, make the first 3 seconds stronger and the shots shorter.
- Never reuse a twist within 20 episodes. Keep a list in plan.md.
- When fewer than 3 unused series are left in the bank, write 5 new ones in plan.md, using what worked.
- Every tenth episode, write 3 short lessons in plan.md and apply them.
- Kid-friendly, no brand, no real person, no existing game's characters.

## Bank
1. **The Last Stage** (mystery obby, running). Counter: stage or players.
2. **Night Shift at Block Burger** (funny-creepy, running). A new worker gets a list of odd rules; each episode one rule is broken. Counter: the clock, 12 AM to 6 AM.
3. **Floor Minus One** (adventure). A lift with a button that should not exist; each floor is a new world. Counter: floor number.
4. **One Block Island** (survival). A player starts on a single block in an empty sea and must grow it. Counter: blocks.
5. **Admin for a Day** (comedy). A beginner gets admin powers by mistake, and each command goes wrong. Counter: players online.
6. **The Trade** (challenge). From one wooden stick to a castle, one swap at a time; each trader hides something. Counter: value.
7. **Server 0** (mystery). An abandoned server where one player has been online for nine years. Counter: players online.
8. **Pick a Door** (interactive). Three doors, the viewer has to choose before the timer ends; the next episode shows the consequence. Counter: seconds.
9. **Ghost Run** (sport). A racer keeps losing to a ghost with their own name. Counter: lap time.
10. **The Smallest Player** (heart-warming). A tiny character in a world built for giants. Counter: height.

## The Last Stage so far (4 episodes published on 28 December 2026)
1. Max (orange) reaches stage 100. A dark hooded player holds a sign, DO NOT TAKE THE TROPHY. Max takes it, the stranger vanishes, Max is stuck holding the sign.
2. 300 days later Leo (blue, red hair) reads the back of the sign, TAKE IT TOGETHER. They touch the trophy together, Max is free, but the counter says 3 winners.
3. The third is Sam (purple, blond), a kid who built the obby alone and wanted a friend. The three become friends. Door 101 opens and needs four players: number four is "you".
4. Door 101 has no floor: the three fall past 90 and 50 and land on stage 1. A tiny player (green jacket, brown hair, name tag YOU) has been too scared to make the first jump for six years. Max turns around, they catch him, the tower lights up, counter 4/4. The last stage was going back for someone. Then the top of the tower is gone, pulled block by block into a purple hole in the sky.
Open question: who or what took the top of the tower?
To do: part 5, the real ending. Idea: the tower is rebuilding itself, its stages fold down into a bridge so that nobody has to climb alone, and all the players who ran past come back.
Source files to reuse: `series/last-stage/` (part 4: scenes.js, audio.py, script.json, and prep.py with the 101 caption fix). Voice 6. Little player = `pip`, scale .62; sets `shaft`, `room`, `base`.

## Night Shift at Block Burger so far
Cast and look: Mia (red cap and apron, teal shirt, headset, black ponytail), Bob the giant burger-headed roof statue (red jacket, white gloves; huge but polite). Voice 1. Counter: the clock. Sets: kitchen with the drive through window, freezer door, night street with the neon sign. Source files to reuse: `series/night-shift/` (scenes.js, audio.py, script.json).
1. (published 28 December 2026) Rule 1: never answer the drive through after midnight. Mia laughs and answers. The camera shows nobody; the voice says look up; the roof statue is gone and is at the window. He only wants a burger with no pickles, and wishes her good luck with rule 2. Ends at 1:00 AM: rule 2, never open the freezer, and the freezer is knocking.
2. (published 29 December 2026) Rule 2: never open the freezer. Something alive knocks, Mia opens: a very small, very cold pickle with a red scarf, who is afraid to be eaten. The lights go out, the giant's hand takes him through the window, and hugs him: they are best friends, that is why he always orders with no pickles. Ends at 2:00 AM: rule 3, if you see yourself at the door, do not let her in; a second Mia smiles and waves behind the glass.
Open question: who is the other Mia?
To do, 2 to 4 episodes: rule 3 (idea: the other Mia comes from 6 AM and is the one who wrote the rules), why the rules exist, then a real ending at 6 AM.
New in the source files (part 2, they replace part 1, which is in the git history): `pik` the pickle, `mia2` the double, sets `ice` (inside the freezer) and `dr` (front door), `hearts`, papers `pm[2]` rule 3 and `pm[3]` order.
