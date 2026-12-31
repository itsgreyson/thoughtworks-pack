// Oritech ore ladder (Greyson 2026-12-09). Mekanism ore processing is gone (04c), so Oritech is the ONLY ore line.
// Greyson 04:51 UTC: ore stays at DOUBLING through ch5 (pulverizer: 1 ore -> 2 raw). The next rung opens at ch6, when Hostile
// Neural Networks makes ender pearls easy (Sheol Fire needs Enderic Compound, i.e. pearl dust).
//   ch3-5 (this file, RUNG2_OPEN = false): pulverizer ore -> 2 raw for every metal incl. silver. Refinery ore recipes are REMOVED
//         (the refinery block itself stays open: it makes fuel and oil for generators).
//   ch6 (flip RUNG2_OPEN to true when ch6 content lands): refinery raw -> clumps (x3 ingots per raw for 10 metals: iron, copper,
//         gold, nickel, platinum native; lead, tin, osmium, zinc raised to 3 clumps; silver raw -> 3 MI silver dust), dry centrifuge,
//         foundry. The water rung (x6) and the acid rung (x9) come back later: they stay removed below, and lava + enderic compound
//         makes only Sheol Fire until the acid chapter.
// KubeJS 7 / Rhino: var only.
var RUNG2_OPEN = false

ServerEvents.recipes(event => {
  // MI Forge Hammer ore/raw recipes (replay audit 2026-12-09): the hammer block is ungated and costs 5 iron ingots + a plate, and these
  // gave ore -> 2-3 raw, raw -> dust 3:4, copper ore -> 12 dust. That is a 3-4x ore line from ch0, so Oritech stays the only ore line.
  // Plate/rod/ring hammer recipes (01c_no_hand_tools) are not touched.
  event.remove({ type: 'modern_industrialization:forge_hammer', id: /^modern_industrialization:materials\/.*forge_hammer\/.*(ore_to_|raw_metal_to_)/ })
  // Uranium (replay audit 2026-12-09): Oritech pulverizer/grinder caps live in 04e_ore_caps.js (shortcut thread); this is only the Mekanism part.
  // Mekanism enriching gave raw 3 -> 4 dust; capped to 1:1 like every other metal.
  event.remove({ id: 'mekanism:processing/uranium/dust/from_raw_ore' })
  event.custom({ type: 'mekanism:enriching', input: { tag: 'c:raw_materials/uranium', count: 1 }, output: { id: 'mekanism:dust_uranium', count: 1 } })
    .id('mekanism:processing/uranium/dust/from_raw_ore')
  event.remove({ id: 'mekanism:processing/uranium/dust/from_raw_block' })
  event.custom({ type: 'mekanism:enriching', input: { tag: 'c:storage_blocks/raw_uranium', count: 1 }, output: { id: 'mekanism:dust_uranium', count: 9 } })
    .id('mekanism:processing/uranium/dust/from_raw_block')
  var sheol = { amount: 250, fluid: 'oritech:still_sheol_fire' }
  var lava = [{ amount: 100, fluid: 'minecraft:lava' }]

  // silver had only Immersive Engineering compat recipes (dead): give it the pulverizer and grinder rungs
  event.custom({
    type: 'oritech:pulverizer', ingredients: [{ tag: 'c:ores/silver' }],
    results: [{ count: 2, id: 'modern_industrialization:raw_silver' }], time: 100
  }).id('thoughtworks:oritech/pulverizer/silver_ore')
  event.custom({
    type: 'oritech:grinder', ingredients: [{ tag: 'c:ores/silver' }],
    results: [{ count: 2, id: 'modern_industrialization:raw_silver' }], time: 40
  }).id('thoughtworks:oritech/grinder/silver_ore')

  // water (x2 gems per clump) and acid (x3) centrifuge rungs wait for their chapters: removed in BOTH states (the early
  // return below used to skip this, leaving them live at ch3-5; found by the 2026-12-09 hunt).
  event.remove({ id: /^oritech:centrifuge\/fluid\/(compat\/[a-z_]+\/)?clump(acid)?\// })
  event.remove({ id: 'oritech:refinery/lavaalt' })

  if (!RUNG2_OPEN) {
    // no ore refining before ch6: raw ore -> clump is removed for every metal
    event.remove({ id: /^oritech:refinery\/(compat\/[a-z_]+\/)?rawsheol\// })
    return
  }

  var clumps = [
    { m: 'lead', rid: 'oritech:refinery/compat/mekanism/rawsheol/lead', out: 'mekanism:clump_lead', time: 80 },
    { m: 'tin', rid: 'oritech:refinery/compat/mekanism/rawsheol/tin', out: 'mekanism:clump_tin', time: 80 },
    { m: 'osmium', rid: 'oritech:refinery/compat/mekanism/rawsheol/osmium', out: 'mekanism:clump_osmium', time: 120 },
    { m: 'zinc', rid: 'oritech:refinery/compat/create/rawsheol/zinc', out: 'create:crushed_raw_zinc', time: 80 }
  ]
  clumps.forEach(function (c) {
    event.remove({ id: c.rid })
    event.custom({
      type: 'oritech:refinery', fluidInput: sheol, fluidOutputs: lava,
      ingredients: [{ tag: 'c:raw_materials/' + c.m }], results: [{ count: 3, id: c.out }], time: c.time
    }).id('thoughtworks:oritech/refinery/' + c.m)
  })
  event.custom({
    type: 'oritech:refinery', fluidInput: sheol, fluidOutputs: lava,
    ingredients: [{ tag: 'c:raw_materials/silver' }], results: [{ count: 3, id: 'modern_industrialization:silver_dust' }], time: 80
  }).id('thoughtworks:oritech/refinery/silver')
  event.custom({
    type: 'oritech:refinery', fluidInput: { fluid: 'minecraft:lava' }, ingredients: [{ item: 'oritech:enderic_compound' }],
    fluidOutputs: [{ amount: 250, fluid: 'oritech:still_sheol_fire' }, { amount: 100, fluid: 'oritech:still_strange_matter' }],
    results: [], time: 128
  }).id('thoughtworks:oritech/refinery/lava_enderic_no_acid')
})
