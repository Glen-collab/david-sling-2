# What David carries: where he gets it, what it opens, and why you go back (draft for Glen, 2026-11-14)

Glen (11-14): "I am still using all tools like shield and sword and bow and arrow. Start thinking of where I should get
these items, in what levels, and how they will help further the adventure or bring me back to other levels because I
needed them."

The rule, Castlevania-style: **every world gives one new thing**, it's needed to finish that world, and it also opens
**sealed spots in earlier worlds** (the seal system is already built: `rSeal` in region.js says "Come back with X: World N").
What's behind a seal is always worth the trip: a Truth (Journal), a stone of remembrance, a pomegranate (more health),
an oil jar, or a short cut.

Bible references are where each thing comes from in the story. Quotes get checked on ebible.org before they go in the game.

## Already in the game
| Item | Where David gets it | Bible | What it does | Seals it opens now |
|---|---|---|---|---|
| Sling, shield | from the start (Part One) | 1 Sam 17:40 | throw stones; block with Y | none |
| Jonathan's sword | Gibeah (World 1) | 1 Sam 18:4 | X: strike | none |
| Michal's rope | Ramah (World 2) | 1 Sam 19:12 | climb ropes; Up at a well: go down | Gibeah's town well; Ramah's well of Secu |
| Jonathan's bow | Ramah (World 2), the arrow field | 1 Sam 18:4; 20:20 | shoot high and far | (nothing sealed by it yet) |
| Goliath's sword | Nob (World 3) | 1 Sam 21:9 | break cracked walls and rubble (test your might) | Gibeah's cellars; Ramah's cracked wall; Adullam's rubble |
| The oil lamp | Adullam (World 4) | (Psalm 119:105) | light in the dark rooms | Adullam's dark rooms only |
| Swimming | Adullam (World 4) | | swim with a breath meter | Adullam's water |
| The bronze key | top of Gibeah's watchtower | | opens Gibeah's gate out | |
| (sealed, waiting) wall climb | planned: En-Gedi (World 5) | 1 Sam 24:2, the rocks of the wild goats | climb sheer rock | Gibeah's watchtower |

## The new ones (my suggestions; Glen decides)
| World | Item | Bible | What it does | Why you go back |
|---|---|---|---|---|
| 4b Keilah | **The ephod: Ask the LORD** (Abiathar brings it) | 1 Sam 23:6, 9 | Kneel at a prayer stone (Up): it shows the way, lights up a hidden path or ledge for a while | Prayer stones placed now, quietly, in Gibeah, Ramah, Nob, Adullam: each shows a hidden way to a Truth |
| 5 Ziph | **Jonathan's last gift: courage** | 1 Sam 23:16-17 ("strengthened his hand in God") | More health and a stronger shield: the shield can turn arrows back at archers | Archer nests on the walls of Gibeah and Gath, too strong to pass without it |
| 5 En-Gedi | **The wall climb** (with the wild goats) | 1 Sam 24:2 | Climb sheer rock | Gibeah's watchtower (sealed already); the top of Adullam's Bat Roost |
| 6 Carmel | **Abigail's donkey** | 1 Sam 25:20 | Ride: fast, and jumps wide gaps | Long gaps on the Nob road and the Gath road; a race for a gold time |
| 7 Ziph again (the sleeping camp) | **Saul's spear** | 1 Sam 26:12 | Throw it into soft rock: it sticks, a step to stand on (like Castlevania's) | High ledges in every world |
| 7 | **Saul's water jar** | 1 Sam 26:12 | Fill it at a spring, pour it on fire | Burning thornbushes blocking ways in Gibeah's fields, Gath, Ziklag |
| 7 Ziklag | **Benaiah joins** (the mighty man) | 2 Sam 23:20 | Push and lift big blocks (Player 2, or a call) | Blocked doorways and fallen columns from World 1 on |
| 8 Jerusalem | everything, for the water shaft climb | 2 Sam 5:8 | | |

(Glen, 11-16: no slide for David. His roll (run + Down + A) and crawl already take him under every low gap, and
Player 2 is optional, so the slide stays Asahel's own, as Player 2.)

The bow has nothing sealed by it yet. Easy ones: a rope or a bucket hanging out of reach (shoot it down), a far-off
target that opens a gate, a hornet nest blocking a ledge. Those can go into Gibeah, Ramah and Adullam right away.

## How it plays when you go back
- The land map already lets you walk back to any place you've finished. Each place's name on the map shows a small
  count, like "Truths 3/5", so you know there's more there.
- A seal you can't open yet talks once: "Cracked stone... Something heavy could break it." With the item, the same spot
  shows a small glint so you know to try.
- Nothing needed to finish the story is behind a backtrack; only extras (the Journal, health, the gold times).

## 11-30: Castlevania things in every world (game/secrets.js)
Glen (11-30): "create this now more like a castlevania game ... I feel as if we have too many save states for each level
and not enough of the other stuff." Jonathan's bow: "I want that readily available also."

- **Saves cut from 60 to 32 olive presses**: one at each world's start, one before each big fight or hard stretch,
  otherwise about one every two rooms. (A press is also where the harp heals, so food matters more now.)
- **Food** (Glen's twelve-tribes provisions art, assets/items): raisins, figs, dates, grapes, roasted grain (+8-10),
  cheese, lentils (+14), a cake of figs (+24), bread (+30), wild honey (all). Lying out, inside loose stones, and now and
  then out of a broken jar or basket (half as much). Never the quest foods: not En-Gedi's provisions for the men, not
  Abigail's gifts, not the tribes' foods at the feast.
- **Arrows**: bundles of three in every world from Ramah on (`rArrows`); a full quiver now holds 6; jars and baskets
  drop a bundle now and then.
- **Loose stones** (`rLoose`): a little pile of dry stone, three stones (or a charged one, an arrow, the sword) and it
  falls in: a Truth, a pomegranate or food inside.
- **Goliath's sword** (`rCut`): a dead tree (`log`), a thorn hedge (`thorn`) or a cracked wall (`wall`) across the way;
  Up by it, he swings the big sword (david_gsword_smash) and it's down in one blow. Logs and thorns in the wilderness,
  walls in caves and towns.
- **New Truths** where there were none: En-Gedi 1, Carmel 2, Hachilah/Ziklag 3, Hebron 2, Jerusalem 2. Quotes checked
  on ebible.org/eng-web, "Yahweh" as "the LORD"; a cut-short verse ends with "…".
- **One hidden pomegranate** (toward more health) per world from Adullam on.
- Where everything is: the `SX_PLACE` table at the end of secrets.js, [kind, room, column]. tools/tests/sxprobe.js lists
  each room's clear floor; sxcheck.js checks every placement stands on it; sxlook.js and sxsandbox.js show them.
