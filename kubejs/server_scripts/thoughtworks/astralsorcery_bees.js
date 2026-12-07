// Astral Sorcery 2.0 renamed its infuser recipe type (astralsorcery:infuser -> astralsorcery:infusion),
// so Productive Bees' two Astral bee recipes are skipped. Re-add them in the new format.
ServerEvents.recipes(function (event) {
  function beeEgg(type) {
    return { id: 'productivebees:spawn_egg_configurable_bee', count: 1,
      components: { 'minecraft:entity_data': { id: 'productivebees:configurable_bee', type: type } } }
  }
  function infuse(id, input, beeType) {
    event.custom({
      type: 'astralsorcery:infusion', accept_chalice_input: true, consume_multiple_fluids: false,
      duration: 100, fluid_consumption_chance: 0.1, fluid_input: 'astralsorcery:liquid_starlight',
      item_input: input, output: beeEgg(beeType)
    }).id('thoughtworks:astralsorcery/' + id)
  }
  infuse('rock_crystal_bee', { item: 'productivebees:spawn_egg_quarry_bee' }, 'productivebees:rock_crystal')
  infuse('starmetal_bee', { type: 'neoforge:components', items: 'productivebees:spawn_egg_configurable_bee',
    components: { 'minecraft:entity_data': { id: 'productivebees:configurable_bee', type: 'productivebees:iron' } } },
    'productivebees:starmetal')
})
