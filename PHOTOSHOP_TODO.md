# Photoshop to-do (Glen, from the 12-01 playtest)

Glen's list to paint next time. When one's done, drop the file in and tell Claude; each is already wired up or is one line.

1. **Goliath's sword strike: fill in the top of the sword.** The tip/top is cut off in the strike clip.
   - Most likely `assets/sprites/david_sword_overhead_gsword.png` (the X swing with Goliath's sword), or
     `david_gsword_smash.png` (the "test your might" smash). Check which one when you see it again.
   - Keep the sheet's frame size the same.

2. **Pit edges (the sediment either side of a hole), two worlds.**
   - **Keilah** (wired, commit 0e6c4d1): save as `assets/rooms/w4/kit/k4_pit_left.png` (242 x 177) and
     `k4_pit_right.png` (243 x 177). The game uses them as soon as they're there; till then the old sandy ones.
   - **Gibeah's cellars / Deep Cellar** (gray stone floor): the same two shapes. Send them and Claude wires them the same way.
   - The current pictures to start from: `assets/rooms/gibeah/kit_cave/p_left.png`, `p_right.png`.

3. **What the Philistines drop when you hit them.** The brown oval and line is a stand-in Claude drew: his **shield and
   spear lying on the ground** after he throws them down and runs. A picture of a round shield and a spear lying flat
   (about 120 x 40 px, transparent) would replace it: name it `phil_dropped_gear.png`, and Claude swaps it in
   (region.js drawPhil).
