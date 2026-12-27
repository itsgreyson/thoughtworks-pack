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
  ['cortex_steel', 'Steel Cortex', 'Chapter 3 keystone: steel, water and sparks'],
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
  // Cortex imprints (review M7, 2026-12-07): a cortex is a key and only Forge stages consume it. Altars and in-world
  // recipes that cannot hand an ingredient back take an imprint instead: Empty Cortex Shell + cortex (kept) in a grid.
  CORTEXES.forEach(([id, name]) => e.create(`thoughtworks:imprint_${id.substring(7)}`).displayName(`${name} Imprint`).rarity('uncommon')
    .tooltip(Text.gray('A shell pressed against a finished cortex. Altars use this up; the cortex stays with you.')))
  e.create('thoughtworks:synaptic_alloy_ingot').displayName('Synaptic Alloy Ingot').tag('c:ingots/synaptic_alloy').tag('c:ingots')
  e.create('thoughtworks:synaptic_alloy_nugget').displayName('Synaptic Alloy Nugget').tag('c:nuggets/synaptic_alloy').tag('c:nuggets')
  e.create('thoughtworks:synaptic_alloy_plate').displayName('Synaptic Alloy Plate').tag('c:plates/synaptic_alloy').tag('c:plates')
  e.create('thoughtworks:neural_dust').displayName('Neural Dust').tag('c:dusts/neural').tag('c:dusts')
  e.create('thoughtworks:grey_matter_fragment').displayName('Grey Matter Fragment').rarity('uncommon')
  e.create('thoughtworks:thought_crystal').displayName('Thought Crystal').rarity('uncommon').tag('c:gems/thought').tag('c:gems')
  // Spine tier parts (DESIGN_DEPTH.md): made only in that chapter's multiblock; each ring from 3 on needs them
  e.create('thoughtworks:steel_frame').displayName('Steel Frame').rarity('common').tooltip(Text.gray('Tier part, ch3. Made in the Steel Frame Press.'))
  // Trophy of the Elder Guardian (loot modifier elder_scale). Forge stage 04 takes the Dynamo's coil instead.
  e.create('thoughtworks:elder_scale').displayName('Elder Scale').rarity('rare').maxStackSize(16).tooltip(Text.gray('Torn from an Elder Guardian.'))
  e.create('thoughtworks:industrial_core').displayName('Industrial Core').rarity('uncommon').tooltip(Text.gray('Tier part, ch4. Built on the Assembly Hall line.'))
  // Ch1 exploration item and boss drop (2026-12-17): the marker comes from abandoned mineshaft chests, the escapement from the Rusted Sentinel (core boss since 0.1.112; the marker is retired); Ring I in the Ring Cradle needs one escapement.
  e.create('thoughtworks:survey_marker').displayName("Elias's Survey Marker").rarity('uncommon').maxStackSize(1).texture('minecraft:item/paper')
    .tooltip(Text.gray("A faded survey in Elias's hand.").italic()).tooltip(Text.gray("\"I'll relieve you at dawn. E.\"")).tooltip(Text.darkGray('Nothing answers it now.'))
  e.create('thoughtworks:sentinel_escapement').displayName("Sentinel's Escapement").rarity('rare').maxStackSize(16).texture('thoughtworks:item/sentinel_escapement')
    .tooltip(Text.gray('Clockwork heart of a rusted guard. Ring I needs one.'))
  // Hub chains (2026-12-19): the Cobble Line binder (Create compacting; the only input of andesite alloy) and the ch4 circuit ladder tube
  // Chapters 2-4 longer round (2026-12-25): one factory-made part per chapter, each with its own line and Forge feed.
  e.create('thoughtworks:attuned_gem').displayName('Attuned Gem').rarity('uncommon')
  e.create('thoughtworks:source_winding').displayName('Source Winding')
  // Half-made parts on the ch2-ch4 Create lines, so they no longer show as Create's incomplete precision mechanism (icons: work/item_art_1227)
  ;['source_winding', 'relay', 'arcane_pedestal', 'tempered_plate', 'neural_circuit_basic',
    'drive_unit', 'neural_circuit_advanced', 'wired_tube'].forEach(id => e.create(`thoughtworks:incomplete_${id}`)
    .displayName(`Incomplete ${id.split('_').map(w => w[0].toUpperCase() + w.substring(1)).join(' ')}`)
    .texture(`thoughtworks:item/incomplete_${id}`))
  e.create('thoughtworks:tempered_plate').displayName('Tempered Steel Plate')
  e.create('thoughtworks:drive_unit').displayName('Drive Unit').rarity('uncommon')
  e.create('thoughtworks:forged_andesite').displayName('Forged Andesite').tooltip(Text.gray('Flint and gravel, pressed hard. Andesite alloy starts here.'))
  e.create('thoughtworks:wired_tube').displayName('Wired Electron Tube').rarity('uncommon').tooltip(Text.gray('An electron tube with its leads on. Ready to take a charge.'))
  e.create('thoughtworks:empty_cortex').displayName('Empty Cortex Shell').maxStackSize(16)
  // Multiblock sketches (Greyson 2026-12-07): found while exploring; each controller recipe needs its sketch, which stays
  // in the grid (keepIngredient on the controller recipe; a self containerItem resolves to air). Text: lore/OUTPOSTS.md. ch1-2 in the lab cache (ch2 moves to Cass's glider shed after release), ch3+ in outpost chests (loot table thoughtworks:outposts/chNN).
  ;[['ring_cradle', 'Sketch: Ring Cradle', ['RING CRADLE, rev. 4. Holds a ring still while the Forge decides whether it likes it.', "Brass frame, shaft in from below, nothing magic near it until it's turning. \u2014 E."]],
    ['source_still', 'Sketch: Source Still', ["SOURCE STILL. Rowan's maths, my plumbing. Steam and source in, crystals and a ring out.", "Do NOT let Brann 'improve' the valve. \u2014 Cass.", 'In the margin: "Footnote: the valve is fine." \u2014 R.']],
    ['quench_forge', 'Sketch: Quench Forge', ["QUENCH FORGE. Finished steel goes in. Current and water go through it.", 'Keep the pool cold. Keep your hands out of the pool. \u2014 Brann.', '(Scorched at one corner.)']],
    ['assembly_hall', 'Sketch: Assembly Hall', ['ASSEMBLY HALL, final plan. Arms along the rail, nobody waits.', 'Build it bigger than you think. You will want it bigger. \u2014 G. (foreman)']],
    ['radiation_scrubber', 'Sketch: Radiation Scrubber', ['BLEED TOWER (draft). Air goes in at the bottom, the bad part stays in the tower. Build this BEFORE the second reactor, not after. \u2014 T.', "Filters are Hazel's. Power is yours. A lot of it."]]
  ].forEach(s => {
    var b = e.create('thoughtworks:sketch_' + s[0]).displayName(s[1]).rarity('uncommon').maxStackSize(1)
      .texture('minecraft:item/paper').tag('thoughtworks:sketches')
    s[2].forEach(l => b.tooltip(Text.gray(l).italic()))
  })
  // Lost Pages: one item, the page id lives in custom_data {page:"cd_1"} (see tools/build_field_guide.py, 80_field_guide.js)
  e.create('thoughtworks:lost_page').displayName('Lost Page').rarity('uncommon').maxStackSize(16)
  e.create('thoughtworks:the_grey_matter').displayName('The Thought Engine').rarity('epic').maxStackSize(1).glow(true)
    .tooltip(Text.lightPurple('Everything you built, folded into one thought.'))
})

StartupEvents.registry('block', e => {
  e.create('thoughtworks:synaptic_alloy_block').displayName('Block of Synaptic Alloy').soundType('metal').mapColor('color_light_gray').hardness(5).resistance(6)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_iron_tool').tagBoth('c:storage_blocks/synaptic_alloy')
  e.create('thoughtworks:grey_matter_block').displayName('Block of Grey Matter').soundType('slime_block').mapColor('color_gray').hardness(1)
    .tagBlock('minecraft:mineable/hoe')
})

StartupEvents.registry('fluid', e => {
  // KubeJS 7: fluid type 'thin' = water-like texture, tinted
  e.create('thoughtworks:liquid_thought', 'thin').displayName('Liquid Thought').tint(0x8f8aa8)
})
