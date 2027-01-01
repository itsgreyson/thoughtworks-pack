# Thoughtworks patch notes

Newest first. One entry per server deploy (restart or reload). "Restart" entries need a client relaunch to pick up the
pack update; "reload" entries are live without one unless they say so. Times are UTC.

On every deploy: add the entry here, update ROADMAP.md ("coming next") and FEATURES.md if a headline feature changed, then run `python3 tools/site/build_updates.py` and ship `deploy/site/updates.html` to the website (tw.greyson.cc/updates).

## 2027-01-01 03:00 UTC · restart · The release world opens

- A fresh world with bigger biomes, the ruined lab at spawn and the land out to 3,000 blocks already made.
- Everyone starts new: quests, teams, inventories and bases from testing do not carry over.

## 2026-12-31 21:07 UTC · restart · core 0.1.153 · Lab and claims hold up to cannons

- Big Cannon shells no longer damage the lab, or claimed land that has explosions turned off.
- Oritech's Placer can no longer set down machines your chapter hasn't unlocked.
- The Field Guide's first page is shorter and fits.

## 2026-12-31 18:11 UTC · restart · core 0.1.151 · Machines cannot sneak past chapter locks

- Dispensers, golems and drones can no longer set down machines your chapter hasn't unlocked, or blocks with a team limit.

## 2026-12-31 18:00 UTC · restart · core 0.1.150 · Spells follow chapter locks

- Ars Nouveau's Place Block and Exchange spells can no longer set down machines your chapter hasn't unlocked.

## 2026-12-31 17:46 UTC · restart · core 0.1.149 · Tome disconnect fixed

- Switching books in the Akashic Tome and then dropping one no longer disconnects you.
- A Schematicannon no longer builds into another team's claim.
- Effortless Building's replace mode follows claim and lab protection.
- Lost Page titles in the Field Guide no longer run off the page.

## 2026-12-31 17:15 UTC · restart · Ruins that froze the server

- The Collector's Museum ruin no longer generates: loading it could freeze the server.
- Three other ruins have mostly plain blocks in place of their raw gold, source gem and brass blocks.
- Only newly explored land changes.

## 2026-12-31 16:27 UTC · restart · core 0.1.148 · Building tools follow the rules

- Building tools now respect chapter locks and land claims.
- Undo in Effortless Building is now creative only, which closes a crop duplication.
- A few special machines now have to be placed by hand.
- Removed a coal dust and coal loop, a soul torch sawing loop and a doubled bell pepper soup.

## 2026-12-31 16:15 UTC · restart · Starting tome

- New players start with one Akashic Tome holding their guide books. Sneak and drop to take a book out; craft the tome with a book to add one.

## 2026-12-31 15:43 UTC · restart · Recipe pages and quest text

- The big machines' recipe pages now show the water and steam they need, and are tidier.
- Gideon's lines in the quest book are easier to read.

## 2026-12-31 14:07 UTC · restart · core 0.1.147 · Boss arenas, class screen and text fixes

- Calling a boss now clears trees and ground clutter from where it appears.
- The Boss Compass skips arenas that something else was built over.
- A block you aren't allowed to place no longer looks one short in your hand.
- You're told when a disconnect ended your trial, and the class change screen shows the price once.
- Fixed small text errors, including two quests.

## 2026-12-31 13:52 UTC · restart · Fewer starting guide books

- New players start with fewer guide books. The others can be crafted when you reach their mod.
- Two chapter 4 quests now ask for something new.

## 2026-12-31 12:37 UTC · restart · core 0.1.146 · Text and food fixes, loot and recipe cleanup

- New players now start at 65 in every food group, as intended.
- A bad diet now applies Malnourished and Starving as the kitchen banner says, so it is harsher.
- Fixed wrong text in the kitchen banner, Field Guide, quests and the Note 2 compass hint.
- Tower chests no longer hold the ore-finding ritual, and bronze now always needs tin.
- Removed a cake recipe that could never be made and an early uranium dust recipe.
- Forge rings are shown as Roman numerals, and chapter messages show the chapter you're opening.
- Blocks you can't place yet now say so when you hover them.
- The lab cache warns before replacing a core an offline teammate is holding.
- The compass gives its clue when it has nothing to point at.
- New ruined labs no longer have seeds on the floor, and founding a party no longer gives a second note and compass.

## 2026-12-31 05:12 UTC · restart · core 0.1.144 · Battery, Forge and oil fixes

- Oritech's large energy storage keeps its charge when you pick it up.
- A Forge waiting to repeat a stage now moves up to the higher stage when that stage's items arrive.
- Clearer message when crude oil on a rebuilt train does not count as hauled.

## 2026-12-31 05:01 UTC · restart · core 0.1.143 · More audit fixes

- Mining a big machine mid-craft gives back what it took. Kinetic hatches, cultivation controllers, settling towers and some Oritech blocks no longer lose what is in them.
- Bosses can no longer be hurt from outside their arena, and mob swabs don't work on them.
- Strength and Weakness potions now affect class melee attacks.
- Your skill tree is remembered if you spend time in a less advanced party.
- The windmill limit now follows you when you found, join or leave a party.
- A lab note found too early is kept for you in the lab's cache.
- The settling tower accepts every kind of copper and stops when its tar cake slot is full.
- Boss arena ladders are fixed, and the chapter 4 study now costs less power.
- Other steam engines no longer run on Oritech steam.
- The Oritech Grinder can now grind silver ore.

## 2026-12-31 04:50 UTC · reload · Oritech steam engine works again

- Oritech's steam engine takes its own steam again, and the Soul Engine now pollutes.
- This undoes the earlier Oritech steam fix: boiler add-on steam can power other steam engines again until a better fix is in.

## 2026-12-31 04:40 UTC · restart · Audit fixes: locks, loops and food

- The rose quartz sword now hits like an iron sword, with no extra reach.
- Refined obsidian gear needs chapter 5. Osmium and bronze gear and pocket computers are chapter locked too.
- Free power and material loops are closed: netherite, gold, silicon sand, and Mekanism and Oritech steam.
- Create New Age boilers now need 3.5 times the heat, so sun and magma power is much weaker.
- The oil derrick, settling tower, reactor parts and forge hammer are chapter locked.
- A Forge placed before founding a party now finishes chapter 0.
- Lost class weapons can be recut from a Class Sigil on a stonecutter.
- Several meals moved to the mixer. Broken meals, a chapter 2 recipe and some quest counts are fixed.

## 2026-12-31 04:22 UTC · restart · One ore per metal

- Each metal now comes from a single ore. Chunks you already explored keep their old ores.

## 2026-12-31 04:14 UTC · reload · No more free steam from water

- Water can no longer be smelted into steam.
- The Refinery now gives water instead of steam when it processes lava.

## 2026-12-31 03:49 UTC · restart · core 0.1.142 · Machines keep their craft

- Big machines now keep a running craft through server restarts and unloaded areas. Before, the parts were lost.
- A Forge you pick up keeps the parts already paid.
- A Forge that's short on supply stops eating parts after about a minute, tells you what's missing, and carries on once you fix it.
- Restart your game before joining so you have the new version.

## 2026-12-31 00:04 UTC · restart · core 0.1.141 · New Astronomer look

- The Astronomer has a new look.
- Restart your game before joining so you have the new version.

## 2026-12-30 23:30 UTC · restart · core 0.1.140 · New Gunslinger and Plague Doctor looks

- The Gunslinger and the Plague Doctor have new looks.
- Restart your game before joining so you have the new version.

## 2026-12-30 15:42 UTC · restart · core 0.1.138 · Artificer wrench combo, harder Iron Jaw for groups

- The Artificer's wrench has a new combo.
- Iron Jaw hits harder when two or more players are near.
- Restart your game before joining so you have the new version.

## 2026-12-30 15:22 UTC · reload · Atlas chapter removed

- The optional Atlas quest chapter has been removed. All structures are still in the world.

## 2026-12-30 14:46 UTC · restart · core 0.1.137 · The Boneward's mace combo

- The Boneward's mace has a new combo.
- Restart your game before joining so you have the new version.

## 2026-12-29 06:15 UTC · restart · core 0.1.136 · The dead Forge

- The ruined lab now holds a finished Forge that has gone dead. You'll see it in new worlds; the lab in the current world doesn't change.
- Restart your game before joining so you have the new version.

## 2026-12-29 04:50 UTC · restart · core 0.1.135 · Breaking the Conductor's rods

- Class shots, throws and area spells can now break the Conductor's lightning rods. Deadeye still can't mark one.
- Restart your game before joining so you have the new version.

## 2026-12-29 04:23 UTC · reload · Chapter 3 boss numbers

- The Walking Crucible now has 700 health and hits 1.2 times as hard. The Conductor has 525 health and hits 1.1 times as hard.
- The Armory journal now calls the Attuner's weapon "Attuner Crystals".

## 2026-12-28 16:49 UTC · restart · core 0.1.134 · Attuner hand movements

- Each Attuner spell has its own hand movement, and spells leave your hands almost at once. Waiting crystals sit at the top left of your view.
- Class area skills can now hit big multi-part bosses, such as Iron Jaw's wagons, once per use.
- Restart your game before joining so you have the new version.

## 2026-12-28 16:36 UTC · reload · Chapter 4 quest icons

- The four new chapter 4 quests have their own icons, and two crew lines were rewritten. Restart your game to see the icons.

## 2026-12-28 15:37 UTC · restart · core 0.1.133 · The Attuner's crystals

- The Attuner's staff is now a set of crystals, with new spell looks and sounds. Hand gestures are still placeholders.
- Spells now leave your hands partway through the gesture, and the fireball flies slower.
- Restart your game before joining so you have the new version.

## 2026-12-28 14:57 UTC · reload · Harder chapter 4 bosses

- The Dynamo and Iron Jaw hit much harder. Bring your class gear.

## 2026-12-28 11:34 UTC · reload · Chapter 4 small fixes

- The filled oil map now keeps the name "Seep Survey Map".
- JEI now says where to get the Steel Cortex, Industrial Cortex, Dynamo Coil, Iron Fang and Tar Cake. Restart your game to see it.

## 2026-12-28 09:18 UTC · restart · core 0.1.132 · Hippocampus crash fix

- A wild hippocampus in cramped water could crash the server. It can't any more.
- Restart your game before joining so you have the new version.

## 2026-12-28 05:16 UTC · reload · Build orders in JEI

- JEI now lists the build order for the Advanced Neural Circuit and Source Relay. NuclearCraft can no longer make Infused Alloy.
- The new JEI pages show up after you restart your game.

## 2026-12-27 21:53 UTC · reload · Chapter 4's Forge run

- The chapter 4 Forge run now takes Drive Units and Advanced Neural Circuits.

## 2026-12-27 19:41 UTC · restart · core 0.1.131 · The Magnetist's new combo

- The Magnetist has a new four-punch combo: three hits of 9, then a slam for 14.5.
- Magnetism lasts 5 seconds, long enough for a whole combo, and the right-click throw now spreads in a cone.
- Update your pack and relaunch before joining: the server and your game need the same version.

## 2026-12-27 19:28 UTC · restart · Chapter 4 tidy-up

- Osmium now comes before the Metallurgic Infuser.
- New quests teach Steel Casing, Wired Tube, Boss Compass IV and laying rails to the oil field.
- Half-made chapter 4 parts show their own names.
- Update your pack and relaunch.

## 2026-12-27 18:42 UTC · pack · The full Forge on the menu and loading screen

- The main menu, loading screen and website teaser now show the finished Forge with every ring.
- Update your pack and relaunch to see it. The server did not restart.

## 2026-12-27 16:13 UTC · restart · core 0.1.130 · Pike sweeps and area damage

- The pike has a new three-move combo, and its sweeps hit everything in their arc.
- Area attacks now do the same damage to every enemy they hit.
- The Magnetist can pull in as many enemies as are in range.
- Update your pack and relaunch before joining: the server and your game need the same version.

## 2026-12-27 15:38 UTC · pack · Art for the later chapters

- New icons for the chapter 5 to 14 cortexes and imprints, and a new look for the Grey Matter.
- Update your pack and relaunch to see it. The server did not restart.

## 2026-12-27 15:26 UTC · restart · New item icons and a new chapter 3 Forge run

- New art for the pack's own items, including the Forge rings, filters, study lens, cortex items and half-made parts.
- Update your pack and relaunch to see it.
- Chapter 3's Forge run now takes chapter 3's own parts: about 240 Tempered Steel Plates and 192 Basic Neural Circuits. It no longer takes Precision Mechanisms.

## 2026-12-27 07:36 UTC · restart · Chapter 3 tidy-up

- A new quest teaches Boss Compass III before the two bosses.
- Steps now come in the order you need them: machine cores, steel, wrench, power, alloy smelter, carbon. Old Magic is now Ring III Parts.
- The Alloy Smelter, SAG Mill and Stirling Generator use the EnderIO iron gear. Half-made plates and circuits show their own names.
- The fabric tip now says the right pace: the Forge takes a piece every 10 seconds.
- Update your pack and relaunch.

## 2026-12-27 07:28 UTC · reload · The Forge asks for more

- Ring 1 now also takes 64 Precision Mechanisms, and Ring 2 takes about 222 Brass Sheets and 191 Source Windings (plus some during spin-up).
- A run already under way keeps its progress and needs the new items for the rest.
- Update your pack and relaunch to see the new line in Engineer's Note 1.

## 2026-12-27 07:22 UTC · restart · core 0.1.129 · Scythe and dagger combos

- The scythe and daggers have new first-person attack combos.
- The daggers now swing only as fast as their cuts count, so every hit that lands stacks Bleed.
- Update your pack and relaunch before joining: the server and your game need the same version.

## 2026-12-27 03:03 UTC · restart · core 0.1.128 · Weapon pace and the Boneward mace

- Every class weapon now attacks at its own pace, and left click on a block only mines it.
- Boneward gets the Warden's Crown mace, with weaker held-shield thorns and a taller Eruption.
- Trickster's Bleed pops at five and then drains.
- Astronomer picks the star sign with the scroll wheel while scoped, and Reap flies from the scythe to your crosshair.
- You must update your pack and relaunch before joining: the server and your game need the same version.

## 2026-12-27 01:22 UTC · restart · core 0.1.127 · Class playtest build

- Class skills got a round of fixes and tuning. A skills page opens with the semicolon key.
- You can now change class from the Character screen for 16 Thought Crystals.
- The Shearwing has 200 health while it is being playtested.
- Class trials keep a fight log, have clearer waves, and add the /twwatch command.
- Update your pack and relaunch.

## 2026-12-27 00:46 UTC · reload · New quest page art for chapters 1, 3 and 4

- Chapters 1, 3 and 4 now have the journal look, with boss and machine sketches. Quests moved around but none changed.
- Update your pack and relaunch to see the art.

## 2026-12-26 23:55 UTC · restart · core 0.1.126 · The engineer's cache gets its own look

- The engineer's cache in the ruined lab is now a copper strongbox and sits in front of the Forge (newly placed labs only).
- Ice and Fire's text no longer shows over the main menu.
- Update your pack and relaunch for both.

## 2026-12-26 23:38 UTC · reload · The new Armory quest page

- The Armory is rebuilt around the ten classes: each has quests for its weapon, trial relic and class armor, plus a row for ordinary armor.
- The two diving gear quests moved to the Workshop page. Some old Armory quests are gone.
- Update your pack and relaunch to see the page art.

## 2026-12-26 23:13 UTC · reload · A new look for the chapter 2 quest map

- The chapter 2 quest page is restyled as a journal, with sketches and notes. The quests themselves are unchanged.
- Update your pack and relaunch to see the new art.

## 2026-12-26 21:00 UTC · restart · core 0.1.124 · The Shearwing

- The chapter 1 class trial has a new champion, the Shearwing.
- Update your pack and relaunch before joining.

## 2026-12-26 20:52 UTC · reload · Kitchen and Workshop quests

- Kitchen and Workshop quests ask for one of each too, and the Darkstone Pedestal quest now sits in chapter 4.

## 2026-12-26 20:47 UTC · reload · Chapter 1 to 4 quests: make it once, in a better order

- Quests in chapters 1 to 4 now ask you to make an item once instead of collecting a pile of it.
- The first Source Gems quest asks for 2 and comes before the Source Jar.
- Some quests now unlock in a better order, so each thing is taught before you need it. No relaunch needed.

## 2026-12-26 19:14 UTC · reload · A signature item for Rings I, II and III

- Forge Ring I now takes 32 Precision Mechanisms (was 2).
- Forge Ring II no longer takes Precision Mechanisms. It takes 144 Source Windings (was 64), and Electric Motors are now built with a Source Winding.
- Forge Ring III takes 80 Steel Frames (was 64) and no Thought Crystals.
- The quest lists match the new parts.

## 2026-12-26 18:38 UTC · reload · Ars Nouveau loot in chapter 2

- Ars Nouveau and its add-ons now turn up in structure chests from chapter 2, when the mod opens. Before, they waited until chapter 3.

## 2026-12-26 18:13 UTC · restart · core 0.1.123 · Chapter 2 fixes

- The Source Still now starts when Source is the last thing to arrive. Other idle multiblock machines recheck every 2 seconds too.
- Three new chapter 2 quests: a second Boss Compass, the Source Glutton and the Thornback, with Field Guide pages for both bosses. Ring II needs their drops.
- Make the Source Jar and source link before the 512 Source Gems. The Chimera and the two Engineer's Journals are now optional.
- "Ring II Parts" lists everything the craft takes. Capacitor and Motor, Power Line and Source Line ask for more.
- Brass no longer stands in for bronze in steam machine recipes, and bronze plates no longer smelt back into ingots.
- Half-made windings, relays and pedestals have their own names.
- Update your pack and relaunch before joining.

## 2026-12-26 17:14 UTC · reload · Chapter 2: an Ars Nouveau workshop built with brass

- Chapter 2's Ars Nouveau blocks now need Create brass.
- Relays and arcane pedestals are built on new Create lines.
- Two new chapter 2 quests. No restart or relaunch needed.

## 2026-12-26 17:06 UTC · restart · core 0.1.122 · Class shield rule and new machine looks

- Once you pick a class, ordinary shields (vanilla or modded) no longer block. The Boneward's own shield still works, and players without a class can still block.
- New looks for the Source Still, the Ring Cradle wheel and the Fever Scrubber.
- Update your pack and relaunch before joining.

## 2026-12-26 11:04 UTC · restart · core 0.1.121 · New machine looks and the Steel Frame Press

- **Rebuild needed:** any Quench Forge, Assembly Hall or Settling Tower you built will show unformed. They have new block layouts (see the quest pictures and Field Guide).
- New chapter 3 machine, the Steel Frame Press. It is now the only maker of Steel Frames; the Quench Forge keeps Forge Ring III.
- The Settling Tower is now a multiblock with Tower Outlet blocks.
- The Cortex Forge shows bigger chapter rings without the gold wheel.
- Update your pack and relaunch before joining.

## 2026-12-26 04:26 UTC · restart · core 0.1.120 · Two-player boss fixes

- A teammate who joins a fight now raises the boss's health (it never goes down).
- Long-range boss attacks stay on the player they picked, and the Feverwomb, Source Glutton and Thornback can reach a player who stands farther away.
- The Boneward's Sanctuary dome now heals teammates only.
- Update your pack and relaunch before joining.

## 2026-12-26 03:08 UTC · restart · core 0.1.119 · The big Forge and a bigger lab

- The Cortex Forge now grows into a great gear wheel with turning orrery rings. The wheel only appears where its whole space is free; it never replaces your blocks.
- In the existing lab, or any tight room, you see small low rings instead. Your Forge keeps its rings, progress and items.
- The ruined lab is bigger in new worlds. The current world keeps its old lab.
- Update your pack and relaunch before joining.

## 2026-12-26 02:50 UTC · restart · core 0.1.118 · Iron Jaw

- New chapter 4 boss, Iron Jaw, in an old rail yard, with a new quest. Its Iron Fang is now needed at the Forge, along with the Dynamo Coil, to finish chapter 4.
- The Dynamo now has its own health setting (400).
- Arenas generate in new chunks only.
- Update your pack and relaunch before joining.

## 2026-12-26 00:24 UTC · restart · Chapter 1 quest and guide fixes

- New chapter 1 quest for the Boss Compass.
- A lost Class Sigil can be crafted again (Sentinel's Escapement, brass sheet, amethyst shard).
- New Field Guide pages for the Rusted Sentinel and the Feverwomb, and a tidied Ring Cradle page and quest map.
- Update your pack and relaunch before joining.

## 2026-12-26 00:13 UTC · restart · core 0.1.117 · The Dynamo

- New chapter 4 boss, the Dynamo, in its own power hall. Its Dynamo Coil replaces the Elder Scale at the Forge and in the chapter 4 boss quest, so you no longer need to fight the Elder Guardian.
- The Conductor's arena has a low rim.
- Arenas generate in new chunks only, so explored land gets no Dynamo hall.
- Update your pack and relaunch before joining.

## 2026-12-25 23:29 UTC · restart · core 0.1.116 · Class armor, livelier bosses and the Conductor

- Your class armor now shows on you, using the approved chapter 1 looks.
- The Source Glutton, Feverwomb, Thornback and Walking Crucible fights are reworked: they keep moving, turn with you and chain attacks, and most hits are smaller.
- New chapter 3 boss, the Conductor, out by the Nether fortresses. Its Storm Core is now needed at the Forge to finish chapter 3, and there is a new quest and Field Guide page.
- Nether boss yards are cleared of lava and giant fungus when a boss is called. Arenas generate in new chunks only.
- Update your pack and relaunch before joining.

## 2026-12-25 23:11 UTC · reload · Item loopholes closed

- Loops that made items from nothing are closed: coal, quartz, blaze rods, thorium and netherrack no longer come back as more than you put in.
- Metal ores give about double again until chapter 6. EnderIO grinding balls still save power but no longer add output, and Oritech's gem recipes take only real clumps.
- Mithril gives 2 scraps per ore, and Integrated Dynamics squeezers give 2 per ore.
- Four Mystical Agriculture stone recipes (crimsite, asurine, veridium, ochrum) and Botania's Rod of Divining are gone.
- Iron golems drop 3 to 5 iron nuggets instead of ingots. Anything you already made stays yours.

## 2026-12-25 14:46 UTC · restart · core 0.1.115 · Oil, boss pedestals and the Sentinel fight

- Chapter 4 has an oil line: find a seep, build a derrick and a settling tower, and make tar cake. Four new quests, and they are required.
- Bosses are now called at a Boss Pedestal. Your Boss Compass leads you there and is used up. Bosses no longer appear on their own.
- Boss Compasses no longer need the previous compass.
- The Rusted Sentinel has a new fight. Sentinel chambers you have already explored keep the old setup.
- New weapon looks and item art, and the Character button has moved.
- Arenas and oil generate in new chunks only. Update your pack and relaunch before joining.

## 2026-12-25 12:56 UTC · restart · core 0.1.113 · Passive tree and a new Source Still

- The passive tree is here: earn points, buy nodes and refund them.
- The Source Still has a new, much larger copper swan shape with new materials. Any Source Still built before must be rebuilt.
- Update your pack and relaunch before joining.

## 2026-12-25 11:15 UTC · restart · core 0.1.112 · New bosses

- New bosses: the Source Glutton and the Thornback in chapter 2, and the Walking Crucible in chapter 3.
- Forge Ring II now needs a drop from each chapter 2 boss, and Ring III needs the Walking Crucible's Living Slag.
- Boss Compasses, one for each chapter, lead you to its bosses and let you fight them again.
- Players who join a team late now get their own credit for stages and quests the team has finished.

## 2026-12-25 11:15 UTC · restart · Longer chapters 2 to 4, again

- Four new parts to build (Attuned Gem, Source Winding, Tempered Plate and Drive Unit), with new quests.
- The chapter 2 to 4 Forge runs need more feeding, and Forge Ring II needs far more parts.

## 2026-12-25 11:15 UTC · restart · Power, settled

- Endless-power setups no longer work: a motor can't keep its own dynamos running.
- The furnace engine, the Oritech steam engine and the rainbow furnace are much weaker. Rebuild any power that relied on them.
- Steel steam burners, boilers, engines and flywheels open in chapter 4. So do the Oritech bio and fuel generators.
- From chapter 4, steam power pollutes like any other fuel, and sped-up Oritech generators pollute for what they really make.
- A team can place six windmill bearings.
- Update your pack and relaunch before joining.

## 2026-12-25 11:00 UTC · update · New website front page

- tw.greyson.cc now opens on a preview page. The join steps and server status moved to tw.greyson.cc/play. The server is still in testing.

## 2026-12-25 10:45 UTC · restart · core 0.1.111 · Chapter 4 class skills

- All ten classes now have their chapter 4 skills: you pick a path on a new screen, and F4 uses your second skill.
- Update your pack and relaunch before joining.

## 2026-12-25 10:21 UTC · reload · Longer chapters 2 to 4

- Forge Rings II and III need many more parts.
- Several chapter 2 to 4 quests now ask for larger amounts.
- Two quest notes are clearer about where and when to find things.

## 2026-12-25 09:21 UTC · restart · core 0.1.109 · Class weapons

- All ten classes now have their chapter 1 weapon looks, ability effects, animations and sounds.
- Update your pack and relaunch before joining.

## 2026-12-25 08:35 UTC · restart · core 0.1.108 · A compass for chapter 3

- In chapter 3, once you have read Note 3, the Engineer's Compass points you to the Iron Knight's chamber until your team has the wrought axe.
- Update your pack and relaunch before joining.

## 2026-12-25 07:12 UTC · restart · core 0.1.107 · Classes

- Ten classes are here, each with its own weapon skills. You get a Class Sigil after the Rusted Sentinel; right-click it to choose.
- A solo class trial gives your class's relic. Retries are free and you lose nothing by failing.
- Craft the relic into your class regalia, which is worn in its own Curios slot.
- Update your pack and relaunch before joining.

## 2026-12-25 04:34 UTC · restart · core 0.1.104 · The Feverwomb

- New chapter 1 boss: the Feverwomb, with its own quest. Forge Ring I now needs the fever silk it drops.
- Starting a party no longer locks you out of a Forge you already built. It is shared with the party and comes back to you if you leave.
- The Rusted Sentinel was hitting much harder than intended, so it now hits less hard.

## 2026-12-25 04:28 UTC · restart · Chapters 2 to 4

- Quest text for chapters 2 to 4 is now mostly short lines from the crew.
- New Field Guide pages for the Source Still, the Quench Forge, the Assembly Hall and the Wilden Chimera.
- The chapter 2 Forge run now also takes brass sheets.
- The chapter 2 to 4 Forge runs need a steady feed: progress starts once every input has been arriving reliably, and pauses if the supply gets too patchy.
- The Source Still and Quench Forge only accept hatches big enough to run their recipes.

## 2026-12-25 04:07 UTC · reload · Chapter 1 fixes

- Handcrafted cupboards now take 6 planks, 2 slabs and a chest, so the 1x1 storage drawer can be crafted again.
- Netherite (including debris, scrap, gear and the upgrade template) no longer turns up before the Nether opens.

## 2026-12-24 04:40 UTC · update · New main menu and loading screen

No server restart. Relaunch the game to get it.

- New main menu and loading screen: the Cortex Forge in the ruined lab at sunrise (background art is AI-generated).
- New "Join the server" button on the main menu.
- The old animated menu background is gone, which saves memory at the menu.

## 2026-12-23 19:56 UTC · restart · core 0.1.103 · Dodge roll

- New: a dodge roll. Press ` (the key left of 1, rebindable in Controls under Thoughtworks) to roll 3 blocks the way you
  are moving. It recharges in 6 seconds and gives no damage immunity. You can't roll in the air, in water, while blocking
  or using an item, or when very hungry.
- The camera glides behind you during your own roll. To stay in first person, set third_person to OFF in
  config/thoughtworks-roll-client.toml.
- A Cortex Forge that is broken or wrenched now keeps fed items, stored Source, repeat runs and studies.
- Removed a leftover test Forge recipe.

## 2026-12-23 19:42 UTC · restart · Quest fixes

- The Gold Backpack quest now rewards an Upgrade Base instead of a finished Pickup Upgrade.
- The last cold mixed dishes (including s'mores, Cod 'n' Chips and the Aether pies and cakes) are now made in the Mixer.
- Dairy in the varied diet quest counts when you eat or drink it, not just when you hold it.
- Chapter 1: the Mechanical Press quest now comes before the 160 Andesite Alloy, and the oven task takes only the White Oven.
- Chapter 3: Steel now comes before Carbon. Workshop: the Energiser comes before the magnet.
- Prudentium Essence now needs a Steel Cortex or later.
- Survey Markers keep dropping until your Forge has finished Stage I, so losing the first ring no longer locks you out.
- Closed two recipe loops (Garnished slabs, raw diorite) and removed an extra crafting route for Garnished mixed dishes.
- Removed quest text that was no longer true.

## 2026-12-23 18:40 UTC · restart · core 0.1.101 · Party and personal quest books

- What your party finishes is now kept on your own quest book too, even while you're offline. Leaving, being removed or
  the party disbanding no longer loses it.
- A party you start begins at your chapter and Forge stage, with your book.
- A late joiner keeps the party's quest progress as they meet each quest's earlier requirements. Joining doesn't skip chapters.
- Your own Forge catches up to the stages you earned in a party.
- Items that earlier Forge stages produced aren't handed out again.
- Restart your game to pick up the update.

## 2026-12-23 17:44 UTC · restart · core 0.1.100 · Parties, engineer notes, Ring I diamonds, Agronomic Sourcelink

- The Agronomic Sourcelink now opens in chapter 2 instead of chapter 5.
- Joining a party no longer brings your solo quest book or solo Forge clearance into the party.
- The Forge takes its three diamonds even if Ring I is already in.
- The "Read Note" quests now finish when you read the note, not when you pick it up.
- Engineer notes 2, 3, 4 and 10 are rewritten to match how things are built now.
- Restart your game to pick up the update.

## 2026-12-23 16:37 UTC · restart · Drinks fill your nutrition bars

- Milk buckets, hot cocoa, the coffees, Farmer's Delight milk bottles, melon juice and apple cider now raise your nutrition bars.
- So do chorus flower tea, chorus fruit wine and dragon's breath soda.
- Nothing to update on your end.

## 2026-12-23 08:32 UTC · restart · core 0.1.99 · Eat on a full food bar

- You can now eat with a full hunger bar, so you can top up your nutrition bars. An earlier note said this already worked; it did not.
- Meals, stews, drinks, cakes and pies can all be eaten at full. Food values, eating time, effects and returned bowls are unchanged. Placed cakes and pies still do not fill nutrition bars, as before.
- Careful: holding right-click with food, or on a cake or pie, now eats it even when you are not hungry.

## 2026-12-22 23:51 UTC · no restart · Ring I can be made, willow vines work with shears

- Forge Ring I can now be made in the Ring Cradle (it no longer needs a backpack).
- Willow vines can be harvested with shears again.
- The Frame and Ports quest now asks for as many casings and logs as the Ring Cradle takes.

## 2026-12-22 20:32 UTC · no restart · Chapter 1 parchment gaps closed

- The chapter 1 quest map background showed as separate squares with dark gaps. It is now one continuous sheet of parchment. Update your pack to see it.

## 2026-12-22 20:23 UTC · no restart · Chapter 0 map redrawn

- Chapter 0 quest map now matches the field journal design (header, section labels, quest names, crew card). Update your pack and relaunch to see it.

## 2026-12-22 19:50 UTC · no restart · Chapter 1 map pictures no longer under quests

- Four pictures on the chapter 1 questbook map (the heading, the water wheel, the Ring Cradle and the margin note) had quests sitting on top of them. They have been moved clear.

## 2026-12-22 19:46 UTC · no restart · Chapter 1 map shows the new Ring Cradle

- The drawing of the Ring Cradle on the chapter 1 questbook map now matches the round wheel you actually build. Update your pack and relaunch to see it.

## 2026-12-22 13:37 UTC · restart · core 0.1.98 · Forge takes precision mechanisms

- The Cortex Forge now has 8 input slots, so Ring IV can finally be completed (it asked for more items than the Forge could hold).
- Ring III and Ring IV now also use up Precision Mechanisms while the Forge runs: 120 for Ring III and 200 for Ring IV. The quest text says so.

## 2026-12-22 07:00 UTC · restart · core 0.1.96 · Ring Cradle round wheel

- Elias's Ring Cradle is rebuilt with custom parts: a stepped octagonal bed, two mahogany forks with brass bearings, two candles, and a round brass-and-iron wheel (32 teeth, 6 spokes, 3 copper patches) hanging between the forks on a shaft. The wheel is drawn by the game, not made of blocks, so you keep that space clear above the machine (about 10 blocks).
- The wheel appears when the structure is complete and turns while the Cradle runs. Incomplete: you only see the bed, the forks and a bare shaft. Idle: lit candles and a still wheel. Stalled: a frozen wheel and dim embers.
- Six new craftable parts (Cradle Apron, Sill, Upright, Fork Foot, Bearing, Votive). The whole machine costs the same casings as before (41 brass casing, 42 andesite casing, 8 mahogany log) plus 40 polished andesite and a few small parts. Recipes, speeds and outputs of the Cradle are unchanged.
- It is 13 wide and 6 deep. A Ring Cradle built to the earlier plans stops forming and must be rebuilt: the controller's Structure Placer tab does it from your inventory. Items left in the old buses stay in them.
- The Field Guide page and the quest picture show the new build. Needs a server restart and a client pack update (core 0.1.96).

## 2026-12-22 05:29 UTC · restart · Ring Cradle redesign

- Elias's Ring Cradle has a new look: a toothed brass-and-andesite ring hung on an axle between two mahogany forks, on a low base with three candles. It is 9 wide, 5 deep and 9 tall, so it needs a little more room, and about 12 more brass casings than before. Recipes, speeds and what it makes are unchanged.
- The controller and ports sit on the base: output bus front left, controller front centre, input bus front right, two more input buses at the back, and the kinetic hatch at the right end of the axle.
- A Ring Cradle built to the old plan stops forming. Rebuild it to the new plan (use the controller's Structure Placer tab). Items left inside the old buses stay in the buses.
- The Field Guide page and the quest picture show the new build.
- Rebuild note: existing Ring Cradles stop forming, rebuild at 9 x 5 x 9 with 12 more brass casings.

## 2026-12-22 03:27 UTC · quest · chapter 1 redesign

- Chapter 1 has a redesigned quest map with journal artwork: a chapter heading, margin note and three sketches (cauldron, water wheel, Ring Cradle). Quest text is tightened. Tasks, counts and rewards are unchanged. Relaunch or refresh your pack to see the new images.

## 2026-12-21 21:46 UTC · quest · chapter 0 art

- The chapter 0 quest map has journal artwork: a chapter heading, a grid page, a margin note and a Forge sketch. Relaunch or refresh your pack to see the new images.

## 2026-12-21 21:41 UTC · quest · chapter 0 layout

- The chapter 0 quest map has a new layout so the quests read in order.

## 2026-12-21 21:29 UTC · restart · core 0.1.95

- New worlds start in a new, larger workshop lab, and players arrive inside it.
- Forge gear housings, supports and Source reservoirs now count as part of the Forge.
- New worlds no longer start you in a lake.

## 2026-12-21 21:00 UTC · quest · Precision Mechanisms

- The chapter 1 Precision Mechanisms quest now asks for 1 mechanism instead of 48.

## 2026-12-21 20:15 UTC · quest text · Andesite Alloy

- The Andesite Alloy quest now warns that you will need a lot more alloy than it asks for.

## 2026-12-21 17:26 UTC · quest text · Wheels and Water

- Removed the press and mixer tip from Wheels and Water again. The two large cogwheels reward and the hand crank hint stay.

## 2026-12-21 17:17 UTC · reload · survey marker fix

- Survey Markers now turn up at the same rate in every kind of mineshaft, one at most per chest.
- Wheels and Water has a tip on sharing one wheel between the press and the mixer.

## 2026-12-21 15:14 UTC · restart · core 0.1.93

- The Ruined Lab no longer ends up buried at the bottom of a new world when its site is far from spawn.

## 2026-12-21 01:56 UTC · reload · chapter 1 fixes

- Hand-made Andesite Alloy now takes 3 andesite and an iron ingot, and Create mixers ignore that recipe. Gravel bricks and flint blocks no longer block pressing Forged Andesite.
- The Rusted Sentinel is easier with iron gear and never turns while you are underwater.
- Chapter 1 quests: Wheels and Water also rewards 2 large cogwheels, and several quest texts were corrected.

## 2026-12-19 02:16 UTC · reload · alloy start

- The first Andesite Alloy can be crafted by hand from raw andesite and iron nuggets (slow, 3 and 3 for 1). The Ring I brief no longer hands out alloy.

## 2026-12-19 02:02 UTC · restart · hub items

- Andesite alloy is now made from Forged Andesite (flint and gravel, pressed) mixed with a nugget. The first Forge brief hands out 40 alloy to get you started.
- Steel takes iron and coal blocks in the Foundry (6 steel per run).
- Control circuits need a wired electron tube.
- Large cogwheels are deployer-only.

## 2026-12-19 01:35 UTC · restart · core 0.1.92
Clients need the pack update and a relaunch (new core jar).
- **Waystones** open when your team starts chapter 2 of the questbook.
- **Ring Cradle:** works with the shaft turning either way, and wakes up when you fix the shaft speed instead of sitting idle.
- **Rusted Sentinel:** needs open air to appear, so it can't be cheesed in a tunnel; it only drops its part when a player kills it.
- **Survey markers** turn up in every kind of mineshaft, and stop dropping once a Ring is installed in your Forge.
- **Chapter 1 text:** Dried Herbs now asks for 64 sage, the Ring I JEI entry shows the right speed, and some quest wording is fixed.

## 2026-12-17 20:58 · restart · core 0.1.91
Clients need the pack update and a relaunch (new core jar, new items).
- **Chapter 1 is longer:** bigger stockpiles (60 leather, 30 string, 30 black dye), the Forge eats the fabric you brew, and Ring I needs a part guarded by the Rusted Sentinel, found through a survey marker in abandoned mineshafts. A lost Sentinel's Escapement can be earned again: markers keep dropping until you hold Ring I. Two new chapter 1 quests. Teams in the middle of chapter 1 see the higher counts.
- **Waystones** open in chapter 2 again (the earlier note saying chapter 1 was a mistake).

## 2026-12-17 18:41 · restart · core 0.1.90
Clients need the pack update and a relaunch (new core jar, three mods removed, new startup config). Client memory now defaults to 8 GB.
- **Removed mods:** Occultism, Ars Ocultas, Simply Jetpacks and Immersive Engineering (with Immersive Petroleum), Industrial Foregoing, RFTools and the libraries behind them. Placed blocks from those mods disappear. Existing built Quench Forges and Assembly Halls must be rebuilt.
- **Chapter 0, The Awakening:** the Forge hands out Nature's Compass after three diamonds, herb quests move to chapter 1, and each chapter finale needs all required quests. Quests hand out food, iron and gold as rewards. Waystones open in chapter 1.
- **Forge:** a stage will not start until the previous chapter's questlines are done, and a locked Forge returns anything you put in it. Core 0.1.90 adds the Forge Rate Lock groundwork (nothing changes until the stage files that use it go in).
- **Power and tech:** Oritech makes steel (Foundry only) and early power; Modern Industrialization opens in chapter 10, Flux Networks and Forbidden Arcanus in chapter 4, Powah later. A reinforced carbon sheet can be pressed in a heated Create basin. Env Tech solar arrays are capped at 6 per team. Oritech machines draw about 4x, Iron Furnaces generators and diesel generators are re-tiered, MI machines accept FE from pipes.
- **Ore:** only the Oritech pulverizer doubles ore through chapter 5. Create crushing gives the same for every metal, Mekanism ore processing opens later, uranium and string loops are closed, Mystical Agriculture metal essence makes an ore block.
- **Food:** more foods count toward your diet, stews and pot meals move to the Create mixer (chapter 3), the hand crank costs less hunger, Glowing Bread restores less.
- **Combat:** trolls wait for chapter 2, Cataclysm crabs and coral golems for chapter 10, strong Endermen for chapter 4, Mutant Creeper blasts do half damage, no champions before chapter 3, Apotheosis tiers need the matching cortex. Magic duplication tricks (Occultism crushers, ore crystallizing, Neo Vitae meteor) are removed.
- **Loot:** structure chests follow one rule: half the bulk, caps on valuables, the budget grows with your chapter, and magic-mod items stay out of chests before chapter 2.
- **New side chapters:** Atlas (find the structures and Nether wastes) and Workshop (cannons, magnets, enchanting, conduits, power cells). Big Cannons cast moulds can be crafted again on a Create mechanical crafter.
- **Modular Routers** are available from the start. Cultivation Controllers auto-harvest and grow faster at higher tiers; Radiation Scrubber and Spire tiers IV to VI are added.
- **Telemetry** can no longer be turned off by players.

## 2026-12-09 06:39 · restart · core 0.1.81
Clients need the pack update and a relaunch (new core jar).
- **Modular Routers** now really open in chapter 3 (the core had them locked until chapter 5), and a router needs a basic neural circuit to craft.

## 2026-12-09 05:53 · reload
Live, no relaunch needed.
- Mekanism uranium processing is capped 1:1 for now.
- Platinum, silicon, ruby, sapphire, peridot, aquamarine and steeleaf can now be studied at the Forge.

## 2026-12-09 05:44 · restart · core 0.1.80
Clients need the pack update and a relaunch (new core jar, mods removed).
- **Removed mods:** all of RFTools (Builder, Utility, Power, Base) and McJtyLib are gone, along with three unused library mods (HammerLib, Citadel, LibX). Placed RFTools blocks disappear.
- **Study runs (chapter 3):** craft a Study Lens (brass sheets and a glass pane), hold it in one hand and a stack of 64 samples in the other, and use the Forge. The Forge studies the sample (it needs power) and your team learns that resource. Mystical Agriculture seeds now need that knowledge: the Infusion and Awakening Altar will not craft a seed your team has not learned. Altars placed before this update must be broken and placed again.
- **Cultivation:** Mystical Agriculture crops can only be planted on Cultivation Soil and only grow inside a powered Cultivation Controller's range (higher chapters need higher tiers). Productive Bees hives need a controller too. Existing crops on farmland stop growing: replant them on soil. Mk I and II recipes exist; Mk III to V come later.
- **Mutants:** Mutant Monsters (zombie, skeleton, creeper, enderman) no longer spawn before chapter 6, and their gear is gated to chapter 6.
- **Botania and Ars:** mana bursts can no longer fill Ars Source Jars.
- **Extended Crafting:** the Advanced 5x5 table opens in chapter 3 and its recipes follow the chapter (Elite and Ultimate tables are far later); the Advanced Neural Circuit is made only in the Assembler; the basic neural circuit only on the Create assembly line.
- **Solar power:** Environmental Tech solar arrays produce less power per cell (about T1 900 to T6 1.7M FE/t at the top).
- **Power gates:** Botania and Ars Technica motors open in chapter 9; the Ars Vitalic, Agronomic and Alchemical sourcelinks open in chapters 4, 5 and 6.
- **Quests:** new Advanced Table, Study Lens, Cultivation Soil and Controller quests (chapters 3 and 4); the Arcane Crystal quests say where the ore is and how to make dust.
- **Fixes:** the saw no longer turns logs into random Big Cannons moulds; Create sandpaper accepts Biomes O' Plenty sands; a misleading Hexerei candle recipe is hidden; washing redstone no longer gives uranium dust; Oritech's crafting-grid electrum recipe is gone.
- **Immersive Engineering is gone (plus Immersive Petroleum):** Oritech now makes steel and early power. The Foundry (keyed on your Arcane Cortex) makes steel in 10 seconds per ingot, and it is the only way to make steel. Ring III burns carbon fibre instead of coke, generators are stronger, and the Quench Forge and Assembly Hall are rebuilt from Oritech and Create parts: **any built Quench Forge or Assembly Hall must be rebuilt.** Chapter 3 and 4 quests were rewritten to match.
- **Other removals:** Industrial Foregoing is gone (storage is AE2, mob farming is Hostile Neural Networks and spawners). LaserIO and the RFTools mods were removed earlier in this batch.
- **Ore:** Oritech's pulverizer is the only ore line through chapter 5 and only doubles ore; SAG, the Modern Industrialization macerator and hammer, the Oritech grinder and Create copper crushing no longer multiply it. Mekanism ore processing opens later. Mystical Agriculture metal essence now makes an ore block (9 essence), and aluminum and iridium seeds are closed. The Oritech Deep Drill opens in chapter 5 and mines metals only (new worlds); gems and dyes come from Mystical Agriculture.
- **Magic:** Occultism spirit crushers, gambler gem-to-metal trades, ore-to-gem crystallizing and Neo Vitae meteor rituals are removed.
- **Power:** Modern Industrialization machines accept FE from pipes and cables (1 EU = 10 FE). Env Tech solar arrays are capped at 6 per team. Cultivation Controllers auto-harvest and grow faster at higher tiers. Radiation Scrubber and Spire tiers IV to VI are added, and reactors leak radiation by measured rates.
- **Spawns and damage:** strong Enderman Overhaul variants wait for chapter 4; Mutant Creeper explosions deal half damage.
- **5x5 table fix:** the old 3x3 recipes for the Advanced Table items (controllers, installer, furnaces, upgrades) are gone, so the table is now the only route.
- **Field Guide:** Mutants and Study Runs entries; a new loading tip about the Study Lens.

## 2026-12-08 19:17 · reload
Live, no relaunch needed.
- **Fixed:** putting a log on a Create saw no longer gives random Big Cannons cast moulds (those recipes are removed until Big Cannons opens).
- **Fixed:** Create sandpaper now accepts the Biomes O' Plenty sands (orange, white and black) like normal sand.

## 2026-12-08 18:00 · quest reload
Live, no relaunch needed (reopen the quest book).
- The quartz quest now says ore is rare and deep, and puts the millstone route first (Mill diorite), with crushing wheels as the faster option later.

## 2026-12-08 17:57 · restart
Clients need the pack update and a relaunch (one mod removed).
- **Removed mod:** LaserIO is gone. Pipez, Modular Routers and Integrated Tunnels cover its job. Placed LaserIO blocks disappear.
- **Field Guide:** a new Mutants entry in the Creatures section (it unlocks later in the run).
- **Tips:** Brann's quartz tip now points at the millstone route, and Silas has a tip for when stronger mutants start walking at chapter 6.
- **Engineer's Note 6** has a new paragraph about what the fever does to the things you've been killing.

## 2026-12-08 16:46 · restart · core 0.1.68
Clients need the pack update and a relaunch (new core jar).
- **Tom's Simple Storage opens in chapter 1:** its quests moved to chapter 1 and the storage terminal and inventory connector are craftable from redstone and a Create brass sheet (no Nether or ender pearl needed).
- **Stone is back underground:** andesite, diorite and granite generate in the overworld again (a worldgen mod had switched them off). Only new areas are affected; explored chunks stay as they are.
- **Large Water Wheel** costs 8 logs around a water wheel instead of 8 planks.
- Core 0.1.68 keeps the Ars Imbuement Chamber free-source cut and removes Tom's Storage from the chapter placement gate.

## 2026-12-08 16:29 · reload
Live, no relaunch needed.
- **Quartz bootstrap fixed:** a Create millstone now grinds diorite into quartz (50% per diorite), so you no longer need quartz to build the crushing wheel that makes quartz. Crushing wheels still do it faster later. The quartz quest text now says where ore really is (single blocks below y 32) and points at the millstone.

## 2026-12-08 14:45 · restart
Clients need the pack update and a relaunch (config and recipe-viewer changes).
- **Nature's Compass** now shows the biome's coordinates and the distance to it.
- **Nutrition drains faster:** decay is now 1.8x the mod default (it was 1.25x), so a varied diet matters. Bars no longer sit full all the time.
- **More livestock:** farm animals now spawn in six biomes that had none, and Forbidden Arcanus lost souls are far rarer, so they no longer crowd out the animals. This only affects newly generated chunks.
- **Herb quest:** the text now says to dig up a wild bush and replant it (mugwort, mandrake, belladonna and yellow dock have no seeds); sage comes from seeds dropped by breaking grass.
- **Recipe viewer (JEI):** the Ring Cradle, Source Still, Quench Forge and Assembly Hall recipes now show proper slot layouts and machine titles.

## 2026-12-08 13:30 · restart
Clients need the pack update and a relaunch (one mod added).
- **New:** Nature's Compass. Craft it (4 saplings, 4 logs, a compass), pick a biome, and it searches for the nearest one and points the way. It shows direction and distance only, no coordinates, and never teleports.
- **Sticks are rarer:** 2 planks make 2 sticks, 2 logs make 4. Sawing recipes in Mekanism give half as many too.

## 2026-12-08 12:20 · restart
Clients need the pack update and a relaunch (two mods added, one removed).
- **New:** wear a lantern! A new Curios "Lantern" slot holds a vanilla lantern; it hangs at your hip and lights the area around you (dynamic lights; the lantern doesn't take the offhand).
- **Removed mod:** Solar Flux Reborn is gone (Environmental Tech solar arrays are the solar power route). Placed Solar Flux panels disappear. Its entry recipe and gate went with it.

## 2026-12-08 12:00 · restart · core 0.1.67
Clients need the pack update and a relaunch (new core jar).
- **Trading:** villagers and wandering traders no longer sell goods from chapters you haven't reached (the offer is locked until your team gets there). Ars Elemental opens in chapter 2, its rituals and shards in chapter 3; Nether materials from the wandering trader wait for the Nether.
- **Powah:** reactor tiers are gated by chapter (Blazing 5, Niotic 6, Spirited 7, Nitro 8).
- **Power and pollution:** more generators (Powah magmators, Oritech lava generator, Industrial Foregoing, Just Dire Things, Draconic, Integrated Dynamics) now add pollution. Starbunclemania lava/ethanol/honey source links are gone; the Botania Mana Fluxfield needs the Lunar Cortex (chapter 9). The Ars Imbuement Chamber's free source is cut from 10 to 1 per second.
- **Jetpacks:** the Simply Jetpacks tiers use neural circuits and the top tier is removed. Door, modded trapdoor and fence-gate sawing loops and three Iron Furnaces upgrades are gone.
- **Notes and quests:** if you lose a Note 3 or later you already found, the lab cache gives it back. Chapter 0-4 quest text was tightened; the Cradle and Source Still quests are now controller tasks; Brann's and Cass's notes appear on their chapters. Create Connected fan catalysts that rendered purple-black are hidden in JEI.
- **Playtime telemetry** can be turned off: any player can use `/telemetry optout` (deletes your stored data) or `/telemetry status`. It no longer stores what you search for in JEI, only counts. The server can disable it entirely with `enabled = false` in `config/thoughtworks-telemetry.toml`.
- **Admin:** `/thoughtworks team reset_forge <player>` clears a team's Forge progress for fresh-start tests.

## 2026-12-08 06:50 · restart · core 0.1.62
- Admin command `/thoughtworks team reset_forge <player>` clears a team's saved Forge progress for fresh-start tests. No gameplay changes.

## 2026-12-08 06:30 · restart · core 0.1.61
- Playtime telemetry report now records the chapter you start in. No gameplay changes; clients update the core jar.

## 2026-12-08 05:30 · restart · core 0.1.60
Big early-game batch. Clients need the pack update and a relaunch (new core jar, new textures).
- **Forge:** the real Cortex Forge now draws its orrery (rings light up as you install them). Right-click the Forge with an empty hand to take the finished cortex. Installing a ring only prints the one gold line; the Forge's voice lines moved to the Field Guide (15 new entries, 80 total).
- **Chapter 3-4:** sketches are optional now (side quests), the Quench Forge and Assembly Hall controllers no longer need them. The Old Magic quest no longer depends on the Hephaestus Forge. The Recall scroll quest in chapter 4 is live. Chapter 2 is "The Source Awakens". Chapter 1-4 quests use item stockpiles and short crew quips instead of checkmarks.
- **Radiation Scrubber (the Bleed Tower)** and reactor radiation leaks arrive with the ch9 content, plus the Containment Vault waste list.
- **Nutrition:** you can eat when full, new players start at 65, Nourished needs avg 70 / min 50, Gourmand avg 90 / min 75, Malnourished is avg 40 or lower, and mixed meals (2 food groups x1.3, 3+ x1.6) now fill more than single-group food.
- **Shortcuts closed:** five duplication loops (Occultism crystallize, Apothic XP bottles, Mekanism sawing, Create dragon breath tag) are gone; Artifacts' Cloud in a Bottle and Warp Drive unlock in chapter 13.
- **Join lag fixed:** joining no longer freezes the server for ~7 seconds (Quark's auto recipe unlock is off and the old unlocks were cleaned out of player files).
- **World gen / Quark:** 13 Quark world-gen modules, Backpack, Pipes, Crate, Ancient Tomes, Pistons Move Tile Entities and Diamond Repair are off. Existing Quark blocks stay.
- **Loot:** metal in structure chests cut to about a third (635 tables). Outpost chests give each Engineer's Note once per player.
- **Telemetry:** the server now writes playtime reports (world/thoughtworks_telemetry/reports) for the pacing study.
- **Kitchen:** Hazel's nutrition chart shows the new thresholds. JEI quick-craft accepts any Sophisticated Storage chest/barrel for the backpack.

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
