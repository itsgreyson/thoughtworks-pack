// Entry recipes for the two added magic mods (Greyson, 2026-12-07). Token = the previous chapter's cortex.
// Neo Vitae opens ch7: the Ara Vitae (its altar, the first thing you build) takes an Occult Cortex instead of a furnace.
// Spectrum opens ch12: the three basic Pedestals take a Living Cortex (kept, a key) instead of planks. Safety net: data/thoughtworks/placement_gate/magic_ch7_ch12.json.
ServerEvents.recipes(event => {
  if (Platform.isLoaded('neovitae')) {
    event.remove({ id: 'neovitae:ara_vitae' })
    event.shaped('neovitae:ara_vitae', ['s s', 'sfs', 'ggg'], { s: '#neovitae:vitae_stone', f: 'thoughtworks:cortex_occult', g: '#c:ingots/gold' })
      .keepIngredient('thoughtworks:cortex_occult').id('thoughtworks:neovitae/ara_vitae')
  }
  // Spectrum's three basic pedestals: plain shaped recipes (were gated_crafting_shaped datapack overrides, which
  // cannot keep the cortex). The Living Cortex is the gate; Spectrum's own "spectrum:spectrum" advancement is dropped.
  if (Platform.isLoaded('spectrum')) {
    ;['amethyst', 'citrine', 'topaz'].forEach(g => {
      event.remove({ id: 'spectrum:crafting_table/pedestal_basic_' + g })
      event.shaped('spectrum:pedestal_basic_' + g, ['SSS', 'WTW', 'CRC'], {
        S: g == 'amethyst' ? 'minecraft:amethyst_shard' : 'spectrum:' + g + '_shard', W: 'spectrum:polished_basalt',
        C: 'spectrum:polished_calcite', R: 'minecraft:redstone', T: 'thoughtworks:cortex_life'
      }).keepIngredient('thoughtworks:cortex_life').id('thoughtworks:spectrum/pedestal_basic_' + g)
    })
  }
})
