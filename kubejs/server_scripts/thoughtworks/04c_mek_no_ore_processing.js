// Mekanism ore processing is OFF (Greyson 2026-12-09: "I dont want oritech and mekanism to match if they do the same thing.
// Probably drop the mekanism ore processing since its worth less."). Oritech (pulverizer, refinery, centrifuge, foundry) is the
// ONLY ore-multiplication line; its centrifuge compat recipes already output Mekanism dust for lead, tin and osmium.
// Removed for iron, copper, gold, lead, tin, osmium: ore/raw/ingot -> dust, purifying (clump), injecting (shard),
// dissolution/washing/crystallizing (slurry, crystal), dirty dust, and the combiner's raw -> ore. KEPT: dust smelting to ingots,
// raw/storage-block crafting, uranium and fluorite (fission fuel, hydrofluoric acid), every non-metal chain (coal, diamond, lapis,
// quartz, redstone, refined obsidian/glowstone, steel, bronze, netherite) and everything under lategame.
// KubeJS 7 / Rhino: var only.
ServerEvents.recipes(event => {
  var metals = ['iron', 'copper', 'gold', 'lead', 'tin', 'osmium']
  metals.forEach(function (m) {
    ;['clump', 'shard', 'slurry', 'crystal', 'dirty_dust', 'ore'].forEach(function (stage) {
      event.remove({ id: new RegExp('^mekanism:processing/' + m + '/' + stage + '/') })
    })
    ;['from_ore', 'from_raw_ore', 'from_raw_block', 'from_dirty_dust'].forEach(function (n) {
      event.remove({ id: 'mekanism:processing/' + m + '/dust/' + n })
    })
  })
})
