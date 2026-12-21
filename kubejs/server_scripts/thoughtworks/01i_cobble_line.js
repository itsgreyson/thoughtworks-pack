// Hub chain A: the Cobble Line (2026-12-19, HUB_ITEMS_PROPOSAL.md, Greyson "do all 5").
// Andesite alloy no longer comes from raw andesite. Flint + gravel are compacted (press over a basin) into Forged Andesite, and the
// mixer takes Forged Andesite + an iron (or zinc) nugget. The millstone is the intended bottleneck: gravel -> flint is a millstone
// recipe, cobble -> gravel too, so the line is millstone, press + basin, mixer, and the crusher cobble byproduct feeds it again.
// Bootstrap: the first alloy (press, millstone, basin, mixer, whisk) comes from the poor-ratio grid fallback below. The mixer needs 30+ RPM and a
// water wheel gives 8: the Wheels and Water quest hands out two large cogwheels (deployer-only otherwise), and a hand crank works too.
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
  // Fallback (Greyson 2026-12-19, tightened 2026-12-21 after the Fable ch1 audit N3): THE way to get the first alloy, by hand only.
  // 3 raw andesite + a whole iron ingot per alloy (the line pays 1 nugget). The id ends in _manual_only, which Create's
  // mixer, press and mechanical crafter skip, so it cannot be automated; with the old id a mixer ran it as fast as the line.
  event.shapeless('create:andesite_alloy', ['3x minecraft:andesite', '#c:ingots/iron']).id(ID('andesite_alloy_hand_fallback_manual_only'))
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

// Fable ch1 audit N1 (2026-12-21): a press over a basin also runs square grid recipes and prefers the one with more ingredients, so
// stacks of gravel and flint became gravel bricks and flint blocks instead of Forged Andesite. Same recipes, ids ending in
// _manual_only: still craftable by hand, skipped by Create machines.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('create')) return
  var ID = n => 'thoughtworks:ch01/' + n
  if (Item.exists('twigs:gravel_bricks')) {
    event.remove({ id: 'twigs:gravel_bricks' })
    event.shaped(Item.of('twigs:gravel_bricks', 4), ['GG', 'GG'], { G: 'minecraft:gravel' }).id(ID('twigs_gravel_bricks_manual_only'))
  }
  if (Item.exists('supplementaries:gravel_bricks')) {
    event.remove({ id: 'supplementaries:gravel_bricks' })
  }
  if (Item.exists('supplementaries:flint_block')) {
    event.remove({ id: 'supplementaries:flint_block' })
    event.shaped('supplementaries:flint_block', ['FFF', 'FFF', 'FFF'], { F: 'minecraft:flint' }).id(ID('flint_block_manual_only'))
  }
})
