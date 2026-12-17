// Energy audit 2026-12-10 (Greyson approved the recommendations). Recipe side of the audit; data and config sides are
// config/oritech-common.toml, config/powah.json5, config/ironfurnaces-common.toml, data/neoforge/data_maps/item/furnace_fuels.json,
// data/thoughtworks/{fever/zz_energy_audit,placement_gate/energy_audit,study_cost/default}.json.
ServerEvents.recipes(event => {
  // Iron Furnaces generator augment: was stone + redstone + paper + repeater, open from chapter 0. Now it opens with Oritech's first
  // generator (chapter 3): the Arcane Cortex is a kept key, like Botania's apothecary. Furnace tiers are already gated by their own recipes.
  if (Platform.isLoaded('ironfurnaces')) {
    event.remove({ id: 'ironfurnaces:augments/augment_generator' })
    event.shaped('ironfurnaces:augment_generator', ['SRS', 'PXK', 'SRS'], {
      S: '#c:stones', R: '#c:dusts/redstone', P: 'minecraft:paper', X: 'minecraft:repeater', K: 'thoughtworks:cortex_arcane'
    }).keepIngredient('thoughtworks:cortex_arcane').id('thoughtworks:energy/ironfurnaces_augment_generator')
  }
  // AppFlux FE cells let AE2 store energy (up to 256M per cell) from chapter 5 on. AppFlux opens in chapter 9 (placement gate 8),
  // so its two roots take the chapter 8 cortex as a kept key: core_1k (every cell core builds on it) and the flux accessor (the FE bridge).
  if (Platform.isLoaded('appflux')) {
    ;['appflux:1k_core', 'appflux:flux_accessor', 'appflux:flux_accessor_alt'].forEach(id => event.remove({ id: id }))
    event.shaped('appflux:core_1k', ['CRC', 'RLR', 'CRK'], {
      C: '#c:dusts/certus_quartz', R: 'appflux:redstone_crystal', L: 'ae2:logic_processor', K: 'thoughtworks:cortex_lunar'
    }).keepIngredient('thoughtworks:cortex_lunar').id('thoughtworks:energy/appflux_core_1k')
    event.shaped('appflux:flux_accessor', ['GPG', 'CAC', 'PGK'], {
      G: '#c:dusts/glowstone', P: 'appflux:energy_processor', C: '#c:ingots/copper', A: 'ae2:energy_acceptor', K: 'thoughtworks:cortex_lunar'
    }).keepIngredient('thoughtworks:cortex_lunar').id('thoughtworks:energy/appflux_flux_accessor')
  }
})
