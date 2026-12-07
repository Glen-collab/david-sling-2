# David's card: every bullet, world by world (12-07)

Each place has its own card list (`game/region.js`, `CARD_BY_KEY`; Gibeah's is `CARD`). A bullet is one of two kinds:
- **Story:** you get it by playing the story through. Nobody can miss these.
- **Find:** a hidden Truth, a lost lamb or a climb. These are the Castlevania ones: you have to look for them, and some need a skill from later (come back).

Checked by `python tools/card_check.py` (every story bullet is one the game sets) and `tools/tests/card_all.js` on each stage (every find is placed). The words are drafts for Glen.
**87 bullets in all: 39 finds, 48 story.**


## Gibeah

- **Trust**
  - Jonathan's covenant. *Story.* `g_jonathan`
  - A Truth behind the cracked wall. *Find:* in The Harp Room; it shows once you break the cracked wall in the Harp Room (Goliath's sword's strike, or the spears' cracks). `g_truth_spears`
- **Wisdom**
  - A Truth up on the rooftops. *Find:* in The Town. `g_truth_song`
  - A Truth down in the cisterns. *Find:* in The Cisterns. `g_truth_covenant`
  - Striking where the spears had cracked the wall. *Story.* `g_harp_wall`
- **Self-control**
  - In the harp room, he never threw the spear back. *Story.* `g_harp_done`
- **A steadfast heart**
  - The long climb to the top of the watchtower. *Find:* in The Watchtower. `g_tower_key`
  - Gibeah, all the way through. *Story.* `g_exit_open`

## Ramah

- **Trust**
  - Down the rope from Michal's window. *Story.* `r2_window`
  - A Truth at Naioth. *Find:* in Naioth. `r2_truth_naioth`
- **Wisdom**
  - A Truth in Michal's house. *Find:* in Michal's House. `r2_truth_house`
  - A Truth on the rooftops. *Find:* in Gibeah by Night. `r2_truth_roof`
  - A Truth down the well at Secu. *Find:* in Down the Well. `r2_truth_shaft`
- **Self-control**
  - Going when Jonathan's arrows said go. *Story.* `r2_arrows`
- **A steadfast heart**
  - All the way to Samuel at Ramah. *Story.* `r2_samuel`
  - The Window, all the way through. *Story.* `g_exit_open`

## Nob and Gath

- **Trust**
  - The holy bread at Nob. *Story.* `r3_bread`
  - A Truth among the tribes' stones. *Find:* in The Hall of the Tribes; it shows once you light the tribes' stones. `r3_truth_tribes`
- **Wisdom**
  - Getting out of Gath alive. *Story.* `r3_mad`
  - A Truth in the streets of Gath. *Find:* in The Streets of Gath. `r3_truth_streets`
  - A Truth in the king's court. *Story.* `r3_truth_court`
- **Self-control**
  - A Truth behind the cracked wall. *Find:* in Beneath Nob. `r3_truth_crack`
  - A Truth in Goliath's old yard. *Find:* in Goliath's House. `r3_truth_goliath`
- **A steadfast heart**
  - Goliath's sword, wrapped behind the ephod. *Story.* `r3_sword`
  - A Truth up the tree. *Find:* in The Road Down to Gath. `r3_truth_tree`
  - Nob and Gath, all the way through. *Story.* `g_exit_open`

## The Cave of Adullam

- **Trust**
  - The lamp: a light for his path. *Story.* `r4_lamp`
  - A Truth in the flooded cave. *Find:* in The Flooded Tunnel. `r4_truth_flooded`
- **Wisdom**
  - A Truth in a hidden nook. *Find:* in The Bats' Nook. `r4_truth_nook`
  - The stone of remembrance. *Find:* in The Fallen Stones. `r4_stone_fallen`
- **Self-control:** nothing in this place.
- **A steadfast heart**
  - The climb up the well, to the cave at its top. *Find:* in The Cleft to the Skies. `r4_truth_wellhigh`
  - The Long Climb, to the cave at its top. *Find:* in The Singer's Hollow. `r4_truth_climbhigh`
  - The climb up the Roost, to the cave at its top. *Find:* in The High Cell. `r4_truth_roosthigh`
  - The cave of Adullam, all the way through. *Story.* `g_exit_open`

## Keilah

- **Trust**
  - Asking the LORD before saving Keilah. *Story.* `k4_ask1`
  - Asking again when his men were afraid. *Story.* `k4_asked`
- **Wisdom**
  - A Truth on the threshing floors. *Find:* in The Threshing Floors. `k4_truth_floors`
  - Asking with the ephod: will Saul come?. *Story.* `k4_ephod`
- **Self-control**
  - Leaving Keilah rather than fight Saul there. *Story.* `k4_escaped`
- **A steadfast heart**
  - The threshing floors saved. *Story.* `k4_floors`
  - Keilah, all the way through. *Story.* `g_exit_open`

## Ziph

- **Trust**
  - Jonathan in the wood: strengthened in God. *Story.* `z5_jonathan`
  - Saved when Saul turned back. *Story.* `z5_rescued`
- **Wisdom**
  - A Truth in the wood of Horesh. *Find:* in The Woods of Horesh. `z5_truth_horesh`
  - A Truth in the wilderness of Maon. *Find:* in The Wilderness of Maon. `z5_truth_maon`
  - A Truth in the wadi. *Find:* in The Dry Wadi. `z5_truth_wadi`
- **Self-control**
  - A Truth in the thicket. *Find:* in The Thicket. `z5_truth_thicket`
- **A steadfast heart**
  - Calling down the lost lamb with the harp. *Find:* in The Hills of Ziph; it shows once you uncover it (sxziph_lamb_hills116); under loose stones, past a cut, or a lost lamb (secrets.js). `sxziph_truth_hills118`
  - Ziph, all the way through. *Story.* `g_exit_open`

## En-Gedi

- **Trust**
  - Calling after Saul: the LORD judge between us. *Story.* `g5_called`
  - The lost lamb in the thicket. *Find:* in The Sheep Pens by the Way; it shows once you uncover it (sxengedi_lamb_pens8); under loose stones, past a cut, or a lost lamb (secrets.js). `sxengedi_truth_pens13`
- **Wisdom**
  - A Truth by the falls. *Find:* in The Cave Behind the Falls. `g5_truth_falls`
- **Self-control**
  - Only the corner of Saul's robe. *Story.* `g5_cut`
  - A Truth under the loose stones in the camp. *Find:* in The Camp in the Cave; it shows once you uncover it (sxengedi_loose_camp44); under loose stones, past a cut, or a lost lamb (secrets.js). `sxengedi_truth_camp45`
- **A steadfast heart**
  - En-Gedi, all the way through. *Story.* `g_exit_open`

## Carmel

- **Trust**
  - Leaving it to the LORD: Nabal's end. *Story.* `c6_end`
- **Wisdom**
  - A Truth in the camp. *Find:* in David's Camp in Paran. `sxcarmel_truth_camp10`
- **Self-control**
  - Listening to Abigail, and turning back. *Story.* `c6_meeting`
  - A Truth past the thorns in the valley. *Find:* in The Valley; it shows once you uncover it (sxcarmel_cut_valley44); under loose stones, past a cut, or a lost lamb (secrets.js). `sxcarmel_truth_valley53`
- **A steadfast heart**
  - A wall to Nabal's shepherds, night and day. *Story.* `c6_night`
  - Carmel, all the way through. *Story.* `g_exit_open`

## Hachilah

- **Trust**
  - Strengthened in the LORD, when they spoke of stoning him. *Story.* `z7_stones`
  - A Truth under the loose stones of Ziklag. *Find:* in Ziklag; it shows once you uncover it (sxw7_loose_ziklag66); under loose stones, past a cut, or a lost lamb (secrets.js). `sxw7_truth_ziklag67`
- **Wisdom**
  - Asking the LORD: pursue?. *Story.* `z7_pursue`
  - Kindness to the Egyptian in the field. *Story.* `z7_egypt`
- **Self-control**
  - Only the spear and the jar, not the king. *Story.* `h7_taken`
  - A Truth by the fire. *Find:* in Saul's Fire. `sxw7_truth_fire20`
- **A steadfast heart**
  - The lost lamb by the brook Besor. *Find:* in The Brook Besor; it shows once you uncover it (sxw7_lamb_besor60); under loose stones, past a cut, or a lost lamb (secrets.js). `sxw7_truth_besor56`
  - A Truth in the camp: share alike. *Find:* in The Raiders' Camp. `sxw7_truth_camp113`
  - All of it brought back. *Story.* `z7_won`

## Hebron

- **Trust**
  - Asking the LORD: shall I go up?. *Story.* `hb_ask`
  - A Truth under the loose stones of Hebron. *Find:* in Hebron; it shows once you uncover it (sxhebron_loose_hebron80); under loose stones, past a cut, or a lost lamb (secrets.js). `sxhebron_truth_hebron81`
- **Wisdom**
  - A Truth at the feast. *Find:* in Hebron: the Tribes Come. `sxhebron_truth_feast100`
- **Self-control**
  - Mourning Saul and Jonathan. *Story.* `hb_lament`
  - Weeping at Abner's grave. *Story.* `hb_grave`
- **A steadfast heart**
  - Anointed king over Judah. *Story.* `hb_judah`
  - Hebron, all the way through. *Story.* `g_exit_open`

## Jerusalem

- **Trust**
  - Stepping out onto a bridge he couldn't see. *Story.* `jr_leap`
  - Asking the LORD before he went up. *Story.* `jr_ask1`
  - A Truth under the loose stones of the gorge. *Find:* in The Gorge Below the City; it shows once you uncover it (sxjerusalem_loose_gorge70); under loose stones, past a cut, or a lost lamb (secrets.js). `sxjerusalem_truth_gorge71`
- **Wisdom**
  - Finding another way in: the watercourse. *Story.* `jr_course`
  - Asking again, though going up had worked before. *Story.* `jr_ask2`
- **Self-control**
  - Waiting under the mulberry trees till the LORD went first. *Story.* `jr_marched`
  - A Truth among the mulberry trees. *Find:* in The Mulberry Trees. `sxjerusalem_truth_grove7`
- **A steadfast heart**
  - Up the watercourse and through the stronghold's gate. *Story.* `jr_end`
  - The last battle, fought the LORD's way. *Story.* `jr_rephaim`
  - A Truth at the stronghold's gate. *Find:* in The Gate of the Stronghold. `sxjerusalem_truth_citadel5`

## The song page
Each place's Journal page writes the next part of Glen's song (SONG_PSALM57.md). Hachilah has Claude's draft Verse 4;
Ziklag and Hebron reuse it until Glen writes theirs; Jerusalem has the Outro (12-07).
