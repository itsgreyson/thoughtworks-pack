// NOTE: 14 recipes below are disabled with "if (false)": superseded by 5x5 versions in 05_advanced_table.js (event.remove cannot remove same-reload recipes).
// Thoughtworks ch4 Industrial Revolution (revived from work/_stale 2026-12-07, balance thread).
// ch4 token = neural_circuit_basic (review H3: the Advanced circuit is Mekanism-made). Entry gates for Mekanism
// (Metallurgic Infuser) live in 00_orientation.js; the MI entry gate lives in 04n_mi_late.js.
// Mekanism Generators and Compact Machines open later (ch9/ch7/ch5) and are not scripted here.
// Mekanism (+Generators heat/solar/gas, Additions, Tools),
// Oritech (early), Iron Furnaces (diamond+ tiers), Pipez, Functional Storage, Sophisticated Storage/Backpacks,
// Compact Machines, Iron Jetpacks. (Modern Industrialization, Occultism and Simply Jetpacks left ch4 on 2026-12-10;
// MI is late game now, see 04n_mi_late.js.)
// Owns: thoughtworks:neural_circuit_advanced (cortex_industrial is the Forge stage 4 result, not crafted)
// Needs from earlier chapters: neural_circuit_basic, synaptic_alloy_plate, neural_dust (ch3), IE steel/treated wood/
// components/electron tubes (ch3), EnderIO alloys (ch3), createaddition spools (ch3), thought_crystal (ch2),
// Botania manasteel (ch3), Create casings/sheets/precision mechanisms (ch1), empty_cortex (ch1).

ServerEvents.recipes(event => {
  var pid = 'thoughtworks:ch04/'
  // Mekanism chemical tags are not item tags; keep them in *Id variables.
  var redstoneChemId = 'mekanism:redstone'

  // ---------------------------------------------------------------- thoughtworks: owned items
  // Advanced Neural Circuit: machine-only (Greyson 2026-12-08): the grid recipe is removed, the MI assembler recipe below is the route.
  event.remove({ id: pid + 'neural_circuit_advanced' })

  // Create sequenced assembly on a Basic Neural Circuit (Greyson 2026-12-10: Modern Industrialization is late game, so this was
  // the MI assembler recipe before). Still machine-only: the sequence needs deployers and a press. Deployers can be fed by hand
  // or by automation. Two circuits come out of each run.
  if (Platform.isLoaded('create')) {
    var INC4 = 'thoughtworks:incomplete_neural_circuit_advanced'
    var dep4 = function (it) { return { type: 'create:deploying', ingredients: [{ item: INC4 }, it], results: [{ id: INC4 }] } }
    event.custom({
      type: 'create:sequenced_assembly',
      ingredient: { item: 'thoughtworks:neural_circuit_basic' },
      loops: 1,
      results: [{ id: 'thoughtworks:neural_circuit_advanced', count: 2 }],
      sequence: [
        dep4({ item: 'mekanism:alloy_infused' }), dep4({ item: 'mekanism:alloy_infused' }),
        dep4({ item: 'thoughtworks:thought_crystal' }),
        dep4({ item: 'mekanism:advanced_control_circuit' }), dep4({ item: 'mekanism:advanced_control_circuit' }),
        dep4({ item: 'thoughtworks:synaptic_alloy_plate' }), dep4({ item: 'thoughtworks:synaptic_alloy_plate' }),
        dep4({ item: 'create_new_age:copper_circuit' }),
        dep4({ item: 'oritech:silicon' }),
        { type: 'create:pressing', ingredients: [{ item: INC4 }], results: [{ id: INC4 }] }
      ],
      transitional_item: { id: INC4 }
    }).id(pid + 'neural_circuit_advanced_assembly')
  }

  // ---------------------------------------------------------------- Mekanism
  if (Platform.isLoaded('mekanism')) {
    // Steel Casing: every Mekanism machine sits on this
    event.remove({ id: 'mekanism:steel_casing' })
    event.shaped('mekanism:steel_casing', ['SGS', 'NOC', 'SGS'], {
      S: '#c:ingots/steel', G: '#c:glass_blocks/cheap', O: '#c:ingots/osmium',
      N: 'thoughtworks:neural_circuit_basic', C: 'oritech:magnetic_coil'
    }).id(pid + 'steel_casing')

    // Basic Control Circuit: infuse redstone into a Create electron tube (no more osmium + redstone)
    event.remove({ id: 'mekanism:control_circuit/basic' })
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/basic_control_circuit' })
    event.remove({ id: 'nuclearcraft:alloy_smelter/mekanism/basic_control_circuit' })
    // NuclearCraft's alloy smelter also made Infused Alloy from copper and enriched redstone, skipping the manasteel step.
    event.remove({ id: 'nuclearcraft:alloy_smelter/mekanism/infused_alloy' })
    event.custom({
      type: 'mekanism:metallurgic_infusing',
      chemical_input: { amount: 20, tag: redstoneChemId },
      item_input: { count: 1, item: 'thoughtworks:wired_tube' },
      output: { count: 1, id: 'mekanism:basic_control_circuit' },
      per_tick_usage: false
    }).id(pid + 'basic_control_circuit')
    // Circuit ladder (2026-12-19, hub items): the tube gets its leads in a Create sequenced assembly (deployer: copper wire x2, press)
    // before the infuser; a failed run hands the tube back. The electron tube itself keeps its hand recipe (the deployer needs one).
    event.custom({
      type: 'create:sequenced_assembly',
      ingredient: { item: 'create:electron_tube' },
      loops: 1,
      results: [{ id: 'thoughtworks:wired_tube', chance: 90 }, { id: 'create:electron_tube', chance: 10 }],
      sequence: [
        { type: 'create:deploying', ingredients: [{ item: 'thoughtworks:incomplete_wired_tube' }, { tag: 'c:wires/copper' }], results: [{ id: 'thoughtworks:incomplete_wired_tube' }] },
        { type: 'create:deploying', ingredients: [{ item: 'thoughtworks:incomplete_wired_tube' }, { tag: 'c:wires/copper' }], results: [{ id: 'thoughtworks:incomplete_wired_tube' }] },
        { type: 'create:pressing', ingredients: [{ item: 'thoughtworks:incomplete_wired_tube' }], results: [{ id: 'thoughtworks:incomplete_wired_tube' }] }
      ],
      transitional_item: { id: 'thoughtworks:incomplete_wired_tube' }
    }).id(pid + 'wired_tube')

    // Elite Control Circuit needs the Advanced Neural Circuit
    event.remove({ id: 'mekanism:control_circuit/elite' })
    event.remove({ id: 'mekanism:control_circuit/infused_elite' })
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/elite_control_circuit' })
    event.shaped('mekanism:elite_control_circuit', ['ACA', ' N '], {
      A: 'mekanism:alloy_reinforced', C: 'mekanism:advanced_control_circuit', N: 'thoughtworks:neural_circuit_advanced'
    }).id(pid + 'elite_control_circuit')

    // Infused Alloy: infuse redstone into Botania manasteel (ch3) instead of copper
    event.remove({ id: 'mekanism:metallurgic_infusing/alloy/infused' })
    event.remove({ id: 'oritech:foundry/alloy/compat/mekanism/infused_alloy' })
    event.custom({
      type: 'mekanism:metallurgic_infusing',
      chemical_input: { amount: 10, tag: redstoneChemId },
      item_input: Platform.isLoaded('botania') ? { count: 1, item: 'botania:manasteel_ingot' } : { count: 1, tag: 'c:ingots/copper' },
      output: { count: 2, id: 'mekanism:alloy_infused' },
      per_tick_usage: false
    }).id(pid + 'alloy_infused')

    // Upgrades: speed / energy need Neural Dust
    event.remove({ id: 'mekanism:upgrade/speed' })
    event.shaped('mekanism:upgrade_speed', [' G ', 'A#A', ' N '], {
      G: '#c:glass_blocks/cheap', A: 'mekanism:alloy_infused', '#': '#c:dusts/osmium', N: 'thoughtworks:neural_dust'
    }).id(pid + 'upgrade_speed')
    event.remove({ id: 'mekanism:upgrade/energy' })
    event.shaped('mekanism:upgrade_energy', [' G ', 'A#A', ' N '], {
      G: '#c:glass_blocks/cheap', A: 'mekanism:alloy_infused', '#': '#c:dusts/gold', N: 'thoughtworks:neural_dust'
    }).id(pid + 'upgrade_energy')

    // Basic Tier Installer: andesite casing instead of planks
    event.remove({ id: 'mekanism:tier_installer/basic' })
    if (false) event.shaped('mekanism:basic_tier_installer', ['ACA', 'IPI', 'ACA'], {
      A: 'mekanism:alloy_infused', C: 'mekanism:basic_control_circuit', I: '#c:ingots/steel',
      P: 'create:andesite_casing'
    }).id(pid + 'basic_tier_installer')

    // Digital Miner: Advanced Neural Circuit instead of a basic control circuit (keeps upgrade data)
    event.remove({ id: 'mekanism:digital_miner' })
    event.custom({
      type: 'mekanism:mek_data', category: 'misc',
      key: {
        A: { tag: 'mekanism:alloys/atomic' }, C: { item: 'thoughtworks:neural_circuit_advanced' },
        R: { item: 'mekanism:robit' }, S: { item: 'mekanism:logistical_sorter' },
        T: { item: 'mekanism:teleportation_core' }, X: { item: 'mekanism:steel_casing' }
      },
      pattern: ['ACA', 'SRS', 'TXT'],
      result: { count: 1, id: 'mekanism:digital_miner' }
    }).id(pid + 'digital_miner')

    // Mekanism Jetpack: Basic Neural Circuit (keeps the tank's contents)
    event.remove({ id: 'mekanism:jetpack' })
    event.custom({
      type: 'mekanism:mek_data', category: 'misc',
      key: {
        C: { item: 'thoughtworks:neural_circuit_basic' }, I: { tag: 'c:ingots/tin' },
        S: { tag: 'c:ingots/steel' }, T: { item: 'mekanism:basic_chemical_tank' }
      },
      pattern: ['SCS', 'ITI', ' I '],
      result: { count: 1, id: 'mekanism:jetpack' }
    }).id(pid + 'mekanism_jetpack')
  }

  // ---------------------------------------------------------------- Modern Industrialization
  if (Platform.isLoaded('modern_industrialization')) {
    // Steel machine casing: Oritech magnetic coils
    event.remove({ id: 'modern_industrialization:steam_age/steel/machine_casing_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/steel/machine_casing' })
    event.shaped('modern_industrialization:steel_machine_casing', ['PCP', 'PGP', 'PCP'], {
      P: '#c:plates/steel', C: 'oritech:magnetic_coil', G: '#c:gears/steel'
    }).id(pid + 'mi_steel_machine_casing')

    // MV hull: Advanced Neural Circuit
    event.remove({ id: 'modern_industrialization:electric_age/hull/advanced_machine_hull_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/hull/advanced_machine_hull' })
    if (false) event.shaped('modern_industrialization:advanced_machine_hull', [' N ', 'BCB', 'pcp'], {
      N: 'thoughtworks:neural_circuit_advanced', c: 'modern_industrialization:electronic_circuit', B: 'modern_industrialization:silicon_battery',
      C: 'modern_industrialization:advanced_machine_casing', p: 'modern_industrialization:electrum_cable'
    }).id(pid + 'mi_mv_hull')
    event.custom({
      type: 'modern_industrialization:assembler', eu: 16, duration: 300,
      item_inputs: [
        { item: 'thoughtworks:neural_circuit_advanced', amount: 1 },
        { item: 'modern_industrialization:electronic_circuit', amount: 1 },
        { item: 'modern_industrialization:electrum_cable', amount: 2 },
        { item: 'modern_industrialization:silicon_battery', amount: 2 },
        { item: 'modern_industrialization:advanced_machine_casing', amount: 1 }
      ],
      item_outputs: [{ item: 'modern_industrialization:advanced_machine_hull', amount: 1 }]
    }).id(pid + 'mi_mv_hull_assembler')

    // Motor: Create Crafts & Additions copper spools for the windings
    event.remove({ id: 'modern_industrialization:electric_age/component/craft/motor_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/component/craft/motor' })
    event.shaped('modern_industrialization:motor', ['cwr', 'SmS', 'rwc'], {
      c: 'modern_industrialization:tin_cable', w: 'modern_industrialization:copper_wire', r: '#c:rods/steel', m: 'modern_industrialization:steel_rod_magnetic',
      S: 'createaddition:copper_spool'
    }).id(pid + 'mi_motor')
    event.custom({
      type: 'modern_industrialization:assembler', eu: 8, duration: 200,
      item_inputs: [
        { item: 'modern_industrialization:tin_cable', amount: 2 },
        { item: 'modern_industrialization:copper_wire', amount: 2 },
        { tag: 'c:rods/steel', amount: 2 },
        { item: 'modern_industrialization:steel_rod_magnetic', amount: 1 },
        { item: 'createaddition:copper_spool', amount: 1 }
      ],
      item_outputs: [{ item: 'modern_industrialization:motor', amount: 1 }]
    }).id(pid + 'mi_motor_assembler')

    // Assembler: one robot arm swapped for a Basic Neural Circuit
    event.remove({ id: 'modern_industrialization:electric_age/machine/assembler_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/machine/assembler' })
    event.shaped('modern_industrialization:assembler', ['AcA', 'CHC', 'ANA'], {
      A: 'modern_industrialization:robot_arm', c: 'modern_industrialization:analog_circuit', C: 'modern_industrialization:conveyor', H: 'modern_industrialization:basic_machine_hull',
      N: 'thoughtworks:neural_circuit_basic'
    }).id(pid + 'mi_assembler')

    // Electric Blast Furnace: a vanilla blast furnace
    event.remove({ id: 'modern_industrialization:electric_age/machine/electric_blast_furnace_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/machine/electric_blast_furnace' })
    if (false) event.shaped('modern_industrialization:electric_blast_furnace', ['CCC', 'CHC', 'CFC'], {
      C: 'modern_industrialization:cupronickel_wire_magnetic', H: 'modern_industrialization:basic_machine_hull', F: 'minecraft:blast_furnace'
    }).id(pid + 'mi_electric_blast_furnace')
  }

  // ---------------------------------------------------------------- Oritech (early)
  if (Platform.isLoaded('oritech')) {
    // Machine core 1: andesite alloy
    event.remove({ id: 'oritech:crafting/core1' })
    event.shaped('oritech:machine_core_1', ['sss', 'scs', 'sss'], {
      s: 'create:andesite_alloy', c: 'minecraft:crafting_table'
    }).id(pid + 'oritech_core1')

    // Motor: EnderIO conductive alloy windings
    event.remove({ id: 'oritech:motor/motorcraft' })
    event.remove({ id: 'oritech:assembler/motor' })
    event.shaped('oritech:motor', [' s ', 'wcw', 'wEw'], {
      s: '#c:ingots/nickel', w: '#c:ingots/steel', c: 'oritech:magnetic_coil', E: 'enderio:conductive_alloy_ingot'
    }).id(pid + 'oritech_motor')
    event.custom({
      type: 'oritech:assembler',
      ingredients: [
        { tag: 'c:ingots/nickel' }, { tag: 'c:ingots/steel' },
        { item: 'oritech:magnetic_coil' }, { item: 'enderio:conductive_alloy_ingot' }
      ],
      results: [{ count: 1, id: 'oritech:motor' }],
      time: 60
    }).id(pid + 'oritech_motor_assembler')

    // Assembler block: Basic Neural Circuit
    event.remove({ id: 'oritech:crafting/assembler' })
    event.remove({ id: 'oritech:crafting/assembleralt' })
    event.shaped('oritech:assembler_block', ['fNf', 'mcm', 'sbs'], {
      f: '#c:ingots/copper', N: 'thoughtworks:neural_circuit_basic', m: 'minecraft:crafter',
      c: 'oritech:adamant_ingot', s: 'oritech:motor', b: '#oritech:plating'
    }).id(pid + 'oritech_assembler')
  }

  // ---------------------------------------------------------------- Iron Furnaces (diamond and up)
  if (Platform.isLoaded('ironfurnaces')) {
    event.remove({ id: 'ironfurnaces:furnaces/diamond_furnace' })
    if (false) event.shaped('ironfurnaces:diamond_furnace', ['#S#', 'GXG', '#S#'], {
      '#': '#c:gems/diamond', S: 'thoughtworks:synaptic_alloy_plate', G: '#c:glass_blocks/colorless', X: '#c:furnaces/gold'
    }).id(pid + 'if_diamond_furnace')
    event.remove({ id: 'ironfurnaces:upgrades/upgrade_diamond' })
    if (false) event.shaped('ironfurnaces:upgrade_diamond', ['#S#', 'GXG', '#S#'], {
      '#': '#c:gems/diamond', S: 'thoughtworks:synaptic_alloy_plate', G: '#c:glass_blocks/colorless', X: '#c:ingots/gold'
    }).id(pid + 'if_upgrade_diamond')

    event.remove({ id: 'ironfurnaces:furnaces/obsidian_furnace' })
    event.remove({ id: 'ironfurnaces:furnaces/obsidian_furnace2' })
    event.shaped('ironfurnaces:obsidian_furnace', ['#E#', 'AXA', '#E#'], {
      '#': '#c:obsidians', E: 'enderio:energetic_alloy_ingot', A: 'mekanism:alloy_reinforced', X: '#c:furnaces/emerald'
    }).id(pid + 'if_obsidian_furnace')
    event.shaped('ironfurnaces:obsidian_furnace', ['#E#', 'AXA', '#E#'], {
      '#': '#c:obsidians', E: 'enderio:energetic_alloy_ingot', A: 'mekanism:alloy_reinforced', X: '#c:furnaces/crystal'
    }).id(pid + 'if_obsidian_furnace_from_crystal')
    event.remove({ id: 'ironfurnaces:upgrades/upgrade_obsidian' })
    event.remove({ id: 'ironfurnaces:upgrades/upgrade_obsidian2' })
    event.shaped('ironfurnaces:upgrade_obsidian', ['#E#', 'AXA', '#E#'], {
      '#': '#c:obsidians', E: 'enderio:energetic_alloy_ingot', A: 'mekanism:alloy_reinforced', X: '#c:gems/emerald'
    }).id(pid + 'if_upgrade_obsidian')
    event.shaped('ironfurnaces:upgrade_obsidian2', ['#E#', 'AXA', '#E#'], {
      '#': '#c:obsidians', E: 'enderio:energetic_alloy_ingot', A: 'mekanism:alloy_reinforced', X: '#c:glass_blocks/colorless'
    }).id(pid + 'if_upgrade_obsidian2')

    event.remove({ id: 'ironfurnaces:furnaces/netherite_furnace' })
    if (false) event.shaped('ironfurnaces:netherite_furnace', ['N#N', '#X#', 'NCN'], {
      N: 'minecraft:netherite_ingot', '#': 'minecraft:magma_cream', X: '#c:furnaces/obsidian', C: 'thoughtworks:neural_circuit_advanced'
    }).id(pid + 'if_netherite_furnace')
    event.remove({ id: 'ironfurnaces:upgrades/upgrade_netherite' })
    if (false) event.shaped('ironfurnaces:upgrade_netherite', ['N#N', '#X#', 'NCN'], {
      N: 'minecraft:netherite_ingot', '#': 'minecraft:magma_cream', X: '#c:obsidians', C: 'thoughtworks:neural_circuit_advanced'
    }).id(pid + 'if_upgrade_netherite')

    event.remove({ id: 'ironfurnaces:augments/augment_factory' })
    event.shaped('ironfurnaces:augment_factory', ['#R#', 'PXP', '#R#'], {
      '#': '#c:stones', R: '#c:dusts/redstone', P: 'create:precision_mechanism', X: 'minecraft:piston'
    }).id(pid + 'if_augment_factory')
  }

  // ---------------------------------------------------------------- Pipez
  if (Platform.isLoaded('pipez')) {
    event.remove({ id: 'pipez:basic_upgrade' })
    event.shaped('pipez:basic_upgrade', ['IEI', 'NRN', 'IEI'], {
      I: '#c:plates/steel', E: 'create:electron_tube', N: '#c:nuggets/iron', R: '#c:dusts/redstone'
    }).id(pid + 'pipez_basic_upgrade')
    event.remove({ id: 'pipez:improved_upgrade' })
    event.shaped('pipez:improved_upgrade', ['GAG', 'RUR', 'GAG'], {
      G: '#c:ingots/gold', A: 'mekanism:alloy_infused', R: '#c:dusts/redstone', U: 'pipez:basic_upgrade'
    }).id(pid + 'pipez_improved_upgrade')
    event.remove({ id: 'pipez:advanced_upgrade' })
    if (false) event.shaped('pipez:advanced_upgrade', ['DAD', 'NUN', 'DAD'], {
      D: '#c:gems/diamond', A: 'mekanism:alloy_reinforced', N: 'thoughtworks:neural_circuit_basic', U: 'pipez:improved_upgrade'
    }).id(pid + 'pipez_advanced_upgrade')
    event.remove({ id: 'pipez:ultimate_upgrade' })
    if (false) event.shaped('pipez:ultimate_upgrade', ['NAN', 'CUC', 'NAN'], {
      N: '#c:ingots/netherite', A: 'mekanism:alloy_atomic', C: 'thoughtworks:neural_circuit_advanced', U: 'pipez:advanced_upgrade'
    }).id(pid + 'pipez_ultimate_upgrade')
    event.remove({ id: 'pipez:energy_pipe' })
    event.shaped('pipez:energy_pipe', ['ICI', 'BRB', 'ICI'], {
      I: '#c:ingots/iron', C: 'enderio:conductive_alloy_ingot', B: '#c:storage_blocks/redstone', R: '#c:dusts/redstone'
    }).id(pid + 'pipez_energy_pipe')
    event.remove({ id: 'pipez:universal_pipe' })
    event.shaped('pipez:universal_pipe', ['IEF', 'MNM', 'IEF'], {
      I: 'pipez:item_pipe', E: 'pipez:energy_pipe', F: 'pipez:fluid_pipe', M: '#c:ingots/steel',
      N: 'thoughtworks:neural_circuit_basic'
    }).id(pid + 'pipez_universal_pipe')
  }

  // ---------------------------------------------------------------- Functional Storage
  if (Platform.isLoaded('functionalstorage')) {
    event.remove({ id: 'functionalstorage:copper_upgrade' })
    event.shaped('functionalstorage:copper_upgrade', ['IBI', 'CDC', 'IBI'], {
      I: 'minecraft:copper_ingot', B: 'create:copper_casing', C: '#c:chests/wooden', D: '#functionalstorage:drawer'
    }).id(pid + 'fs_copper_upgrade')
    event.remove({ id: 'functionalstorage:gold_upgrade' })
    event.shaped('functionalstorage:gold_upgrade', ['IBI', 'CDC', 'BIB'], {
      I: '#c:ingots/gold', B: '#c:storage_blocks/gold', C: 'create:brass_casing', D: 'functionalstorage:copper_upgrade'
    }).id(pid + 'fs_gold_upgrade')
    event.remove({ id: 'functionalstorage:diamond_upgrade' })
    if (false) event.shaped('functionalstorage:diamond_upgrade', ['IBI', 'CDC', 'IBI'], {
      I: '#c:gems/diamond', B: '#c:storage_blocks/diamond', C: 'thoughtworks:synaptic_alloy_plate', D: 'functionalstorage:gold_upgrade'
    }).id(pid + 'fs_diamond_upgrade')
  }

  // ---------------------------------------------------------------- Sophisticated Storage / Backpacks
  if (Platform.isLoaded('sophisticatedstorage')) {
    event.remove({ id: 'sophisticatedstorage:controller' })
    event.shaped('sophisticatedstorage:controller', ['SCS', 'PBP', 'SCS'], {
      S: '#c:stones', C: 'thoughtworks:neural_circuit_basic', P: 'create:andesite_casing',
      B: 'sophisticatedstorage:barrel'
    }).id(pid + 'ss_controller')
    event.remove({ id: 'sophisticatedstorage:stack_upgrade_tier_4' })
    if (false) event.shaped('sophisticatedstorage:stack_upgrade_tier_4', ['DDD', 'DSD', 'BNB'], {
      D: '#c:gems/diamond', B: '#c:storage_blocks/diamond', S: 'sophisticatedstorage:stack_upgrade_tier_3',
      N: 'thoughtworks:neural_circuit_basic'
    }).id(pid + 'ss_stack_tier_4')
    event.remove({ id: 'sophisticatedstorage:stack_upgrade_tier_5' })
    event.shaped('sophisticatedstorage:stack_upgrade_tier_5', ['NNN', 'NSN', 'BCB'], {
      N: '#c:ingots/netherite', B: '#c:storage_blocks/netherite', S: 'sophisticatedstorage:stack_upgrade_tier_4',
      C: 'thoughtworks:neural_circuit_advanced'
    }).id(pid + 'ss_stack_tier_5')
  }
  if (Platform.isLoaded('sophisticatedbackpacks')) {
    event.remove({ id: 'sophisticatedbackpacks:stack_upgrade_tier_3' })
    event.shaped('sophisticatedbackpacks:stack_upgrade_tier_3', ['DDD', 'DSD', 'DND'], {
      D: '#c:storage_blocks/diamond', S: 'sophisticatedbackpacks:stack_upgrade_tier_2', N: 'thoughtworks:neural_circuit_basic'
    }).id(pid + 'sb_stack_tier_3')
    event.remove({ id: 'sophisticatedbackpacks:stack_upgrade_tier_4' })
    event.shaped('sophisticatedbackpacks:stack_upgrade_tier_4', ['NNN', 'NSN', 'NCN'], {
      N: '#c:storage_blocks/netherite', S: 'sophisticatedbackpacks:stack_upgrade_tier_3', C: 'thoughtworks:neural_circuit_advanced'
    }).id(pid + 'sb_stack_tier_4')
  }

  // ---------------------------------------------------------------- Jetpacks
  if (Platform.isLoaded('ironjetpacks')) {
    event.remove({ id: 'ironjetpacks:basic_coil' })
    event.shaped('ironjetpacks:basic_coil', [' DR', 'DSD', 'RD '], {
      D: '#c:ingots/iron', R: '#c:dusts/redstone', S: 'createaddition:copper_spool'
    }).id(pid + 'ij_basic_coil')
    event.remove({ id: 'ironjetpacks:advanced_coil' })
    event.shaped('ironjetpacks:advanced_coil', [' DR', 'DSD', 'RD '], {
      D: '#c:ingots/gold', R: '#c:dusts/redstone', S: 'createaddition:electrum_spool'
    }).id(pid + 'ij_advanced_coil')
  }
})
