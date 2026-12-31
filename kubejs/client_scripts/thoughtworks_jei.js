// Thoughtworks (2026-12-07): every chest and barrel is a Sophisticated Storage one, so hide the vanilla
// chest and barrel from JEI. A looted vanilla chest or barrel still converts 1:1 (01b_basics.js from_vanilla).
RecipeViewerEvents.removeEntries('item', function (event) {
  event.remove('minecraft:chest')
  event.remove('minecraft:barrel')
})

// Greyson (2026-12-07): keep removed things hidden. Unapproved duplication, non-FTB chunk loaders, ore finders.
RecipeViewerEvents.removeEntries('item', function (event) {
  ;['modern_industrialization:replicator', 'enderio:powered_spawner',
    'draconicevolution:stabilized_spawner', 'evilcraft:spirit_furnace', 'evilcraft:spirit_reanimator',
    'mob_grinding_utils:entity_spawner', 'mob_grinding_utils:spawner_upgrade_width', 'mob_grinding_utils:spawner_upgrade_height',
    'mysticalagriculture:soulium_spawner', 'oritech:spawner_controller_block', 'oritech:spawner_cage_block',
    'pneumaticcraft:pressurized_spawner', 'pneumaticcraft:spawner_extractor', 'pneumaticcraft:spawner_core',
    'ars_additions:source_spawner', 'reliquary:alkahestry_tome', 'reliquary:alkahestry_altar',
    'ars_additions:ritual_chunk_loading', 'pneumaticcraft:chunkloader_upgrade',
    'mekanism:upgrade_anchor', 'ae2:spatial_anchor', 'mekanism:seismic_vibrator', 'mekanism:seismic_reader',
    'advancedperipherals:geo_scanner', 'justdirethings:upgrade_orescanner', 'justdirethings:upgrade_orexray'].forEach(function (id) { event.remove(id) })
})

// Review H1/H5 (2026-12-07): closed MA seeds (+ their essences), leftover chunk loaders, ore finders, ore generators.
RecipeViewerEvents.removeEntries('item', function (event) {
  // keep in sync with server_scripts/thoughtworks/03_mystical_agriculture.js
  ;[
    // crafted alloys and signature products
    'steel', 'brass', 'bronze', 'electrum', 'invar', 'constantan', 'signalum', 'lumium', 'enderium',
    'conductive_alloy', 'energetic_alloy', 'vibrant_alloy', 'pulsating_alloy', 'redstone_alloy', 'soularium', 'end_steel',
    'dark_steel', 'energized_steel', 'refined_glowstone', 'refined_obsidian', 'fluix', 'sky_stone',
    'blazing_crystal', 'niotic_crystal', 'spirited_crystal', 'nitro_crystal', 'compressed_iron', 'pig_iron',
    'ironwood', 'knightmetal', 'fiery_ingot', 'awakened_draconium', 'nether_star', 'dragon_egg', 'netherite',
    'amethyst_bronze', 'copper_alloy', 'rose_gold', 'quartz_enriched_iron', 'grains_of_infinity', 'hop_graphite',
    'graphite', 'cyanite', 'flux_infused_ingot', 'flux_infused_gem', 'soulium',
    // End/planet metals: mined until Replication (ch13)
    'draconium',
    // mods not in the pack
    'manasteel', 'elementium', 'terrasteel', 'gaia_spirit', 'manyullyn', 'queens_slime', 'hepatizon', 'slimesteel',
    'starmetal', 'rock_crystal', 'neutronium',
    // no ore line (Greyson 2026-12-09): aluminum (IE gone), iridium (MI route). Silver stays open: raw via 03p_ma_ore.js
    'aluminum', 'iridium'
  ].forEach(function (n) {
    event.remove('mysticalagriculture:' + n + '_seeds')
    event.remove('mysticalagriculture:' + n + '_essence')
  })
  ;['mekanism:dimensional_stabilizer', 'advancedperipherals:chunk_controller', 'ars_nouveau:ritual_scrying',
    'ars_nouveau:scryer_scroll', 'twilightforest:ore_magnet', 'twilightforest:ore_meter'
  ].forEach(function (id) { event.remove(id) })
})

// Botania Revived (2026-12-07): Orechid / Orechid Ignem make ores from stone (03b_botania.js removes them).
RecipeViewerEvents.removeEntries('item', function (event) {
  ;['botania:orechid', 'botania:orechid_ignem', 'botania:floating_orechid', 'botania:floating_orechid_ignem'].forEach(function (id) { event.remove(id) })
})

// Evolved Mekanism Capturing Unit (spawn eggs = mob duplication) and Applied Create's creative stress cell.
RecipeViewerEvents.removeEntries('item', function (event) {
  ;['evolvedmekanism:module_capturing_unit', 'appliedcreate:creative_stress_cell'].forEach(function (id) { event.remove(id) })
})

// Greyson (2026-12-08): the Radiation Scrubber multiblock is the only radiation cleanup; NuclearCraft's Gas Scrubber is gone.
RecipeViewerEvents.removeEntries('item', function (event) {
  event.remove('nuclearcraft:gas_scrubber')
})

// Client check (2026-12-08): these Create Connected fan catalysts use textures from absent mods (createnuclear, create_shimmer,
// createnetherindustry) and render purple-black, so keep them out of JEI until the textures exist.
RecipeViewerEvents.removeEntries('item', function (event) {
  ;['create_connected:fan_enriched_catalyst', 'create_connected:fan_transmutation_catalyst',
    'create_connected:fan_glooming_catalyst', 'create_connected:fan_soul_stripping_catalyst'].forEach(function (id) { event.remove(id) })
})

// Pipe compat audit (2026-12-09): Pipez Gas Pipe is inert, hide it (use Universal Pipe or Mekanism tubes).
RecipeViewerEvents.removeEntries('item', function (event) {
  event.remove('pipez:gas_pipe')
})

// Greyson 2026-12-11 (ch0 brief): Nature's Compass has no crafting recipe. The Forge hands it out; say so in JEI.
RecipeViewerEvents.addInformation('item', function (event) {
  event.add('naturescompass:naturescompass', [Text.of("Not craftable. Place the Forge from the Engineer's Cache and feed it diamonds: when it has had enough it pushes out a Nature's Compass. Each member of your team gets one.")])
})

// Create's JEI page only shows the items for six steps of a sequenced assembly, so the longer ones list their build order here.
RecipeViewerEvents.addInformation('item', function (event) {
  event.add('thoughtworks:neural_circuit_advanced', [
    Text.of('Build order, on a Basic Neural Circuit:'),
    Text.of('1-2. Infused Alloy'),
    Text.of('3. Thought Crystal'),
    Text.of('4-5. Advanced Control Circuit'),
    Text.of('6-7. Synaptic Alloy Plate'),
    Text.of('8. Copper Circuit'),
    Text.of('9. Silicon'),
    Text.of('10. Press')
  ])
  event.add('ars_nouveau:relay', [
    Text.of('Build order, on a Brass Casing:'),
    Text.of('1. Source Gem Block'),
    Text.of('2. Electron Tube'),
    Text.of('3-7. Brass Sheet'),
    Text.of('8. Press')
  ])
})

// Forge results, boss drops and oil leftovers have no recipe, so JEI says where each one comes from.
RecipeViewerEvents.addInformation('item', function (event) {
  event.add('thoughtworks:cortex_create', [Text.of('Not craftable. The Forge makes it when Ring I finishes.')])
  event.add('thoughtworks:cortex_arcane', [Text.of('Not craftable. The Forge makes it when Ring II finishes.')])
  event.add('thoughtworks:sentinel_escapement', [Text.of('Dropped by the Rusted Sentinel. Its pedestal is in a chamber under an old headframe.')])
  event.add('thoughtworks:heartberry', [Text.of('Dropped by Thornback. Its pedestal stands in a forest or taiga.')])
  event.add('thoughtworks:source_bladder', [Text.of('Dropped by the Source Glutton. Its pedestal stands in a swamp.')])
  event.add('thoughtworks:fever_silk', [Text.of('Dropped by the Feverwomb. Her pedestal is underground, below a ladder shaft.')])
  event.add('thoughtworks:living_slag', [Text.of('Dropped by the Walking Crucible. Its pedestal stands on a black floor in the Nether.')])
  event.add('thoughtworks:rod_boss_core', [Text.of('Dropped by the Conductor. Its pedestal stands beside a pool in the Nether.')])
  event.add('thoughtworks:cortex_steel', [Text.of('Not craftable. The Forge makes it when Ring III finishes.')])
  event.add('thoughtworks:cortex_industrial', [Text.of('Not craftable. The Forge makes it when Ring IV finishes.')])
  event.add('thoughtworks:dynamo_coil', [Text.of('Dropped by the Dynamo, a chapter 4 boss. The Boss Compass IV finds it.')])
  event.add('thoughtworks:iron_fang', [Text.of('Dropped by Iron Jaw, a chapter 4 boss. The Boss Compass IV finds it.')])
  event.add('thoughtworks:tar_cake', [Text.of('Left over in the Settling Tower after it runs crude from an oil field.')])
})
