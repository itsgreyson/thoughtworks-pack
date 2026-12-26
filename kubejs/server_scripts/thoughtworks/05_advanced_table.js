// Thoughtworks ch3-4: key recipes moved onto the Extended Crafting Advanced table (5x5), Greyson 2026-12-08.
// The Advanced table opens ch3 (placement_gate/extendedcrafting.json). Each old 3x3 recipe is removed by its own id
// (those ids are made in 03_/03m_/04_/04m_*.js, which run before this file) and re-added at about 2-3x the materials.
// Tables make machines, upgrades and parts, never circuits (DESIGN.md). Chapter cortexes cannot be keys here:
// event.custom has no keepIngredient, so the chapter's circuit and parts carry the gate instead.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('extendedcrafting')) return
  var ing = x => (x.charAt(0) == '#' ? { tag: x.substring(1) } : { item: x })
  function tbl(oldId, newId, pattern, key, result, count, comps) {
    event.remove({ id: oldId })
    var k = {}
    Object.keys(key).forEach(c => { k[c] = ing(key[c]) })
    var res = { id: result, count: count || 1 }
    if (comps) res.components = comps
    event.custom({ type: 'extendedcrafting:shaped_table', pattern: pattern, key: k, result: res }).id(newId)
  }
  var A3 = 'thoughtworks:ch03/'
  var A4 = 'thoughtworks:ch04/'

  // ---------------------------------------------------------------- ch3
  tbl(A3 + 'quench_forge_controller', A3 + 'adv_quench_forge_controller',
    ['PPPPP', 'BBHBB', 'PCCCP', 'BBHBB', 'PPPPP'],
    { P: '#c:plates/steel', B: 'minecraft:nether_bricks', H: 'oritech:machine_frame_block', C: 'oritech:magnetic_coil' },
    'modular_machinery_reborn:controller', 1, { 'modular_machinery_reborn:machine': 'thoughtworks:quench_forge' })

  // The press comes before the Forge and needs no Steel Frames.
  tbl(A3 + 'steel_press_controller', A3 + 'adv_steel_press_controller',
    ['PPPPP', 'D   D', 'DCHCD', 'D   D', 'PPPPP'],
    { P: '#c:plates/steel', D: 'minecraft:polished_deepslate', H: 'oritech:machine_frame_block', C: 'oritech:magnetic_coil' },
    'modular_machinery_reborn:controller', 1, { 'modular_machinery_reborn:machine': 'thoughtworks:steel_press' })

  tbl(A3 + 'octadic_capacitor', A3 + 'adv_octadic_capacitor',
    ['  I  ', 'ICNCI', 'P   P', 'ICNCI', '  I  '],
    { I: '#c:ingots/vibrant_alloy', C: 'enderio:double_layer_capacitor', N: 'thoughtworks:neural_circuit_basic', P: 'create:precision_mechanism' },
    'enderio:octadic_capacitor', 1)

  // ---------------------------------------------------------------- ch4
  tbl(A4 + 'assembly_hall_controller', A4 + 'adv_assembly_hall_controller',
    ['PPKPP', 'H C H', 'PPFPP', 'H C H', 'PPPPP'],
    { P: '#c:plates/steel', K: 'mekanism:steel_casing', C: 'thoughtworks:neural_circuit_basic', H: 'oritech:machine_plating_block', F: 'thoughtworks:steel_frame' },
    'modular_machinery_reborn:controller', 1, { 'modular_machinery_reborn:machine': 'thoughtworks:assembly_hall' })

  tbl(A4 + 'basic_tier_installer', A4 + 'adv_basic_tier_installer',
    ['ACICA', 'APPPA', 'ICPCI', 'APPPA', 'ACICA'],
    { A: 'mekanism:alloy_infused', C: 'mekanism:basic_control_circuit', I: '#c:ingots/steel', P: 'create:andesite_casing' },
    'mekanism:basic_tier_installer', 1)

  // The MI assembler route (mi_mv_hull_assembler) stays: it is the machine route for automation.
  tbl(A4 + 'mi_mv_hull', A4 + 'adv_mi_mv_hull',
    ['ppNpp', 'BcCcB', 'pCCCp', 'BcCcB', 'ppNpp'],
    { N: 'thoughtworks:neural_circuit_advanced', c: 'modern_industrialization:electronic_circuit', B: 'modern_industrialization:silicon_battery',
      C: 'modern_industrialization:advanced_machine_casing', p: 'modern_industrialization:electrum_cable' },
    'modern_industrialization:advanced_machine_hull', 1)

  tbl(A4 + 'mi_electric_blast_furnace', A4 + 'adv_mi_electric_blast_furnace',
    ['CCCCC', 'C F C', 'CHHHC', 'C F C', 'CCCCC'],
    { C: 'modern_industrialization:cupronickel_wire_magnetic', H: 'modern_industrialization:basic_machine_hull', F: 'minecraft:blast_furnace' },
    'modern_industrialization:electric_blast_furnace', 1)

  var diamondPat = ['DSDSD', 'G   G', 'DSXSD', 'G   G', 'DSDSD']
  tbl(A4 + 'if_diamond_furnace', A4 + 'adv_if_diamond_furnace', diamondPat,
    { D: '#c:gems/diamond', S: 'thoughtworks:synaptic_alloy_plate', G: '#c:glass_blocks/colorless', X: '#c:furnaces/gold' },
    'ironfurnaces:diamond_furnace', 1)
  tbl(A4 + 'if_upgrade_diamond', A4 + 'adv_if_upgrade_diamond', diamondPat,
    { D: '#c:gems/diamond', S: 'thoughtworks:synaptic_alloy_plate', G: '#c:glass_blocks/colorless', X: '#c:ingots/gold' },
    'ironfurnaces:upgrade_diamond', 1)

  tbl(A4 + 'fs_diamond_upgrade', A4 + 'adv_fs_diamond_upgrade',
    ['IIBII', 'C   C', 'I D I', 'C   C', 'IIBII'],
    { I: '#c:gems/diamond', B: '#c:storage_blocks/diamond', C: 'thoughtworks:synaptic_alloy_plate', D: 'functionalstorage:gold_upgrade' },
    'functionalstorage:diamond_upgrade', 1)

  tbl(A4 + 'ss_stack_tier_4', A4 + 'adv_ss_stack_tier_4',
    ['DDDDD', 'DB BD', 'DDSDD', 'DB BD', 'DDNDD'],
    { D: '#c:gems/diamond', B: '#c:storage_blocks/diamond', S: 'sophisticatedstorage:stack_upgrade_tier_3', N: 'thoughtworks:neural_circuit_basic' },
    'sophisticatedstorage:stack_upgrade_tier_4', 1)

  tbl(A4 + 'pipez_advanced_upgrade', A4 + 'adv_pipez_advanced_upgrade',
    ['DADAD', 'AN NA', '  U  ', 'A   A', 'DADAD'],
    { D: '#c:gems/diamond', A: 'mekanism:alloy_reinforced', N: 'thoughtworks:neural_circuit_basic', U: 'pipez:improved_upgrade' },
    'pipez:advanced_upgrade', 1)

  tbl(A4 + 'pipez_ultimate_upgrade', A4 + 'adv_pipez_ultimate_upgrade',
    ['NAAAN', 'A   A', 'ACUCA', 'A   A', 'NAAAN'],
    { N: '#c:ingots/netherite', A: 'mekanism:alloy_atomic', C: 'thoughtworks:neural_circuit_advanced', U: 'pipez:advanced_upgrade' },
    'pipez:ultimate_upgrade', 1)

  var netherPat = ['N#N#N', '#   #', '#CXC#', '#   #', 'N#N#N']
  tbl(A4 + 'if_netherite_furnace', A4 + 'adv_if_netherite_furnace', netherPat,
    { N: 'minecraft:netherite_ingot', '#': 'minecraft:magma_cream', X: '#c:furnaces/obsidian', C: 'thoughtworks:neural_circuit_advanced' },
    'ironfurnaces:netherite_furnace', 1)
  tbl(A4 + 'if_upgrade_netherite', A4 + 'adv_if_upgrade_netherite', netherPat,
    { N: 'minecraft:netherite_ingot', '#': 'minecraft:magma_cream', X: '#c:obsidians', C: 'thoughtworks:neural_circuit_advanced' },
    'ironfurnaces:upgrade_netherite', 1)
})
