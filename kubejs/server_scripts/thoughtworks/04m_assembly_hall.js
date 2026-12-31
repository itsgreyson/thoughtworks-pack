// Gideon's Assembly Hall (ch4 multiblock, DESIGN_MULTIBLOCKS_EARLY.md): the only maker of Industrial Cores (ch4 tier
// part, built from Steel Frames: DESIGN_DEPTH.md spine) and of Forge Ring IV. Runs on FE.
// Machine: kubejs/data/thoughtworks/machines/assembly_hall.json. Owns thoughtworks:industrial_core and forge_ring_04.
// Design lane file; the chapter tokens (advanced circuit etc.) live in balance's 04 script.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch04/' + n
  if (!Platform.isLoaded('modular_machinery_reborn')) return
  var SIN = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { item: id }, count: n } })
  var SOUT = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'output', sized_ingredient: { ingredient: { item: id }, count: n } })
  // JEI layout: MMR draws every requirement at (0,0) unless it has a "position", so give items, fluids, energy and source their own slots.
  var mmrCustom = function (ev, o) {
    var n = 0, f = 0, rows = 0, rs = o.requirements
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i]
      if (r.type == 'modular_machinery_reborn:item' && r.mode == 'input') { r.position = { x: (n % 4) * 18, y: Math.floor(n / 4) * 18 }; n++ }
      else if (r.type == 'modular_machinery_reborn:item' && r.mode == 'output') { r.position = { x: 110, y: 8 } }
    }
    rows = Math.ceil(n / 4)
    for (var j = 0; j < rs.length; j++) {
      if (/:(fluid|energy_per_tick|source)$/.test(rs[j].type)) { rs[j].position = { x: f * 18, y: rows * 18 + 4 }; f++ }
    }
    return ev.custom(o)
  }
  var FE = n => ({ type: 'modular_machinery_reborn:energy_per_tick', mode: 'input', amount: n })

  // Controller: plain parts + a Steel Frame, no sketch in the recipe (Greyson 2026-12-08) (each machine is built from
  // the tier part before it).
  if (false) event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:assembly_hall"]'),
    ['PKP', 'CHC', 'PFP'],
    { P: 'mekanism:steel_casing', K: 'mekanism:steel_casing', C: 'thoughtworks:neural_circuit_basic', H: 'oritech:machine_plating_block', F: 'thoughtworks:steel_frame' }
  ).id(ID('assembly_hall_controller'))

  // Industrial Core: 2 Steel Frames + an Advanced Neural Circuit + infused alloy + an Oritech motor + Create New Age copper circuits.
  // 30 s, 512 FE/t (a normal energy hatch's full rate).
  // Drive Unit (longer round): an Oritech motor built up on a Create line
  var INC = 'thoughtworks:incomplete_drive_unit'
  var DEP = i => ({ type: 'create:deploying', ingredients: [{ item: INC }, { item: i }], results: [{ id: INC }] })
  event.custom({
    type: 'create:sequenced_assembly', ingredient: { item: 'oritech:motor' }, loops: 1,
    results: [{ id: 'thoughtworks:drive_unit' }], transitional_item: { id: INC },
    sequence: [DEP('mekanism:alloy_infused'), DEP('thoughtworks:tempered_plate'), DEP('thoughtworks:neural_circuit_basic'),
      { type: 'create:pressing', ingredients: [{ item: INC }], results: [{ id: INC }] }]
  }).id(ID('drive_unit'))

  mmrCustom(event, {
    type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:assembly_hall', time: 600,
    requirements: [SIN('thoughtworks:steel_frame', 2), SIN('thoughtworks:neural_circuit_advanced', 1), SIN('mekanism:alloy_infused', 4),
      SIN('thoughtworks:drive_unit', 2), SIN('create_new_age:copper_circuit', 2), FE(512), SOUT('thoughtworks:industrial_core', 1)]
  }).id(ID('industrial_core'))

  // Forge Ring IV: 8 Industrial Cores (spine, 16 frames; balance 2026-12-07), 2 Advanced Neural Circuits, 4 synaptic alloy plates (ch3, older method),
  // Forbidden and Arcanus deorum ingots + Iron's uncommon ink (ch4 magic; Occultism was dropped 2026-12-10) + 4 Hexerei infused fabric (the ch1 brewing method, reused:
  // Greyson 2026-12-10). 120 s, 512 FE/t.
  mmrCustom(event, {
    type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:assembly_hall', time: 2400,
    requirements: [SIN('thoughtworks:industrial_core', 16), SIN('thoughtworks:neural_circuit_advanced', 2), SIN('thoughtworks:synaptic_alloy_plate', 4),
      SIN('forbidden_arcanus:deorum_ingot', 4), SIN('irons_spellbooks:uncommon_ink', 1), SIN('hexerei:infused_fabric', 4), FE(512), SOUT('thoughtworks:forge_ring_04', 1)]
  }).id(ID('forge_ring_04'))
})
