// Hub chain A: the Cobble Line (2026-12-19, HUB_ITEMS_PROPOSAL.md, Greyson "do all 5").
// Andesite alloy no longer comes from raw andesite. Flint + gravel are compacted (press over a basin) into Forged Andesite, and the
// mixer takes Forged Andesite + an iron (or zinc) nugget. The millstone is the intended bottleneck: gravel -> flint is a millstone
// recipe, cobble -> gravel too, so the line is millstone, press + basin, mixer, and the crusher cobble byproduct feeds it again.
// Bootstrap: the first alloy (press, millstone, basin, mixer, whisk) comes from the poor-ratio grid fallback below; there is no quest reward.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('create')) return
  var ID = n => 'thoughtworks:ch01/' + n
  // every other way to make alloy from andesite goes (grid, Create mixer, other mods' alloy furnaces); precision-mechanism
  // failures, the 9-alloy block unpack and loot stay.
  event.remove({ id: 'create:mixing/andesite_alloy' })
  event.remove({ id: 'create:mixing/andesite_alloy_from_zinc' })
  event.remove({ id: 'create:crafting/materials/andesite_alloy' })
  event.remove({ id: 'create:crafting/materials/andesite_alloy_from_zinc' })
  event.remove({ id: 'nuclearcraft:alloy_smelter/create/andesite_alloy' })
  event.remove({ id: /^modern_industrialization:compat\/create\/.*andesite_alloy/ })
  event.custom({
    type: 'create:compacting',
    ingredients: [{ item: 'minecraft:flint' }, { item: 'minecraft:gravel' }],
    results: [{ id: 'thoughtworks:forged_andesite' }]
  }).id(ID('forged_andesite'))
  // Fallback (Greyson 2026-12-19): THE way to get the first alloy (no quest reward): a slow grid recipe, enough for the press, millstone, basin and mixer by hand. Shapeless, poor
  // ratio (3 raw andesite + 3 nuggets, against 1 flint + 1 gravel + 1 nugget on the line), no machine recipe, so it cannot be automated cheaply.
  event.shapeless('create:andesite_alloy', ['3x minecraft:andesite', '3x #c:nuggets/iron']).id(ID('andesite_alloy_hand_fallback'))
  event.custom({
    type: 'create:mixing',
    ingredients: [{ item: 'thoughtworks:forged_andesite' }, { tag: 'c:nuggets/iron' }],
    results: [{ id: 'create:andesite_alloy' }]
  }).id(ID('andesite_alloy_mixing'))
  event.custom({
    type: 'create:mixing',
    ingredients: [{ item: 'thoughtworks:forged_andesite' }, { item: 'create:zinc_nugget' }],
    results: [{ id: 'create:andesite_alloy' }]
  }).id(ID('andesite_alloy_mixing_zinc'))
})

// The old lava recipe (2 flint + gravel + lava -> andesite) would also match a basin holding flint + gravel + lava; andesite is not
// an ingredient of anything made here any more, so it goes.
ServerEvents.recipes(event => {
  event.remove({ id: 'create:compacting/andesite_from_flint' })
})
