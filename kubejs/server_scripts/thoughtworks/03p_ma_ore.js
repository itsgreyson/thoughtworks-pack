// Mystical Agriculture metals make ORE, not metal (Greyson 2026-12-09): the ore lines (Oritech/Mekanism) do the multiplying.
// MA's own recipes turned 8 essence straight into 4-6 ingots (bypass). Here a metal essence crafts one ORE BLOCK
// (Greyson 2026-12-09): 9 essence in the full grid -> 1 ore; the Oritech pulverizer then makes 2 raw. Gems/dyes/mob drops stay MA's direct outputs.
// Covered (processing thread): iron, copper, gold, nickel, platinum, lead, tin, osmium, zinc (+ uranium, silver).
// Closed seeds (03_mystical_agriculture.js CLOSED + thoughtworks_jei.js): aluminum, iridium, all alloys.
ServerEvents.recipes(event => {
  // [MA essence recipe id, essence, ore BLOCK candidates (first that exists)]. All are in c:ores/<metal> (or minecraft:*_ores),
  // which the Oritech pulverizer accepts: 1 ore -> 2 raw, then the ore lines multiply by chapter.
  var METALS = [
    ['minecraft/iron_ingot', 'iron', ['minecraft:iron_ore']],
    ['minecraft/copper_ingot', 'copper', ['minecraft:copper_ore']],
    ['minecraft/gold_ingot', 'gold', ['minecraft:gold_ore']],
    ['common/nickel_ingot', 'nickel', ['oritech:nickel_ore', 'modern_industrialization:nickel_ore']],
    ['common/platinum_ingot', 'platinum', ['modern_industrialization:platinum_ore', 'oritech:deepslate_platinum_ore']],
    ['common/lead_ingot', 'lead', ['mekanism:lead_ore', 'modern_industrialization:lead_ore']],
    ['common/tin_ingot', 'tin', ['mekanism:tin_ore', 'modern_industrialization:tin_ore']],
    ['mekanism/osmium_ingot', 'osmium', ['mekanism:osmium_ore']],
    ['common/zinc_ingot', 'zinc', ['create:zinc_ore']],
    ['common/uranium_ingot', 'uranium', ['mekanism:uranium_ore', 'modern_industrialization:uranium_ore']],
    ['common/silver_ingot', 'silver', ['occultism:silver_ore', 'eidolon_repraised:silver_ore', 'iceandfire:silver_ore']]
  ]
  METALS.forEach(m => {
    // always drop the direct-ingot bypass
    event.remove({ id: 'mysticalagriculture:essence/' + m[0] })
    var essence = 'mysticalagriculture:' + m[1] + '_essence'
    var raw = [].concat(m[2]).filter(i => Item.exists(i))[0]
    if (!raw || !Item.exists(essence)) return
    event.shaped('1x ' + raw, ['EEE', 'EEE', 'EEE'], { E: essence })
      .id('thoughtworks:ch03/ma_ore/' + m[1])
  })
})

// Leftover direct-ingot essence recipes for closed seeds / signature items (no seed -> no essence, removed for cleanliness).
ServerEvents.recipes(event => {
  ;['common/aluminum_ingot', 'common/iridium_ingot', 'pneumaticcraft/compressed_iron_ingot',
    'extremereactors2/yellorium_ingot' /* 8 essence -> 4 uranium INGOTS: a direct-ingot bypass of the ore line */].forEach(n =>
    event.remove({ id: 'mysticalagriculture:essence/' + n }))
})
