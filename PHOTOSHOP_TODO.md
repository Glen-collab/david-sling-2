# Photoshop to-do (Glen, from the 12-01 playtest)

Glen's list to paint next time. **The files to paint are all in one folder: `Desktop/david-sling-2-art/TO_PAINT/`** (with a README): edit them there, same names and sizes, and Claude copies them into the game. When one's done, drop the file in and tell Claude; each is already wired up or is one line.

1. ~~**Goliath's sword strike: fill in the top of the sword.**~~ DONE 12-01 (david_gsword_hold, in the game). The tip/top is cut off in the strike clip.
   - (12-01, settled) It's **`david_gsword_hold.png`** (the strain while you mash, 9 frames of 571 x 359): frames 5-8, the tip cut off at the top. In TO_PAINT. The smash itself is fine. Glen first edited `sprites/david_sword/david_gsword_smash_sheet.png`, the old 11-10 clip the game no longer uses.
   - Was: most likely `assets/sprites/david_sword_overhead_gsword.png` (the X swing with Goliath's sword), or
     `david_gsword_smash.png` (the "test your might" smash). Check which one when you see it again.
   - Keep the sheet's frame size the same.

2. DONE 12-01: Glen's full pit (`TO_PAINT/pits/full_pit and options for depth.png`: two walls, a narrow and a wide back) in all six rooms, shaded per room by `tools/make_pit_full.py` (commit 1ccb6cd); his end cap `right_pit.png` before it (`tools/make_pit_caps.py`, 5f115ea) is still there to switch back to.
   Was: **Pit edges (the ground either side of a hole), one pair per room** (12-01: each room's ground differs). All in
   `david-sling-2-art/TO_PAINT/pits/`, each with a screenshot of the room and its floor picture (or the road's topsoil and
   sediment tiles) to match: Keilah `k4_hereth_`, `k4_road_`, `k4_escape_`; Gibeah `g_cellars_`, `g_deep_`, `g_cisterns_`.
   `<room>_pit_left.png` 242 x 177, `_pit_right.png` 243 x 177. Wired (REGION.pit by room): Keilah's go in
   `assets/rooms/w4/kit/`, Gibeah's in `assets/rooms/gibeah/kit_cave/`; a room without its own keeps p_left / p_right.

3. **What the Philistines drop when you hit them.** The brown oval and line is a stand-in Claude drew: his **shield and
   spear lying on the ground** after he throws them down and runs. A picture of a round shield and a spear lying flat
   (about 120 x 40 px, transparent) would replace it: name it `phil_dropped_gear.png`, and Claude swaps it in
   (region.js drawPhil).

4. **DONE 12-04**: Glen's side-angle video (`TO_PAINT/gate/k4_gate_door_DOWN_side_angle_VIDEO.mp4`) is the escape gate now: cut by
   `tools/cut_drop_gate.py` (its first and last frames) into far side, door and near side; `K4_DROP` in keilah.js.
   The rest of this item is the old plan, kept for the record.
   (12-02) Glen's door-going-up video is in `TO_PAINT/gate/` (green screen, with its first/last frames): he's angling it to a side profile, then saves the sprite or the door on its own for Claude to bring down.
   **Keilah's escape gate: one that comes DOWN** (so the dive and roll under it makes sense on the run out). Now it's
   his gate in four stages swinging shut (`tools/cut_stages.py`, `K4_GATE` in keilah.js, night picture 404 x 359,
   drawn 520 px tall). For a dropping gate, two night pictures:
   - `k4_gate_arch_night.png`: the stone gateway with the opening **empty** (transparent where the gate goes);
   - `k4_gate_drop_night.png`: the gate itself (wooden beams with iron, or bars), the size of that opening.
   Claude slides the gate down the opening as it shuts (the gap under it shrinking: Down to roll under at the end),
   with a thud when it lands. Same width/height as the current night gate is easiest.
