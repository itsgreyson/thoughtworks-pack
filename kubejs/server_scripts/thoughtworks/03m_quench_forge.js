// Brann's Quench Forge (ch3 multiblock, DESIGN_MULTIBLOCKS_EARLY.md): the only maker of Steel Frames (ch3 tier part,
// DESIGN_DEPTH.md spine) and of Forge Ring III. Runs on FE (energy input hatch) + water (fluid input hatch).
// Machine: kubejs/data/thoughtworks/machines/quench_forge.json. Owns thoughtworks:steel_frame and forge_ring_03.
// Design lane file; chapter tokens (neural dust, synaptic alloy, basic circuit) live in balance's 03 script.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch03/' + n
  if (!Platform.isLoaded('modular_machinery_reborn')) return
  var SIN = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { item: id }, count: n } })
  var STAG = (tag, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { tag: tag }, count: n } })
  var SOUT = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'output', sized_ingredient: { ingredient: { item: id }, count: n } })
  // JEI layout: MMR draws every requirement at (0,0) unless it has a "position", so give items and fluids their own slots.
  var mmrCustom = function (ev, o) {
    var n = 0, f = 0, rows = 0, rs = o.requirements
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i]
      if (r.type == 'modular_machinery_reborn:item' && r.mode == 'input') { r.position = { x: (n % 4) * 18, y: Math.floor(n / 4) * 18 }; n++ }
      else if (r.type == 'modular_machinery_reborn:item' && r.mode == 'output') { r.position = { x: 110, y: 8 } }
    }
    rows = Math.ceil(n / 4)
    for (var j = 0; j < rs.length; j++) {
      if (rs[j].type == 'modular_machinery_reborn:fluid') { rs[j].position = { x: f * 18, y: rows * 18 + 4 }; f++ }
    }
    return ev.custom(o)
  }
  var FE = n => ({ type: 'modular_machinery_reborn:energy_per_tick', mode: 'input', amount: n })
  var WATER = n => ({ type: 'modular_machinery_reborn:fluid', mode: 'input', fluid: { tag: 'minecraft:water', amount: n } })

  // Controller: plain parts only, no sketch in the recipe (Greyson 2026-12-08: players throw sketches away).
  event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:quench_forge"]'),
    ['PKP', 'BHB', 'PCP'],
    { P: '#c:plates/steel', K: '#c:plates/steel', B: 'immersiveengineering:blastbrick', H: 'immersiveengineering:heavy_engineering', C: 'immersiveengineering:component_steel' }
  ).id(ID('quench_forge_controller'))
  // Energy input hatch without modularium (it needs glowstone): an IE LV capacitor in steel. 8,192 FE buffer, 512 FE/t.
  event.shaped('modular_machinery_reborn:energyinputhatch_normal', [' W ', 'PCP', ' S '],
    { W: 'immersiveengineering:coil_lv', P: '#c:plates/steel', C: 'immersiveengineering:capacitor_lv', S: 'immersiveengineering:sheetmetal_steel' }).id(ID('energy_hatch'))

  // Steel Frame: 4 plates + 4 rods + a steel component + a synaptic plate, quenched. 20 s, 128 FE/t, 250 mB water.
  mmrCustom(event, {
    type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:quench_forge', time: 400,
    requirements: [STAG('c:plates/steel', 4), STAG('c:rods/steel', 4), SIN('immersiveengineering:component_steel', 1),
      SIN('thoughtworks:synaptic_alloy_plate', 1), FE(128), WATER(250), SOUT('thoughtworks:steel_frame', 1)]
  }).id(ID('steel_frame'))

  // Forge Ring III: 8 Steel Frames (spine, ~70 steel; balance 2026-12-07), 2 Basic Neural Circuits (Create sequenced assembly), 1 Thought Crystal
  // (ch2 Source Still: the older-chapter method), Forbidden and Arcanus arcane crystal dust + Botania manasteel (ch3
  // magic). 60 s, 256 FE/t, 1,000 mB water. Without Botania the manasteel is left out.
  var ring = [SIN('thoughtworks:steel_frame', 8), SIN('thoughtworks:neural_circuit_basic', 2), SIN('thoughtworks:thought_crystal', 1),
    SIN('forbidden_arcanus:arcane_crystal_dust', 4)]
  if (Platform.isLoaded('botania')) ring.push(SIN('botania:manasteel_ingot', 4))
  ring.push(FE(256), WATER(1000), SOUT('thoughtworks:forge_ring_03', 1))
  mmrCustom(event, { type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:quench_forge', time: 1200, requirements: ring })
    .id(ID('forge_ring_03'))
})
