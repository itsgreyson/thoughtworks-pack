// Greyson 2026-12-10 (regression: a ch4 team could not build the Assembly Hall): oritech:reinforced_carbon_sheet only came from the
// Oritech Refinery (gated ch8). Second route that opens with ch4: a heated Create basin presses four carbon fibre strands with a
// slime-ball binder. The Refinery recipe stays for the late game.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('oritech') || !Platform.isLoaded('create')) return
  var strand = { item: 'oritech:carbon_fibre_strands' }
  event.custom({
    type: 'create:compacting',
    ingredients: [strand, strand, strand, strand, { item: 'minecraft:slime_ball' }],
    results: [{ id: 'oritech:reinforced_carbon_sheet', count: 1 }],
    heat_requirement: 'heated'
  }).id('thoughtworks:ch04/reinforced_carbon_sheet_compacting')
})
