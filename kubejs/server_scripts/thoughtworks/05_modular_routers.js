// Thoughtworks ch3: Modular Routers entry (Greyson 2026-12-09: opens ch3, not ch5; useful for Powah production).
// Entry gate = the router needs a Basic Neural Circuit (the ch3 token). Modules, upgrades and augments keep their own recipes.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('modularrouters')) return
  event.remove({ id: 'modularrouters:modular_router' })
  event.shaped('modularrouters:modular_router', ['IBI', 'NMN', 'IBI'], {
    I: '#c:ingots/steel', B: 'minecraft:iron_bars', M: 'modularrouters:blank_module', N: 'thoughtworks:neural_circuit_basic'
  }).id('thoughtworks:ch03/mr_modular_router')
})
