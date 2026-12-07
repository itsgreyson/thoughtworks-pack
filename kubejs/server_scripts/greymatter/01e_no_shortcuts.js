// Pack rules (Greyson, 2026-12-07): no progression skipping.
// 1. Chunk loading only through FTB Chunks (force-load claims). Every other mod's chunk loader is removed.
// 2. No ore finders or X-ray. Oil finders stay (Immersive Petroleum survey, PneumaticCraft seismic sensor: they find
//    fluid reservoirs the progression needs, not ores). Occultism's divination rod stays for now (its progression uses it).
ServerEvents.recipes(event => {
  var gone = [
    // chunk loaders
    'create_power_loader:empty_andesite_chunk_loader', 'create_power_loader:andesite_chunk_loader',
    'create_power_loader:empty_brass_chunk_loader', 'create_power_loader:brass_chunk_loader',
    'immersiveengineering:chunk_loader',
    'ars_additions:ritual_chunk_loading',
    'pneumaticcraft:chunkloader_upgrade',
    'mekanism:upgrade_anchor',
    'ae2:spatial_anchor',
    // ore finders / X-ray
    'mekanism:seismic_vibrator', 'mekanism:seismic_reader',
    'advancedperipherals:geo_scanner',
    'justdirethings:upgrade_orescanner', 'justdirethings:upgrade_orexray'
  ]
  gone.forEach(id => event.remove({ output: id }))
})
