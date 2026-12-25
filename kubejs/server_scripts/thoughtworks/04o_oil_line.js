// Chapter 4 oil by train (core oil/ package). Natural crude is removed from world generation
// (kubejs/data: oritech and pneumaticcraft biome modifiers, ad_astra oil_well biomes), so the only
// oil is field crude: Derrick at a far pond -> train -> Settling Tower.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('oritech') || !Platform.isLoaded('create')) return

  event.shaped('thoughtworks:oil_derrick', ['PMP', 'PUP', 'BIB'], {
    P: '#c:plates/steel', M: 'oritech:motor', U: 'oritech:pump_block',
    I: 'create:portable_fluid_interface', B: '#c:storage_blocks/steel'
  }).id('thoughtworks:oil/derrick')

  event.shaped('thoughtworks:settling_tower', ['PTP', 'PMP', 'BIB'], {
    P: '#c:plates/steel', T: 'create:fluid_tank', M: 'oritech:motor',
    I: 'create:portable_fluid_interface', B: '#c:storage_blocks/steel'
  }).id('thoughtworks:oil/settling_tower')
})
