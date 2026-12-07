// Botania Revived opens ch3 (Greyson 2026-12-07). Token = the previous chapter's cortex (ch2 = cortex_arcane).
// Everything in Botania starts at the Petal Apothecary, so each apothecary that can be made from vanilla blocks
// takes an Arcane Cortex in its bottom-middle slot as a KEY (kept, 2026-12-07: a team has one cortex and Ring III needs manasteel). (Livingrock and metamorphic apothecaries need Botania flowers,
// so they are already behind this gate.) Safety net: placement_gate/botania.json ("botania": 2).
// No-duplication rule: the Orechid and Orechid Ignem turn stone/netherrack into ores, so their flowers are removed.
// Config cuts (creative, Asgardandelion, Sophisticated upgrades, Thaumaturge 20x boost) are in config/botania-common.toml.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('botania')) return
  var mats = {
    default: 'minecraft:cobblestone', deepslate: 'minecraft:cobbled_deepslate', blackstone: 'minecraft:blackstone',
    nether_brick: 'minecraft:nether_bricks', red_nether_brick: 'minecraft:red_nether_bricks', mossy: 'minecraft:mossy_cobblestone'
  }
  Object.keys(mats).forEach(v => {
    event.remove({ id: 'botania:apothecary_' + v })
    event.shaped('botania:apothecary_' + v, ['CPC', ' C ', 'CXC'], { C: mats[v], P: '#botania:petals', X: 'thoughtworks:cortex_arcane' })
      .keepIngredient('thoughtworks:cortex_arcane').id('thoughtworks:botania/apothecary_' + v)
  })
  ;['botania:petal_apothecary/orechid', 'botania:petal_apothecary/orechid_ignem',
    'botania:floating_orechid', 'botania:floating_orechid_ignem'].forEach(id => event.remove({ id: id }))
  // No-duplication rule: the Conjuration Catalyst doubles items for mana (redstone, quartz, glowstone, coal, ...). All 18 *_dupe go.
  event.remove({ id: /^botania:mana_infusion\/.*_dupe$/ })
})
