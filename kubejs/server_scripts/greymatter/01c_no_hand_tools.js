// No hand-tool shortcuts (Greyson, 2026-12-07): plates and wires come from machines, not a hammer or cutters
// in the crafting grid. Every part removed here still has a machine source:
// plates  -> Create Mechanical Press (IE compat recipes for every IE plate), IE Metal Press, MI Forge Hammer
// wires   -> Create Mechanical Saw (IE compat cutting), Create Additions Rolling Mill, IE Metal Press
ServerEvents.recipes(event => {
  event.remove({ id: /^immersiveengineering:crafting\/plate_[a-z]+_hammering$/ })
  event.remove({ id: /^immersiveengineering:crafting\/wire_(copper|electrum|aluminum|lead|steel)$/ })
})
