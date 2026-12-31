// No hand-tool shortcuts (Greyson, 2026-12-07): plates and wires come from machines, not a hammer or cutters
// in the crafting grid. Every part removed here still has a machine source:
// plates  -> Create Mechanical Press (IE compat recipes for every IE plate), IE Metal Press, MI Forge Hammer
// wires   -> Create Mechanical Saw (IE compat cutting), Create Additions Rolling Mill, IE Metal Press
// rods    -> Create Additions Rolling Mill (needs no rods itself), IE Metal Press (netherite)
// MI rings -> MI Forge Hammer (iron/copper/bronze/tin/gold/steel; needs no ring), MI Compressor (every metal;
//            its copper gear needs a copper ring, which the Forge Hammer makes). Sweep 2026-12-07.
// Rule (Greyson): if the machine that makes an item can be built without that item, the hand recipe goes.
ServerEvents.recipes(event => {
  event.remove({ id: /^modern_industrialization:materials\/[a-z_]+\/craft\/ring$/ })
  // Early-game review M8 (2026-12-07):
  // (Industrial Foregoing was removed from the pack 2026-12-09, so its hand-craft gears no longer exist.)
  // - Ad Astra rods: 2 plates -> 4 rods by hand. Rods come from the IE metal press / MI; Ad Astra recipes take the tag.
  event.remove({ id: 'ad_astra:iron_rod' })
  event.remove({ id: 'ad_astra:steel_rod' })
  event.replaceInput({ mod: 'ad_astra' }, 'ad_astra:steel_rod', '#c:rods/steel')
  event.replaceInput({ mod: 'ad_astra' }, 'ad_astra:iron_rod', '#c:rods/iron')
  // - C&A: steel plate on a blast brick skipped the pack's reinforced blast brick recipe (03_steel_and_sparks.js).
})

// M8: EnderIO's iron gear (needs grains of infinity) stays for EnderIO's own recipes but no longer counts as c:gears/iron.
ServerEvents.tags('item', event => {
  event.remove('c:gears/iron', 'enderio:iron_gear')
})

// Audit 12-31: the line above also locked EnderIO's energized gear (so the Soul Binder) behind Modern Industrialization's gear.
ServerEvents.recipes(event => {
  event.replaceInput({ mod: 'enderio' }, '#c:gears/iron', 'enderio:iron_gear')
})
