// Boss Compass (Greyson 2026-12-25): one per chapter, each from a plain compass and that chapter's own parts, by Create
// sequenced assembly. Never an earlier Boss Compass: it is used up when the boss is called at its pedestal.
// Needs core's thoughtworks:boss_compass_N. Nothing here may use a boss drop or a later chapter's part.
ServerEvents.recipes(event => {
  if (!Item.exists('thoughtworks:boss_compass_1')) return
  var tier = (n, parts, loops) => {
    var inc = 'thoughtworks:incomplete_boss_compass_' + n
    var sequence = parts.map(p => ({ type: 'create:deploying', ingredients: [{ item: inc }, { item: p }], results: [{ id: inc }] }))
    sequence.push({ type: 'create:pressing', ingredients: [{ item: inc }], results: [{ id: inc }] })
    event.custom({
      type: 'create:sequenced_assembly', ingredient: { item: 'minecraft:compass' }, transitional_item: { id: inc },
      sequence: sequence, loops: loops, results: [{ id: 'thoughtworks:boss_compass_' + n }]
    }).id('thoughtworks:boss_compass_' + n)
  }
  // ch1: 3 precision mechanisms, 3 brass sheets, 3 electron tubes, 3 infused fabric
  tier(1, ['create:brass_sheet', 'create:precision_mechanism', 'create:electron_tube', 'hexerei:infused_fabric'], 3)
  // ch2: Thought Crystals from the Source Still, electric motors, bronze
  tier(2, ['thoughtworks:thought_crystal', 'createaddition:electric_motor', 'steampowered:bronze_sheet'], 2)
  // ch3: steel-age circuits, and Blaze Powder from the Nether
  tier(3, ['thoughtworks:neural_circuit_basic', 'thoughtworks:synaptic_alloy_plate', 'oritech:magnetic_coil', 'minecraft:blaze_powder'], 2)
  // ch4: advanced neural circuits
  tier(4, ['thoughtworks:neural_circuit_advanced', 'mekanism:advanced_control_circuit', 'minecraft:ender_pearl'], 2)
})
