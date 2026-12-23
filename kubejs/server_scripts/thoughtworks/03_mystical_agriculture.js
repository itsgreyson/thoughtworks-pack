// Mystical Agriculture entry (ch3). Greyson 2026-12-05: the Infusion Altar needs one Arcane Cortex (ch2 result),
// so the seed ritual opens after ch2. Pedestals stay cheap: source gem + brass.
// Per-seed knowledge check is a core hook (DESIGN_KNOWLEDGE section 4), not done here.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch03/ma/' + n
  event.remove({ id: 'mysticalagriculture:infusion_altar' })
  event.remove({ id: 'mysticalagriculture:infusion_pedestal' })
  event.shaped('mysticalagriculture:infusion_altar', ['GXG', ' S ', 'SSS'], {
    G: '#c:ingots/gold', X: 'thoughtworks:cortex_arcane', S: 'minecraft:stone'
  }).keepIngredient('thoughtworks:cortex_arcane').id(ID('infusion_altar')) // key, kept: the team's only Arcane Cortex also feeds Forge stage 3
  event.shaped('mysticalagriculture:infusion_pedestal', ['BGB', ' S ', ' S '], {
    B: 'create:brass_ingot', G: 'ars_nouveau:source_gem', S: 'minecraft:stone'
  }).id(ID('infusion_pedestal'))
})

// Review H1 stopgap (2026-12-07), until the core altar knowledge hook exists.
// 1. Closure list (DESIGN_KNOWLEDGE.md section 6): no seeds for crafted alloys, signature products, planet/End metals,
//    or mods that aren't in the pack. Removed by OUTPUT (seed recipes are infusion rituals) and hidden in JEI.
// 2. Each higher essence tier takes the token of the chapter it opens in, held back by keepIngredient (a key, not a cost).
ServerEvents.recipes(event => {
  // keep in sync with the list in client_scripts/thoughtworks_jei.js (inline so a /reload is enough)
  var CLOSED = [
    // crafted alloys and signature products
    'steel', 'brass', 'bronze', 'electrum', 'invar', 'constantan', 'signalum', 'lumium', 'enderium',
    'conductive_alloy', 'energetic_alloy', 'vibrant_alloy', 'pulsating_alloy', 'redstone_alloy', 'soularium', 'end_steel',
    'dark_steel', 'energized_steel', 'refined_glowstone', 'refined_obsidian', 'fluix', 'sky_stone',
    'blazing_crystal', 'niotic_crystal', 'spirited_crystal', 'nitro_crystal', 'compressed_iron', 'pig_iron',
    'ironwood', 'knightmetal', 'fiery_ingot', 'awakened_draconium', 'nether_star', 'dragon_egg', 'netherite',
    'amethyst_bronze', 'copper_alloy', 'rose_gold', 'quartz_enriched_iron', 'grains_of_infinity', 'hop_graphite',
    'graphite', 'cyanite', 'flux_infused_ingot', 'flux_infused_gem', 'soulium',
    // End/planet metals: mined until Replication (ch13)
    'draconium',
    // mods not in the pack
    'manasteel', 'elementium', 'terrasteel', 'gaia_spirit', 'manyullyn', 'queens_slime', 'hepatizon', 'slimesteel',
    'starmetal', 'rock_crystal', 'neutronium',
    // no ore line (Greyson 2026-12-09): aluminum (IE gone), iridium (MI route). Silver stays open: raw via 03p_ma_ore.js
    'aluminum', 'iridium'
  ]
  CLOSED.forEach(n => {
    event.remove({ output: 'mysticalagriculture:' + n + '_seeds' })
    event.remove({ id: 'mysticalagriculture:seed/infusion/' + n })
  })
  // Quest audit M-07: Prudentium is the chapter 4 tier, so its token is the Steel Cortex or any later cortex (later ones
  // consume it). The basic circuit opened it a whole chapter early.
  var tiers = [
    // [result, input essence, token, chapter]
    ['mysticalagriculture:prudentium_essence', 'mysticalagriculture:inferium_essence', '#thoughtworks:prudentium_token', 4],
    ['mysticalagriculture:tertium_essence', 'mysticalagriculture:prudentium_essence', 'thoughtworks:cortex_network', 6],
    ['mysticalagriculture:imperium_essence', 'mysticalagriculture:tertium_essence', 'thoughtworks:cortex_beyond', 8],
    ['mysticalagriculture:supremium_essence', 'mysticalagriculture:imperium_essence', 'thoughtworks:cortex_power', 10],
    ['mysticalagradditions:insanium_essence', 'mysticalagriculture:supremium_essence', 'thoughtworks:cortex_martian', 11]
  ]
  tiers.forEach(t => {
    event.remove({ output: t[0], type: 'minecraft:crafting_shaped' })
    event.shaped(t[0], [' E ', 'ECE', 'KE '], { E: t[1], C: '#mysticalagriculture:infusion_crystals', K: t[2] })
      .keepIngredient(t[2]).id('thoughtworks:ch' + (t[3] < 10 ? '0' : '') + t[3] + '/ma/' + t[0].split(':')[1])
  })
})

// Every cortex from Steel up counts as the Prudentium token (see the tiers above).
ServerEvents.tags('item', event => {
  ;['steel', 'industrial', 'network', 'occult', 'beyond', 'power', 'martian', 'inner', 'lunar', 'life', 'glacio', 'draconic']
    .forEach(c => event.add('thoughtworks:prudentium_token', 'thoughtworks:cortex_' + c))
})
