// Entry recipes for mods that only had a placement gate (review N9, 2026-12-07). A placement gate can be bypassed
// (a Schematicannon places blocks for you), so each mod's key parts also need its chapter token in the recipe.
// Token = the cortex made in the chapter BEFORE the one the mod opens in. "keep" = the token is a key held in the
// grid and returned. Since 840e63e every cortex is a key (a team gets one per chapter; only Forge stages consume it).
ServerEvents.recipes(event => {
  var swap = (out, count, pattern, key, token, keep, chapter) => {
    // aeronautics: shaped only, so its wooden<->andesite propeller swaps (shapeless) stay. Others: every recipe
    // (Solar Flux builds its recipes in code; the type may not be vanilla shaped).
    event.remove(out.indexOf('aeronautics:') == 0 ? { output: out, type: 'minecraft:crafting_shaped' } : { output: out })
    key.K = token
    var r = event.shaped(count > 1 ? count + 'x ' + out : out, pattern, key)
    if (keep) r.keepIngredient(token)
    r.id('thoughtworks:ch' + (chapter < 10 ? '0' : '') + chapter + '/entry/' + out.replace(':', '/'))
  }

  // Create Aeronautics: ch5 (Greyson 2026-12-07) -> Industrial Cortex. Lift needs a burner (hot-air envelopes) or a
  // propeller on a bearing; levitite needs End stone (ch12). Envelopes alone don't lift, so they stay ungated.
  var IND = 'thoughtworks:cortex_industrial'
  swap('aeronautics:adjustable_burner', 1, ['SKS', 'SCS', 'ARA'],
    { S: '#c:plates/iron', C: 'create:blaze_burner', A: 'create:andesite_alloy', R: '#c:dusts/redstone' }, IND, true, 5)
  swap('aeronautics:propeller_bearing', 1, [' A ', 'KS ', ' B '],
    { A: '#minecraft:wooden_slabs', S: '#c:plates/iron', B: 'create:brass_casing' }, IND, true, 5)
  swap('aeronautics:gyroscopic_propeller_bearing', 1, [' A ', 'KG ', ' B '],
    { A: '#minecraft:wooden_slabs', G: 'simulated:gyroscopic_mechanism', B: 'create:brass_casing' }, IND, true, 5)
  swap('aeronautics:smart_propeller', 2, ['P ', 'GK', 'B '],
    { P: 'create:propeller', G: 'simulated:gyroscopic_mechanism', B: 'create:brass_casing' }, IND, true, 5)
  swap('aeronautics:andesite_propeller', 1, ['PK', 'C ', 'S '],
    { P: 'create:propeller', C: '#minecraft:wooden_slabs', S: 'create:shaft' }, IND, true, 5)
  swap('aeronautics:steam_vent', 1, ['GK', 'C '],
    { G: '#c:plates/gold', C: 'minecraft:copper_block' }, IND, true, 5)

  // Solar Flux: ch9 -> Lunar Cortex. Tier 1 panel; every higher tier is made from the tier below.
  // Output nerf stays a ch9 job (DESIGN.md: passive power stays modest).
  // Solar Flux registers its recipes in code: remove-by-output misses them, remove by id instead.
  event.remove({ id: 'solarflux:solar_panel_1' })
  event.remove({ id: 'solarflux:sp_1' })
  swap('solarflux:sp_1', 1, ['MMM', 'RKR', 'III'],
    { M: 'solarflux:mirror', R: '#c:dusts/redstone', I: '#c:ingots/iron' }, 'thoughtworks:cortex_lunar', true, 9)

  // Productive Bees: ch7 -> Occult Cortex. Combs only become resources in a centrifuge; the powered and heated
  // centrifuges are made from this one. Both vanilla recipes (grindstone + iron, grindstone + cauldron) are replaced.
  event.remove({ id: 'productivebees:centrifuge_cauldron' })
  swap('productivebees:centrifuge', 1, ['IKI', 'IGI', 'III'],
    { I: '#c:ingots/iron', G: 'minecraft:grindstone' }, 'thoughtworks:cortex_occult', true, 7)
})
