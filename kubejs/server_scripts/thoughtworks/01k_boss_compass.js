// Boss Compass (Greyson 2026-12-25): one per chapter, each built on the one before with Create sequenced assembly.
// Needs core's thoughtworks:boss_compass_N. Nothing here may use a boss drop or a later chapter's part.
ServerEvents.recipes(event => {
  if (!Item.exists('thoughtworks:boss_compass_1')) return
  var tier = (n, base, parts, loops) => {
    var inc = 'thoughtworks:incomplete_boss_compass_' + n
    var sequence = parts.map(p => ({ type: 'create:deploying', ingredients: [{ item: inc }, { item: p }], results: [{ id: inc }] }))
    sequence.push({ type: 'create:pressing', ingredients: [{ item: inc }], results: [{ id: inc }] })
    event.custom({
      type: 'create:sequenced_assembly', ingredient: { item: base }, transitional_item: { id: inc },
      sequence: sequence, loops: loops, results: [{ id: 'thoughtworks:boss_compass_' + n }]
    }).id('thoughtworks:boss_compass_' + n)
  }
  // ch1: 3 precision mechanisms, 3 brass sheets, 3 electron tubes, 3 infused fabric
  tier(1, 'minecraft:compass', ['create:brass_sheet', 'create:precision_mechanism', 'create:electron_tube', 'hexerei:infused_fabric'], 3)
  // ch2: Thought Crystals from the Source Still, electric motors, bronze
  tier(2, 'thoughtworks:boss_compass_1', ['thoughtworks:thought_crystal', 'createaddition:electric_motor', 'steampowered:bronze_sheet'], 2)
  // ch3: steel-age circuits, and Blaze Powder from the Nether
  tier(3, 'thoughtworks:boss_compass_2', ['thoughtworks:neural_circuit_basic', 'thoughtworks:synaptic_alloy_plate', 'oritech:magnetic_coil', 'minecraft:blaze_powder'], 2)
  // ch4: advanced neural circuits
  tier(4, 'thoughtworks:boss_compass_3', ['thoughtworks:neural_circuit_advanced', 'mekanism:advanced_control_circuit', 'minecraft:ender_pearl'], 2)
})
