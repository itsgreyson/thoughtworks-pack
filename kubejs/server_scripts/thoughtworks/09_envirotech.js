// Environmental Tech Legacy gating (MOD_CANDIDATES.md "Environmental Tech: which build", Greyson approved 2026-12-07).
// Controllers take the previous chapter's cortex (one repeated slot swapped for it):
//   Solar Array T1 = ch4 (Basic Neural Circuit, Greyson 2026-12-07: a clean option when Mekanism and pollution
//   start); Lightning Rod T1 = ch9 (Lunar Cortex). Solar T2 = ch8 (see below). Solar/Lightning T2+ otherwise need void-miner crystals, so they
//   follow the miner gates with no token: T2-3 ch10 (erodium T1+, kyronite T2+), T4-5 ch12 (pladium T3+, ionite T4+), T6 ch14 (aethium T5+); void ore/resource/botanic miners T1-2 = ch10 (Power Cortex),
//   T3-4 = ch12 (Living Cortex), T5-6 = ch14 (Draconic Cortex); Nanobot Beacons (personal + ranged, so reach/haste/
//   regen/saturation) = ch12; the creative_flight modifier = ch14. Higher solar/lightning tiers need void-miner crystals.
// Void ore miner: no Draconium (ch13 / Replication niche), Iesnium (Occultism), Malum soulstone/blazing quartz,
//   charged certus, soulium. Ancient debris is already T4+ and uranium/yellorite T1 (ch10 > ch9), so no re-weights.
// Fever: solar and lightning are clean power and void miners burn nothing, so no fever entries.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('envirotech_legacy')) return
  // ch4
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_solar/solar_array_cont_1' })
  event.shaped('envirotech_legacy:solar_cont_1', ["TZT", "CBC", "TCT"], { T: '#c:storage_blocks/litherite', C: '#c:storage_blocks/lapis', B: '#envirotech_legacy:solar_cells', Z: 'thoughtworks:neural_circuit_basic' }).id('thoughtworks:envirotech/solar_array_cont_1')
  // ch9
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_lightning/lightning_cont_1' })
  event.shaped('envirotech_legacy:lightning_cont_1', ["CZC", "TRT", "TIT"], { R: 'envirotech_legacy:lightning_rod_insulated', T: '#c:storage_blocks/litherite', I: '#c:storage_blocks/iron', C: 'envirotech_legacy:interconnect', Z: 'thoughtworks:cortex_lunar' }).keepIngredient('thoughtworks:cortex_lunar').id('thoughtworks:envirotech/lightning_cont_1')
  // RFTools is gone: its dimensional shards no longer exist, so these void ore miner recipes are dead
  ;['nether', 'overworld', 'end'].forEach(d => event.remove({ id: 'envirotech_legacy:envirotech_legacy/void_ore_miner/rftoolsbase_dimensionalshard_' + d }))
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_1' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_1', ["TDT", "ZdT", "ILI"], { T: '#c:storage_blocks/litherite', D: '#c:storage_blocks/diamond', d: 'envirotech_legacy:diode', L: '#envirotech_legacy:laser_lenses', I: 'envirotech_legacy:interconnect', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_ore_miner_cont_1')
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_2' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_2', ["TDT", "ZvT", "TLT"], { T: '#c:storage_blocks/erodium', D: '#c:storage_blocks/diamond', v: 'envirotech_legacy:void_ore_miner_cont_1', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_ore_miner_cont_2')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_3' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_3', ["TDT", "ZvT", "TLT"], { T: '#c:storage_blocks/kyronite', D: '#c:storage_blocks/diamond', v: 'envirotech_legacy:void_ore_miner_cont_2', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_ore_miner_cont_3')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_4' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_4', ["TDT", "ZvT", "TLT"], { T: '#c:storage_blocks/pladium', D: '#c:storage_blocks/diamond', v: 'envirotech_legacy:void_ore_miner_cont_3', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_ore_miner_cont_4')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_5' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_5', ["TDT", "ZvT", "TLT"], { T: '#c:storage_blocks/ionite', D: '#c:storage_blocks/diamond', v: 'envirotech_legacy:void_ore_miner_cont_4', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_ore_miner_cont_5')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_ore/void_ore_miner_cont_6' })
  event.shaped('envirotech_legacy:void_ore_miner_cont_6', ["TDT", "ZvT", "TLT"], { T: '#c:storage_blocks/aethium', D: '#c:storage_blocks/diamond', v: 'envirotech_legacy:void_ore_miner_cont_5', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_ore_miner_cont_6')
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_1' })
  event.shaped('envirotech_legacy:void_res_miner_cont_1', ["TOT", "ZdT", "ILI"], { T: '#c:storage_blocks/litherite', O: '#c:obsidians', d: 'envirotech_legacy:diode', L: '#envirotech_legacy:laser_lenses', I: 'envirotech_legacy:interconnect', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_res_miner_cont_1')
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_2' })
  event.shaped('envirotech_legacy:void_res_miner_cont_2', ["TOT", "ZvT", "TLT"], { T: '#c:storage_blocks/erodium', O: '#c:obsidians', v: 'envirotech_legacy:void_res_miner_cont_1', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_res_miner_cont_2')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_3' })
  event.shaped('envirotech_legacy:void_res_miner_cont_3', ["TOT", "ZvT", "TLT"], { T: '#c:storage_blocks/kyronite', O: '#c:obsidians', v: 'envirotech_legacy:void_res_miner_cont_2', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_res_miner_cont_3')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_4' })
  event.shaped('envirotech_legacy:void_res_miner_cont_4', ["TOT", "ZvT", "TLT"], { T: '#c:storage_blocks/pladium', O: '#c:obsidians', v: 'envirotech_legacy:void_res_miner_cont_3', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_res_miner_cont_4')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_5' })
  event.shaped('envirotech_legacy:void_res_miner_cont_5', ["TOT", "ZvT", "TLT"], { T: '#c:storage_blocks/ionite', O: '#c:obsidians', v: 'envirotech_legacy:void_res_miner_cont_4', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_res_miner_cont_5')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_resource/void_res_miner_cont_6' })
  event.shaped('envirotech_legacy:void_res_miner_cont_6', ["TOT", "ZvT", "TLT"], { T: '#c:storage_blocks/aethium', O: '#c:obsidians', v: 'envirotech_legacy:void_res_miner_cont_5', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_res_miner_cont_6')
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_1' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_1', ["TCT", "ZdT", "ILI"], { T: '#c:storage_blocks/litherite', C: 'minecraft:chorus_flower', d: 'envirotech_legacy:diode', L: '#envirotech_legacy:laser_lenses', I: 'envirotech_legacy:interconnect', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_botanic_miner_cont_1')
  // ch10
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_2' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_2', ["TCT", "ZvT", "TLT"], { T: '#c:storage_blocks/erodium', C: 'minecraft:chorus_flower', v: 'envirotech_legacy:void_botanic_miner_cont_1', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_power' }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:envirotech/void_botanic_miner_cont_2')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_3' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_3', ["TCT", "ZvT", "TLT"], { T: '#c:storage_blocks/kyronite', C: 'minecraft:chorus_flower', v: 'envirotech_legacy:void_botanic_miner_cont_2', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_botanic_miner_cont_3')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_4' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_4', ["TCT", "ZvT", "TLT"], { T: '#c:storage_blocks/pladium', C: 'minecraft:chorus_flower', v: 'envirotech_legacy:void_botanic_miner_cont_3', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/void_botanic_miner_cont_4')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_5' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_5', ["TCT", "ZvT", "TLT"], { T: '#c:storage_blocks/ionite', C: 'minecraft:chorus_flower', v: 'envirotech_legacy:void_botanic_miner_cont_4', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_botanic_miner_cont_5')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_void/m_botanic/void_botanic_miner_cont_6' })
  event.shaped('envirotech_legacy:void_botanic_miner_cont_6', ["TCT", "ZvT", "TLT"], { T: '#c:storage_blocks/aethium', C: 'minecraft:chorus_flower', v: 'envirotech_legacy:void_botanic_miner_cont_5', L: '#envirotech_legacy:laser_lenses', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/void_botanic_miner_cont_6')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_1' })
  event.shaped('envirotech_legacy:nano_cont_personal_1', ["TMT", "ZCT", "INI"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', I: 'envirotech_legacy:interconnect', T: '#c:storage_blocks/litherite', C: 'envirotech_legacy:nano_cont_ranged_1', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_1')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_1' })
  event.shaped('envirotech_legacy:nano_cont_ranged_1', ["TMT", "ZCT", "INI"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', I: 'envirotech_legacy:interconnect', T: '#c:storage_blocks/litherite', C: 'minecraft:beacon', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_1')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_2' })
  event.shaped('envirotech_legacy:nano_cont_personal_2', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/erodium', C: 'envirotech_legacy:nano_cont_personal_1', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_2')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_2' })
  event.shaped('envirotech_legacy:nano_cont_ranged_2', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/erodium', C: 'envirotech_legacy:nano_cont_ranged_1', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_2')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_3' })
  event.shaped('envirotech_legacy:nano_cont_personal_3', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/kyronite', C: 'envirotech_legacy:nano_cont_personal_2', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_3')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_3' })
  event.shaped('envirotech_legacy:nano_cont_ranged_3', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/kyronite', C: 'envirotech_legacy:nano_cont_ranged_2', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_3')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_4' })
  event.shaped('envirotech_legacy:nano_cont_personal_4', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/pladium', C: 'envirotech_legacy:nano_cont_personal_3', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_4')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_4' })
  event.shaped('envirotech_legacy:nano_cont_ranged_4', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/pladium', C: 'envirotech_legacy:nano_cont_ranged_3', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_4')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_5' })
  event.shaped('envirotech_legacy:nano_cont_personal_5', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/ionite', C: 'envirotech_legacy:nano_cont_personal_4', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_5')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_5' })
  event.shaped('envirotech_legacy:nano_cont_ranged_5', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/ionite', C: 'envirotech_legacy:nano_cont_ranged_4', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_5')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_personal/nano_cont_personal_6' })
  event.shaped('envirotech_legacy:nano_cont_personal_6', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/aethium', C: 'envirotech_legacy:nano_cont_personal_5', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_personal_6')
  // ch12
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/m_ranged/nano_cont_ranged_6' })
  event.shaped('envirotech_legacy:nano_cont_ranged_6', ["TZT", "TCT", "MNM"], { N: 'envirotech_legacy:modifier_null', M: '#c:storage_blocks/mica', T: '#c:storage_blocks/aethium', C: 'envirotech_legacy:nano_cont_ranged_5', Z: 'thoughtworks:cortex_life' }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:envirotech/nano_cont_ranged_6')
  // ch14
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_nanobot/modifier_creative_flight' })
  event.shaped('envirotech_legacy:modifier_creative_flight', ["STS", "ZNM", "OLO"], { T: '#c:gems/ionite', O: '#c:leathers', S: 'minecraft:elytra', M: '#c:storage_blocks/mica', N: 'envirotech_legacy:modifier_null', L: '#c:gems/lonsdaleite', Z: 'thoughtworks:cortex_draconic' }).keepIngredient('thoughtworks:cortex_draconic').id('thoughtworks:envirotech/modifier_creative_flight')
  // Solar Array T2 at ch8 (was ch7; moved with Powah Spirited, 2026-12-10): no void-miner erodium. The T2 cell takes Powah Spirited crystals,
  // the controller takes Twilight ironwood + Aether zanite blocks and a Beyond Cortex (ch7 token), and the tier-2
  // structure frame takes zanite. Lightning T2 still needs erodium blocks (ch10); void miner T2 keeps its ch10 cortex.
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_solar/solar_cell_erodium' })
  event.shaped('envirotech_legacy:solar_cell_erodium', ['ttt', 'scs'], {
    t: 'powah:crystal_spirited', s: 'envirotech_legacy:photovoltaic_cell', c: 'envirotech_legacy:solar_cell_litherite'
  }).id('thoughtworks:envirotech/solar_cell_erodium')
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_solar/solar_array_cont_2' })
  event.shaped('envirotech_legacy:solar_cont_2', ['ICA', 'CBC', 'AZI'], {
    I: 'twilightforest:ironwood_block', A: 'aether:zanite_block', C: 'envirotech_legacy:solar_cell_erodium',
    B: 'envirotech_legacy:solar_cont_1', Z: 'thoughtworks:cortex_beyond'
  }).keepIngredient('thoughtworks:cortex_beyond').id('thoughtworks:envirotech/solar_array_cont_2')
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_components/m_structureframe/structure_frame_2' })
  event.shaped('envirotech_legacy:structure_frame_2', [' a ', 'tBt', ' b '], {
    a: '#c:ingots/gold', b: '#c:gems/lapis', t: 'aether:zanite_gemstone', B: 'envirotech_legacy:structure_frame_1'
  }).id('thoughtworks:envirotech/structure_frame_2')
  // Fit the pack's recipe rules (Greyson 2026-12-07): parts come from more than one crafting method.
  // Photovoltaic cell: Create's polished rose quartz (sandpaper) instead of plain quartz. T1 solar cell: a Mekanism
  // basic control circuit (Metallurgic Infuser) instead of redstone dust. Controllers already use storage blocks
  // (the scaling rule); frames, connectors and panels are bulk building parts, so they stay as the mod has them.
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_solar/photovoltaic_cell' })
  event.shaped('envirotech_legacy:photovoltaic_cell', [' l ', 'lql', ' l '], {
    l: '#c:gems/lapis', q: 'create:polished_rose_quartz'
  }).id('thoughtworks:envirotech/photovoltaic_cell')
  event.remove({ id: 'envirotech_legacy:m_multiblocks/m_solar/solar_cell_litherite' })
  event.shaped('envirotech_legacy:solar_cell_litherite', ['ttt', 'sss', 'rir'], {
    t: '#c:gems/litherite', s: 'envirotech_legacy:photovoltaic_cell', i: 'envirotech_legacy:interconnect',
    r: 'mekanism:basic_control_circuit'
  }).id('thoughtworks:envirotech/solar_cell_litherite')
  ;['draconicevolution_deepslate_draconium_ore', 'draconicevolution_end_draconium_ore', 'draconicevolution_nether_draconium_ore', 'draconicevolution_overworld_draconium_ore', 'iesnium', 'malum_blazing_quartz_ore', 'malum_deepslate_soulstone_ore', 'malum_soulstone_ore', 'charged_certus_quartz', 'soulium'].forEach(function (r) {
    event.remove({ id: 'envirotech_legacy:envirotech_legacy/void_ore_miner/' + r })
  })
})
