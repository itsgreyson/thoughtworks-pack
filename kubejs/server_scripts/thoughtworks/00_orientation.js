// Thoughtworks ch0 Orientation: no content recipes. Only global early-leak gates live here.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch00/' + n

  // Vanilla diamond armor needs steel (steel is chapter 3, Immersive Engineering).
  var armor = {
    diamond_helmet: ['DDD', 'DSD'],
    diamond_chestplate: ['DSD', 'DDD', 'DDD'],
    diamond_leggings: ['DDD', 'DSD', 'D D'],
    diamond_boots: ['D D', 'DSD']
  }
  Object.keys(armor).forEach(k => {
    event.remove({ id: 'minecraft:' + k })
    event.shaped('minecraft:' + k, armor[k], { D: '#c:gems/diamond', S: '#c:ingots/steel' }).id(ID(k))
  })

  // Duplicate early steel routes (steel is ch3, from Immersive Engineering)
  if (Platform.isLoaded('createbigcannons')) event.remove({ id: 'createbigcannons:mixing/alloy_steel' })
  if (Platform.isLoaded('ad_astra')) event.remove({ id: 'ad_astra:alloying/steel_ingot_from_alloying_iron_ingot_and_barrier' })

  // Jetpacks are chapter 4: both strap recipes need an Advanced Neural Circuit
  if (Platform.isLoaded('simplyjetpacks')) {
    event.remove({ id: 'simplyjetpacks:leather_strap' })
    event.shaped('simplyjetpacks:leather_strap', ['LIL', 'LNL'], { L: '#c:leathers', I: '#c:ingots/iron', N: 'thoughtworks:neural_circuit_advanced' }).id(ID('leather_strap'))
  }
  if (Platform.isLoaded('ironjetpacks')) {
    event.remove({ id: 'ironjetpacks:strap' })
    event.shaped('ironjetpacks:strap', [' I ', 'LNL', ' I '], { L: '#c:leathers', I: '#c:nuggets/iron', N: 'thoughtworks:neural_circuit_advanced' }).id(ID('strap'))
  }

  // Mekanism is chapter 4: its entry machine needs an Advanced Neural Circuit (in place, keeps the recipe id)
  if (Platform.isLoaded('mekanism')) {
    event.replaceInput({ id: 'mekanism:metallurgic_infuser' }, 'minecraft:furnace', 'thoughtworks:neural_circuit_advanced')
  }

  // Oritech 2x2 steel (2 iron + 2 coal) bypasses the ch3 steel gate: removed (steel comes from Immersive Engineering in ch3)
  if (Platform.isLoaded('oritech')) {
    event.remove({ id: 'oritech:crafting/alloy/steel' })
  }
})

// No Wandering Trader (Greyson): its trades bypass chapter gates (e.g. higher Iron's inks).
ServerEvents.loaded(function (event) {
  event.server.runCommandSilent('gamerule doTraderSpawning false')
  // Compact Machines ships its room templates as an opt-in datapack; enable it (fails silently if already on).
  event.server.runCommandSilent('datapack enable "mod/compactmachines:data/compactmachines/datapacks/basic_templates"')
})
