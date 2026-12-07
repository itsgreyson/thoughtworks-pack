// No hand-tool shortcuts (Greyson, 2026-12-07): plates and wires come from machines, not a hammer or cutters
// in the crafting grid. Every part removed here still has a machine source:
// plates  -> Create Mechanical Press (IE compat recipes for every IE plate), IE Metal Press, MI Forge Hammer
// wires   -> Create Mechanical Saw (IE compat cutting), Create Additions Rolling Mill, IE Metal Press
// rods    -> Create Additions Rolling Mill (needs no rods itself), IE Metal Press (netherite)
// MI rings -> MI Forge Hammer (iron/copper/bronze/tin/gold/steel; needs no ring), MI Compressor (every metal;
//            its copper gear needs a copper ring, which the Forge Hammer makes). Sweep 2026-12-07.
// Rule (Greyson): if the machine that makes an item can be built without that item, the hand recipe goes.
ServerEvents.recipes(event => {
  event.remove({ id: /^immersiveengineering:crafting\/plate_[a-z]+_hammering$/ })
  event.remove({ id: /^immersiveengineering:crafting\/wire_(copper|electrum|aluminum|lead|steel)$/ })
  event.remove({ id: /^immersiveengineering:crafting\/stick_(iron|steel|aluminum|netherite)$/ })
  event.remove({ id: /^modern_industrialization:materials\/[a-z_]+\/craft\/ring$/ })
})
