// Thoughtworks (2026-12-07): every chest and barrel is a Sophisticated Storage one, so hide the vanilla
// chest and barrel from JEI. A looted vanilla chest or barrel still converts 1:1 (01b_basics.js from_vanilla).
RecipeViewerEvents.removeEntries('item', function (event) {
  event.remove('minecraft:chest')
  event.remove('minecraft:barrel')
})

// Greyson (2026-12-07): keep removed things hidden. Unapproved duplication, non-FTB chunk loaders, ore finders.
RecipeViewerEvents.removeEntries('item', function (event) {
  ;['industrialforegoing:mob_duplicator', 'modern_industrialization:replicator', 'enderio:powered_spawner',
    'draconicevolution:stabilized_spawner', 'evilcraft:spirit_furnace', 'evilcraft:spirit_reanimator',
    'mob_grinding_utils:entity_spawner', 'mob_grinding_utils:spawner_upgrade_width', 'mob_grinding_utils:spawner_upgrade_height',
    'mysticalagriculture:soulium_spawner', 'oritech:spawner_controller_block', 'oritech:spawner_cage_block',
    'pneumaticcraft:pressurized_spawner', 'pneumaticcraft:spawner_extractor', 'pneumaticcraft:spawner_core',
    'ars_additions:source_spawner', 'reliquary:alkahestry_tome', 'reliquary:alkahestry_altar',
    'create_power_loader:empty_andesite_chunk_loader', 'create_power_loader:andesite_chunk_loader',
    'create_power_loader:empty_brass_chunk_loader', 'create_power_loader:brass_chunk_loader',
    'immersiveengineering:chunk_loader', 'ars_additions:ritual_chunk_loading', 'pneumaticcraft:chunkloader_upgrade',
    'mekanism:upgrade_anchor', 'ae2:spatial_anchor', 'mekanism:seismic_vibrator', 'mekanism:seismic_reader',
    'advancedperipherals:geo_scanner', 'justdirethings:upgrade_orescanner', 'justdirethings:upgrade_orexray',
    'occultism:divination_rod'].forEach(function (id) { event.remove(id) })
})
