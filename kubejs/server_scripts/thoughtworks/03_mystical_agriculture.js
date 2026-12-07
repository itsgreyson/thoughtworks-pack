// Mystical Agriculture entry (ch3). Greyson 2026-12-05: the Infusion Altar needs one Arcane Cortex (ch2 result),
// so the seed ritual opens after ch2. Pedestals stay cheap: source gem + brass.
// Per-seed knowledge check is a core hook (DESIGN_KNOWLEDGE section 4), not done here.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch03/ma/' + n
  event.remove({ id: 'mysticalagriculture:infusion_altar' })
  event.remove({ id: 'mysticalagriculture:infusion_pedestal' })
  event.shaped('mysticalagriculture:infusion_altar', ['GXG', ' S ', 'SSS'], {
    G: '#c:ingots/gold', X: 'thoughtworks:cortex_arcane', S: 'minecraft:stone'
  }).id(ID('infusion_altar'))
  event.shaped('mysticalagriculture:infusion_pedestal', ['BGB', ' S ', ' S '], {
    B: 'create:brass_ingot', G: 'ars_nouveau:source_gem', S: 'minecraft:stone'
  }).id(ID('infusion_pedestal'))
})
