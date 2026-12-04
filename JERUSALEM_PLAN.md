# World 8, stop 2: Jerusalem (2 Samuel 5:6-25; 6; Joshua 15:63). Plan, 11-25

The second stop on Hebron's stage (`#9-14`, saved as `hebron`), in `game/jerusalem.js`, loaded after hebron.js. It adds
its rooms to `HEB` the way zk7.js adds Ziklag's to Hachilah's. On the land map it comes after Hebron (room `jvalley`).
Its own crawl: `CRAWLS.jerusalem` in region.js (why the city wasn't Israel's: Joshua 15:63).

## Glen's answers (11-25)
- The Leap of Faith (the old test stage 9-2, leap.js) goes here, **before he enters the water shaft**.
- The stones **don't show** as he walks out. Only Glen's sand-toss film (leap_end.mp4) shows the bridge, and then it
  stays drawn.
- No new art for now: build with what we have. (Remind Glen about Hebron's missing art later.)

## Built (first pass, 11-25)
| Room | What happens | Bible |
|---|---|---|
| Below Jerusalem (`jvalley`) | Glen's fortress wall up close, its gate shut at the right (fortress_wall.png, its dirt road the floor; tileable_wall.png kept for later). Cut scene: the Jebusites laugh from the wall-walk; then on (right) | 2 Sam 5:6 |
| Under the Stronghold (`jcourse`) | (11-27) Glen's one painting of the stronghold from below (`course.jpg`, not repeated): David walks up to the watercourse's mouth in the rock and sees it; "let him go up to the watercourse..." (moved here from the taunt) | 5:8 |
| The Gorge (`gorge`) | Glen's leap film at the edge. A bridge no one can see: walking finds each stone, running or jumping falls through (no heart lost, back to where he stood). Across: the sand-toss film shows the bridge | Psalm 18:36 |
| The Watercourse (`shaft`) | (11-27, Donkey Kong) three sheer climbs up the pillars (the wall climb; each too tall to double jump), short ledge runs between; Jebusites at the top throw rocks that roll down the ledges and drop off their ends (a stone breaks one); drive the two off with the sling to get out. The water rises behind; caught: back down (halfway, once he's passed it), no heart lost. `JR.CLIMB` | 5:8 |
| The battle for Zion (`zion`) | (11-27) "Whoever strikes the Jebusites first..."; Jebusite spearmen in the street (the wall's guards: sling or sword, they run), archers over the rooftops (the shield, G, turns arrows; hit them as they rise), slingers on the citadel wall. One shoots at a time (the nearest). All driven off: Joab, "The stronghold is ours!" `JR.ZION` | 1 Chr 11:6 |
| The Stronghold of Zion (`zion`) | Cut scene: "David took the stronghold of Zion"; "David grew greater and greater"; a Journal page (Psalm 122:1-2) | 5:7, 9-10 |
| The ark comes home (`jrArk`, 11-25) | 6:12, then Glen's two films (`assets/video/ark_enter.mp4`, `ark_dance.mp4`) with words over them, his Psalm 57 song under them (the first time it plays in Part Two), carried on into the last Journal page ("The Ark Comes Home", Psalm 24:7) and the card | 6:12-15 |

Tuning: `JR` at the top of jerusalem.js (the water's speed `WATER.RATE`, the gorge's width `GORGE`, the Jebusites'
height on the wall `WALL_Y`). Test: `tools/tests/jerusalem.js`.

## Still to come
- ~~The valley of Rephaim, the final boss~~ built 12-04 (below).
- The ark ending is in (Glen's films). The Rephaim boss goes between Zion and `jrArk()`.
- Art: Glen's rooms are in (11-26, `tools/key_jerusalem.py` -> `assets/rooms/w8/jerusalem/`): the wall drawn once with
  the Jebusites on its top edge (`JR.WALL`), the gorge's two cliffs at its edges (`JR.CLIFF`) with his rocky edge as
  its floor, the watercourse's cave, pillars and roots (`jrShaftBack`, `JR.SHAFT`), Zion's city. The valley of
  Rephaim's far/mid (the mulberry trees)/near are keyed, ready for the boss. Still to come: Jebusite people (the archers and slingers are Glen's Philistine clips, the spearmen and the rock throwers Gath's guards, Joab a soldier), houses for the rooftop archers (the town kit's), the ark.

## Glen's playtest (11-27)
- "Too fast and too easy." The watercourse has too many ledges: he stayed in the middle and double jumped the whole
  way. He never used his sling. "Isn't there a battle or something when we get to Zion?"
- Built 11-27 (Glen: "Yes do the watercourse and Zion. I like the falling rocks idea. Reminds me of donkey Kong"): a thinner watercourse that needs wall climb and the rope, Jebusites dropping stones from
  above (sling them), the water faster; a battle for the stronghold (Joab goes up first, 1 Chronicles 11:6): archers
  on the roofs (shield), spearmen (sword), slingers (sling); then the Rephaim boss.
- Later, after the art: look back over the skills he's earned and make each one needed (the shield against arrows,
  the bow much more). Maybe hunting for food in the wilderness with the bow. "Just think about that."

## 11-27: its own world, and the gate

- Jerusalem is World 9 now: its own stage ("#9-15"), its own save, its own stop on the land map after Hebron. Hebron
  starts in Hebron (Ziklag's lament and the road up are told in Hebron's crawl).
- Zion is the street fight (spearmen, archers over the roofs). Then "The Gate of the Stronghold": Glen's fortress wall
  up close, slingers on its wall-walk, spearmen on the ground; when they've all run, Up at the gate plays the end
  (5:7-10, the ark). The far citadel wall at Zion's end is gone.
- To come: the ending (Glen: a King David picture with the words scrolling over it, like the end of Conan), better
  houses for Zion's street (Glen: the kit's look "fake and tacky" here).

## 11-30: Glen's Jebusites

- His clips, saved in `david-sling-2-art/w8/jerusalem/jebusites/` (the clips, and `sprites/` with the cut sheets he edits).
- On the wall at the Gate of the Stronghold (`CITADEL.WALL`, at his crenels): slinger (`jeb_wall_sling`), archer
  (`jeb_wall_bow`, his 5-frame strip), spear thrower (`jeb_wall_spear`). Behind the battlements: the fortress picture's top
  rows (down to `MERLON`) are drawn again over them; they rise, throw, and drop out of sight.
- On the ground (the street, and in front of the gate): his spearman at attention (`jeb_spear_idle`), who throws his spear
  when you come near (`jeb_spear_hurl`, 8 frames). These replace the Gath-guard stand-ins.
- Glen: "instead of having them run away lets just have them fade out when hit": the last hit fades him where he stands.
- `tools/pack_strip.py` re-packs a strip Glen edited by hand (any widths) into a game sheet.
- Still to come: his mockers (`jeb_mock_a`, `jeb_mock_b`) for the taunt at the valley wall.

## 12-04: the valley of Rephaim, the last battle (game/rephaim.js)

Glen: "you can build the final boss if we have the backgrounds." After the stronghold (`jrZion`), before the ark (`jrArk`).
Not play-tested by Glen yet.

1. **The Valley of Rephaim** (`rephaim`): ask the LORD (Up by Abiathar): "Go up" (5:19). Six Philistines driven off (5:20).
2. They come up again (5:22). Ask again: "You shall not go up. Circle around behind them" (5:23). Straight at their line of
   shields sends him back; the way is left.
3. **The Mulberry Trees** (`grove`): wait (18 s) for the marching in the treetops (5:24). Two winds first; too soon and he's
   sent back to the trees (no heart lost). At the marching: go; one hit each and they run.
4. **Their captain** (Gath's royal guard): his shield stops everything; open after a lunge (jump it, or the shield) and
   whenever the marching passes over; three hits an opening. Two more men at half. Then 5:25, a Journal page (Psalm 27:14), the ark.

Tuning: `RPH` at the top. Tests: `tools/tests/rephaim.js`, `rephaim2.js`. To play it: "Play the Last Battle, Rephaim (test).bat".
The marching sound is made in code (`rphFoot`). Art: `tools/clean_rephaim.py` (run after key_jerusalem.py).
Draft words, for Glen: the Journal entry, and the short hints on screen.
