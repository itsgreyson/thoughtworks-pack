// Gideon's Assembly Hall (ch4 multiblock, DESIGN_MULTIBLOCKS_EARLY.md): the only maker of Industrial Cores (ch4 tier
// part, built from Steel Frames: DESIGN_DEPTH.md spine) and of Forge Ring IV. Runs on FE.
// Machine: kubejs/data/thoughtworks/machines/assembly_hall.json. Owns thoughtworks:industrial_core and forge_ring_04.
// Design lane file; the chapter tokens (advanced circuit etc.) live in balance's 04 script.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch04/' + n
  if (!Platform.isLoaded('modular_machinery_reborn')) return
  var SIN = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { item: id }, count: n } })
  var SOUT = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'output', sized_ingredient: { ingredient: { item: id }, count: n } })
  var FE = n => ({ type: 'modular_machinery_reborn:energy_per_tick', mode: 'input', amount: n })

  // Controller: Gideon's sketch (ch4 outpost: train ruins / merchant camp) + a Steel Frame (each machine is built from
  // the tier part before it).
  event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:assembly_hall"]'),
    ['PKP', 'CHC', 'PFP'],
    { P: 'mekanism:steel_casing', K: 'thoughtworks:sketch_assembly_hall', C: 'thoughtworks:neural_circuit_basic', H: 'immersiveengineering:rs_engineering', F: 'thoughtworks:steel_frame' }
  ).keepIngredient('thoughtworks:sketch_assembly_hall').id(ID('assembly_hall_controller'))

  // Industrial Core: 2 Steel Frames + an Advanced Neural Circuit + infused alloy + an Oritech motor + MI analog circuits.
  // 30 s, 512 FE/t (a normal energy hatch's full rate).
  event.custom({
    type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:assembly_hall', time: 600,
    requirements: [SIN('thoughtworks:steel_frame', 2), SIN('thoughtworks:neural_circuit_advanced', 1), SIN('mekanism:alloy_infused', 4),
      SIN('oritech:motor', 1), SIN('modern_industrialization:analog_circuit', 2), FE(512), SOUT('thoughtworks:industrial_core', 1)]
  }).id(ID('industrial_core'))

  // Forge Ring IV: 8 Industrial Cores (spine, 16 frames; balance 2026-12-07), 2 Advanced Neural Circuits, 4 synaptic alloy plates (ch3, older method),
  // Occultism spirit attuned gems + Iron's uncommon ink (ch4 magic). 120 s, 512 FE/t.
  event.custom({
    type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:assembly_hall', time: 2400,
    requirements: [SIN('thoughtworks:industrial_core', 8), SIN('thoughtworks:neural_circuit_advanced', 2), SIN('thoughtworks:synaptic_alloy_plate', 4),
      SIN('occultism:spirit_attuned_gem', 2), SIN('irons_spellbooks:uncommon_ink', 1), FE(512), SOUT('thoughtworks:forge_ring_04', 1)]
  }).id(ID('forge_ring_04'))
})
