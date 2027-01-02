# Art direction

Why: until 1 January 2027 every variety video had the same look (heavy white and yellow outlined Montserrat, smooth flat shapes, often a dark background). Each video must now be recognisable by its idea, not by one repeated template.

`engine/styles.js` gives six looks, three palettes each (0, 1, 2). `formats/style_demo` shows them all.

| Style | Look | Best for | Movement |
|---|---|---|---|
| `paper` | cut paper, torn edges, shadows | tiny stories, science, seasons | 12 steps a second, pieces slide, land, tilt |
| `riso` | 2 or 3 inks, dots, shifted print, grain | facts, comparisons, posters that move | hard cuts, one shape at a time |
| `pixel` | 180x320 pixels, few colours | races, rhythm, games, countdowns | jumps of one pixel, blinking |
| `doodle` | notebook or blackboard, wobbly pen | riddles, illusions, maths, "what would you do" | lines that redraw themselves |
| `clay` | soft shiny modelling clay | characters, satisfying simulations | squash and stretch, slow landings |
| `mag` | huge type, one accent, a lot of empty space | numbers, one strong question, true or false | words that slam, grow and slide |
| classic | the old look in lib.js, no STYLE | when glow or light is the subject (space, fireworks) | free |

## Rules
1. Never the same style in 2 posts out of 3, never the same style and palette twice in 12 posts. Classic at most 1 post in 6, and never with the white and yellow title on a dark background. Keep the log below.
2. Choose the style that serves the idea, then change at least two other things from the last post: framing (top view, side view, close-up, split screen, one big object), rhythm, place of the question, voice, sound palette.
3. One style per video, from the first frame to the last, captions included. Do not mix fonts.
4. Keep the strong points: a choice or question readable in the first half second, something already moving, about 16 s, a short voice.
5. Contrast first: text on its box, `D.on(colour)` for anything drawn on a shape. Look at check.jpg at small size: if a word is not readable, change it.
6. Draw more than circles with faces: objects, places, hands, tools, animals made from `SH` shapes or your own lists of points. Give the scene a setting.
7. Once 6 styled posts are out, compare share of length watched by style, with similar views, and keep the best four. Every month, add one new look to styles.js (ideas: linocut, blueprint, stitched fabric, stained glass, thermal print, chalk pastel) and retire the weakest.
8. These are materials and print techniques, not anyone's own style: never imitate a named artist, studio, film, game or brand.

## Use
```
const D=STYLE('paper',1);
function draw(t){const u=D.time(t);D.bg(u);
 D.text('Who wins',525,255,120,'title');D.text('the race?',525,400,120,'hi');
 D.fill(SH.circle(x,y,80),D.c[0],{seed:1}); D.fill(SH.rect(x,y,w,h,20),D.c[1],{seed:2}); D.fill(SH.star(x,y,60),D.c[2],{seed:3});
 D.dot(x,y,9,D.on(D.c[0])); D.stroke([[x1,y1],[x2,y2]],10);
 D.choices(['ROPE','HAT','LET GO'],1330,-1); D.caps(t); D.post(u);}
```
`u` is the stepped time for the drawing; use `t` for captions and the clock. `D.post(u)` is always last. A simulation is computed as before, then drawn with `D.fill`. Keep the seed of a shape constant, or its edge flickers. In `pixel`, text under 60 px is not readable. `D.caps` replaces `caps`. Counters, glow and confetti of lib.js belong to the classic look: draw their equivalent with `D`.

## Sources of the choice (read 1 January 2027)
Visible handcraft, textures and collage: svgator.com, kittl.com (collage share of searches up 108% in a year), graphicdesignjunction.com, inspireca.design. Risograph, grain and craft paper: artificialstudio.ai, quoting Canva ("craft paper" up 196%, "pixel art" up 20%). Clay type, riso, pixels, moving type: paletoo.com. Cut paper animation on TikTok: TikTok discover pages "paper trend edit", "paper cutout stop motion" (one video at 108,400 likes). These are design articles and search figures, not proof of more views: our own results decide.

## Log (newest first)
2 January 2027 (morning), post 11 `only_yellow`: `pixel`, palette 1 (purple night arcade, lilac wood table, teal and coral objects, yellow kept for the targets). Framing: fixed close view of one belt on the left, a sign and a slapping hand on the right. Question on top in two lines of pixel letters, captions on the table. Rhythm: chiptune that speeds up twice, claps on yellow, stop and drum roll before the trap. Voice 6.
1 January 2027 (evening), post 10 `falls_up`: `paper`, palette 0 (sand and teal sky, green hills, red hero, yellow friend, purple night town). Framing: village seen from the front, then a long climb of the camera, an upside-down town hanging from the top, then both towns in one picture. Question on a paper strip at the top, three answers at the bottom, captions between them. Rhythm: waltz on plucks, no drums, one fast rise. Voice 3.
1 January 2027, post 9 `candy_cat`: `clay`, palette 1 (mint wall, yellow cloth, purple ramps, red and blue candies, cream cat). Framing: fixed front view of a table, then close on the jar, then on the cat. Question on top in two colours, captions in the same place. Rhythm: marimba and pizzicato, slow motion on the last candy. Voice 6.
Before this guide: 9 posts in the classic look.
