# Thoughtworks patch notes

Newest first. One entry per server deploy (restart or reload). "Restart" entries need a client relaunch to pick up the
pack update; "reload" entries are live without one unless they say so. Times are UTC.

## 2026-12-08 02:00 · reload
- Outpost chests: each player finds each Engineer's Note only once (not one per chest), and a multiblock sketch only
  appears if you're not already carrying it.

## 2026-12-08 01:30 · reload
- Chest loot: metal (ingots, nuggets, raw ores, metal blocks) in structure-mod chests cut to about a third, across 554
  loot tables. Chests someone already opened keep what they had.

## 2026-12-08 01:20 · reload
- The Ring Cradle (ch1) and Source Still (ch2) controllers no longer need a sketch, and the lab's Engineer Cache no
  longer hands out sketches. Their quests are now a checkmark. Chapter 3-4 sketches still come from outposts.
- The lab's Engineer Cache now gives every player their own Engineer's Note 1 and compass (once each, again if lost).
  The Forge core stays one per team.
- Admin: the party "Thoughtworks" was reset to the start (quests, chapter, knowledge, lab cache claim).

## 2026-12-08 00:48 · restart · core 0.1.53
- **Fixed:** server crash when a bee looked for a flower. Botania and Productive Bees both changed the same bee code and
  clashed; the core now makes their two flower checks work together (both mods keep working).
- **Known issue:** the first launch after an update can crash in Create ("unbound value create:chocolate_bucket").
  Relaunch fixes it (see KNOWN_ISSUES.md).

## 2026-12-08 00:05–00:40 · reloads · quests
- Chapter 3 and 4 icons are now the Steel Frame and the Industrial Core (they used to look identical).
- Each multiblock's sketch quest shows a picture of the build (Ring Cradle, Source Still, Quench Forge, Assembly Hall),
  and the same pictures sit on the chapter pages. Pictures need a relaunch.

## 2026-12-07 21:54 · restart · core 0.1.52
- **Chapters 3 and 4 are in:** Brann's Quench Forge (makes Steel Frames and Ring III) and Gideon's Assembly Hall (makes
  Industrial Cores and Ring IV), Forge stages 3-4, and the full ch3-4 questlines (186 quests total). Chapters stay
  hidden until your team finishes the previous chapter's Ring Ready quest.
- New items: Steel Frame, Industrial Core, Quench Forge and Assembly Hall sketches (found at outposts), Elder Scale
  (dropped by the Elder Guardian; Forge stage 4 needs one), and 14 cortex imprints (used by the Astral Sorcery altar).
- Compass: finds the nearest outpost much faster; outpost structures for ch4/7/9 trimmed to ones that really generate.
- Forge: take a ring back out with a double sneak-use (empty hand; off-hand item is fine).
- New worlds only: the lab moves away from surface structures near spawn.
- AlmostUnified now merges duplicate ores, ingots and other materials across mods (Botania's quartz blocks are excluded).

## 2026-12-07 · reloads · recipes and text
- Each chapter cortex is now a key you keep: crafting recipes hold it instead of using it up; only Forge stages consume one.
- Removed more hand-crafting shortcuts (IF iron/gold gears, Ad Astra hand rods, C&A blast brick).
- Early-game review fixes: quest text for herbs, quartz, mahogany, compass, corpse and the lab cache; MI questline counts.
- Field Guide: new boss entries for the Ferrous Wroughtnaut and the Elder Guardian; swamps entry says mugwort.
- Chapter 2 fix: bronze sheets are pressed in Create, and the Source Still takes any bronze plate.
- Chapter 3-4 recipe pass (steel and sparks, industrial revolution).

## 2026-12-07 19:16 · restart · core 0.1.46
- **Added:** Thaumaturge (opens ch8), Advanced AE (ch5; quantum computer ch12), Botania Revived (ch3), Fairy Lights,
  Create Hypertubes, Evolved Mekanism (ch10), Extended Industrialization (ch8), Applied Create (ch5).
- Note: /reload now pauses the server for about 12 s (Thaumaturge builds its aspect index).

## 2026-12-07 17:56 · restart
- **Added:** Astral Sorcery 2.0.3.59 (alpha) with ObserverLib; opens ch6, with Productive Bees compat.

## 2026-12-07 17:27 · restart · core 0.1.46
- Namespace renamed greymatter -> thoughtworks (the command /greymatter still works as an alias).
- **Added:** Modular Machinery Reborn (custom multiblocks: Ring Cradle ch1, Source Still ch2), Environmental Tech
  (opens ch4), Create Aeronautics gated to ch5.
- **Removed:** GraveStone (Corpse stays), Create Power Loader; Quark Totem of Holding and Matrix Enchanting turned off;
  Solar Flux tier 1 panel recipe off.
- FTB Chunks: 1,000 claims / 64 force-loaded chunks, summed across party members.
- Core 0.1.37-0.1.46: team Forge ownership, boss scaling with a 5% per-hit cap, chapter gates on equipment, chest loot
  and Create schematics, Waystone source fee.
