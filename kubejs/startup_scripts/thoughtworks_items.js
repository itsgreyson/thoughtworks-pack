// Grey Matter custom content. Textures: kubejs/assets/thoughtworks/textures/{item,block}/<id>.png
// Changing anything here needs a full restart (startup scripts), not /reload.

const CIRCUITS = [
  ['neural_circuit_basic', 'Basic Neural Circuit', 'common'],
  ['neural_circuit_advanced', 'Advanced Neural Circuit', 'uncommon'],
  ['neural_circuit_elite', 'Elite Neural Circuit', 'rare'],
  ['neural_circuit_ultimate', 'Ultimate Neural Circuit', 'epic'],
  ['neural_circuit_omega', 'Omega Neural Circuit', 'epic'],
]
const CORTEXES = [
  ['cortex_create', 'Kinetic Cortex', 'Chapter 1 keystone: Create and the kitchen'],
  ['cortex_arcane', 'Arcane Cortex', 'Chapter 2 keystone: source and starbuncles'],
  ['cortex_industrial', 'Industrial Cortex', 'Chapter 4 keystone: steel, osmium and machines'],
  ['cortex_network', 'Network Cortex', 'Chapter 5 keystone: ME and logistics'],
  ['cortex_occult', 'Occult Cortex', 'Chapter 6 keystone: blood, spirits and souls'],
  ['cortex_beyond', 'Cortex of the Beyond', 'Chapter 7 keystone: trophies of other worlds'],
  ['cortex_power', 'Power Cortex', 'Chapter 9 keystone: fission, fusion and flux'],
  ['cortex_lunar', 'Lunar Cortex', 'Chapter 8 keystone: desh from the Moon'],
  ['cortex_martian', 'Martian Cortex', 'Chapter 10 keystone: ostrum from Mars'],
  ['cortex_inner', 'Inner Planets Cortex', 'Chapter 12 keystone: calorite from Venus and Mercury'],
  ['cortex_glacio', 'Glacio Cortex', 'Chapter 14 keystone: the cold edge of another star'],
  ['cortex_life', 'Living Cortex', 'Chapter 11 keystone: seeds, bees and simulated minds'],
  ['cortex_draconic', 'Draconic Cortex', 'Chapter 13 keystone: chaos tamed'],
]

StartupEvents.registry('item', e => {
  CIRCUITS.forEach(([id, name, rarity]) => e.create(`thoughtworks:${id}`).displayName(name).rarity(rarity))
  CORTEXES.forEach(([id, name, tip]) => e.create(`thoughtworks:${id}`).displayName(name).rarity('rare').maxStackSize(16).tooltip(Text.gray(tip)))
  e.create('thoughtworks:synaptic_alloy_ingot').displayName('Synaptic Alloy Ingot').tag('forge:ingots/synaptic_alloy').tag('forge:ingots')
  e.create('thoughtworks:synaptic_alloy_nugget').displayName('Synaptic Alloy Nugget').tag('forge:nuggets/synaptic_alloy').tag('forge:nuggets')
  e.create('thoughtworks:synaptic_alloy_plate').displayName('Synaptic Alloy Plate').tag('forge:plates/synaptic_alloy').tag('forge:plates')
  e.create('thoughtworks:neural_dust').displayName('Neural Dust').tag('forge:dusts/neural').tag('forge:dusts')
  e.create('thoughtworks:grey_matter_fragment').displayName('Grey Matter Fragment').rarity('uncommon')
  e.create('thoughtworks:thought_crystal').displayName('Thought Crystal').rarity('uncommon').tag('forge:gems/thought').tag('forge:gems')
  e.create('thoughtworks:empty_cortex').displayName('Empty Cortex Shell').maxStackSize(16)
  // Lost Pages: one item, the page id lives in custom_data {page:"cd_1"} (see tools/build_field_guide.py, 80_field_guide.js)
  e.create('thoughtworks:lost_page').displayName('Lost Page').rarity('uncommon').maxStackSize(16)
  e.create('thoughtworks:the_grey_matter').displayName('The Thought Engine').rarity('epic').maxStackSize(1).glow(true)
    .tooltip(Text.lightPurple('Everything you built, folded into one thought.'))
})

StartupEvents.registry('block', e => {
  e.create('thoughtworks:synaptic_alloy_block').displayName('Block of Synaptic Alloy').soundType('metal').mapColor('color_light_gray').hardness(5).resistance(6)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_iron_tool').tagBoth('forge:storage_blocks/synaptic_alloy')
  e.create('thoughtworks:grey_matter_block').displayName('Block of Grey Matter').soundType('slime_block').mapColor('color_gray').hardness(1)
    .tagBlock('minecraft:mineable/hoe')
})

StartupEvents.registry('fluid', e => {
  // KubeJS 7: fluid type 'thin' = water-like texture, tinted
  e.create('thoughtworks:liquid_thought', 'thin').displayName('Liquid Thought').tint(0x8f8aa8)
})
