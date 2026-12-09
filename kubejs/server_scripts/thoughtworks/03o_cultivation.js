// Cultivation (core 0.1.73): Mystical Agriculture crops grow only on Cultivation Soil inside a fed controller's reach.
// Mk I opens in ch3 and Mk II in ch4; Mk III-V recipes come with their chapters (ch6/8/10).
// Each controller is gated by that chapter's circuit (a plain ingredient: the crafting chain itself is the gate).
// Guarded so the script is safe before core 0.1.73 is installed.
ServerEvents.recipes(event => {
  if (!Item.exists('thoughtworks:cultivation_soil')) return
  event.shaped('4x thoughtworks:cultivation_soil', ['BDB', 'DSD', 'BDB'], {
    B: 'create:brass_sheet', D: 'minecraft:dirt', S: 'ars_nouveau:source_gem'
  }).id('thoughtworks:ch03/cultivation_soil')
  event.shaped('thoughtworks:cultivation_controller_1', ['PGP', 'JCJ', 'PTP'], {
    P: '#c:plates/steel', G: 'ars_nouveau:source_gem', J: 'ars_nouveau:source_jar',
    C: 'thoughtworks:neural_circuit_basic', T: 'create:fluid_tank'
  }).id('thoughtworks:ch03/cultivation_controller_1')
  event.shaped('thoughtworks:cultivation_controller_2', ['PCP', 'MKM', 'PSP'], {
    P: '#c:plates/steel', C: 'thoughtworks:neural_circuit_advanced', M: 'create:precision_mechanism',
    K: 'thoughtworks:cultivation_controller_1', S: 'mekanism:steel_casing'
  }).id('thoughtworks:ch04/cultivation_controller_2')
})
