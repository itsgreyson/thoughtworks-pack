// Evolved Mekanism (Greyson 2026-12-07): one Mekanism tier per planet chapter. Every tier item (factories, tier
// installers, cables, cells) needs that tier's control circuit, so the circuits carry the planet metal in their
// empty corners: Overclocked = ostrum (Mars, ch10), Quantum = calorite (Venus, ch12), Dense = calorite blocks +
// a Glacio Cortex (ch14; Glacio has no unique metal), Multiversal = calorite blocks (needs Dense circuits anyway).
// The Creative tier has no alloy recipe, so it stays creative-only. The Capturing Unit (spawn eggs from kills)
// is mob duplication and is removed. Safety net: placement_gate/tech_adds.json ("evolvedmekanism": 9).
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('evolvedmekanism')) return
  var c = {
    overclocked: { A: '#evolvedmekanism:alloys/hypercharged', C: '#c:circuits/ultimate', M: 'ad_astra:ostrum_plate', N: 'ad_astra:ostrum_plate' },
    quantum: { A: '#evolvedmekanism:alloys/subatomic', C: '#c:circuits/overclocked', M: 'ad_astra:calorite_plate', N: 'ad_astra:calorite_plate' },
    dense: { A: '#evolvedmekanism:alloys/singular', C: '#c:circuits/quantum', M: 'ad_astra:calorite_block', N: 'thoughtworks:cortex_glacio' },
    multiversal: { A: '#evolvedmekanism:alloys/exoversal', C: '#c:circuits/dense', M: 'ad_astra:calorite_block', N: 'ad_astra:calorite_block' }
  }
  Object.keys(c).forEach(t => {
    event.remove({ id: 'evolvedmekanism:control_circuit/' + t })
    var r = event.shaped('evolvedmekanism:' + t + '_control_circuit', ['MAM', 'ACA', 'MAN'], c[t])
    if (t == 'dense') r.keepIngredient('thoughtworks:cortex_glacio') // cortex is a key
    r.id('thoughtworks:evolvedmekanism/' + t + '_control_circuit')
  })
  event.remove({ id: 'evolvedmekanism:module_capturing_unit' })
})
