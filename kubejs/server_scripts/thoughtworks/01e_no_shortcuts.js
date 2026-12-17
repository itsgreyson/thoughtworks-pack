// Pack rules (Greyson, 2026-12-07): no progression skipping.
// 1. Chunk loading only through FTB Chunks (force-load claims). Every other mod's chunk loader is removed.
// 2. No ore finders or X-ray. Oil finders stay (Immersive Petroleum survey, PneumaticCraft seismic sensor: they find
//    fluid reservoirs the progression needs, not ores). (Occultism, with its divination rod and
//    Dimensional Mineshaft, was dropped from the pack 2026-12-10.)
ServerEvents.recipes(event => {
  var gone = [
    // chunk loaders
    'ars_additions:ritual_chunk_loading',
    'pneumaticcraft:chunkloader_upgrade',
    'mekanism:upgrade_anchor',
    'ae2:spatial_anchor',
    // ore finders / X-ray
    'mekanism:seismic_vibrator', 'mekanism:seismic_reader',
    'advancedperipherals:geo_scanner',
    'justdirethings:upgrade_orescanner', 'justdirethings:upgrade_orexray',
    // review H5 (2026-12-07): leftovers
    'mekanism:dimensional_stabilizer', 'advancedperipherals:chunk_controller',
    'ars_nouveau:ritual_scrying', 'ars_nouveau:scryer_scroll',
    // no recipe today (hill-chest loot only, overridden); removed by output too in case an update adds one
    'twilightforest:ore_magnet', 'twilightforest:ore_meter'
  ]
  gone.forEach(id => event.remove({ output: id }))
  // custom recipe types: also remove by id in case the output filter can't read them
  event.remove({ id: 'ars_nouveau:ritual_scrying' })
  // Twilight Forest ore magnet / ore meter have no recipe; they come from hill chests, overridden in
  // kubejs/data/twilightforest/loot_table/hill_1..3.json
})
