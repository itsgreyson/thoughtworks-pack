// Recipe-conflict sweep, 2026-12-12 (ch0-4). Every item below was measured on the staged pack in a sandbox: the real RecipeManager returned
// a different recipe than the one the player expects, because two recipes accept the same input. The first match wins, and which one is
// first depends on registry order, so these bugs are silent and can flip when any mod or script is added.
// Report: review/RECIPE_CONFLICT_SWEEP_2026-12-12.md. KubeJS 7 / Rhino: var only, no const/let.
ServerEvents.recipes(function (event) {
  // 1) Quark "trapped chest revert" takes any wooden chest and returns a vanilla trapped chest with no tripwire hook. It was first in the
  //    crafting lookup, so one chest in the grid showed a trapped chest and thoughtworks:basics/chest/from_vanilla (looted chest ->
  //    Sophisticated Storage chest, ch0 storage rule) could never be made. Vanilla trapped chest (chest + tripwire hook) is untouched.
  event.remove({ id: 'quark:building/crafting/trapped_chest_revert' })

  // 2) Create crushing wheel on nether quartz: create_sa's recipe (30% xp nugget, quartz destroyed) beat Oritech's compat recipe
  //    (Mekanism quartz dust). Quartz is a ch1-ch4 bootstrap material; the crusher must not eat it for XP.
  event.remove({ id: 'create_sa:quartz_gem_crushing' })

  // 3) Oritech biosteel leftovers. Biosteel ingots are closed off by 03b_steel_only_foundry.js (steel only from the Foundry), but Oritech's
  //    own biosteel dust (grinder, pulverizer) and biosteel block recipes take #c:ingots/steel, the same input as the steel dust and steel
  //    block recipes, and they won. A steel ingot ground into biosteel dust; nine steel ingots made a biosteel block, never the steel block.
  event.remove({ id: 'oritech:grinder/biosteel' })
  event.remove({ id: 'oritech:pulverizer/biosteel' })
  event.remove({ id: 'oritech:biosteel_blockblock' })

  // 4) Furnace bone: Quark's bone -> 3 bone meal beat/lost against Eidolon's bone -> enchanted ash on the same input; the winner flips
  //    with registry order. Eidolon (ch5) keeps the furnace; bone meal still comes from the crafting grid.
  event.remove({ id: 'quark:tweaks/smelting/bone_meal_utility' })

  // 5) Hexerei altars (ch1 witch line) lost to Eidolon's wooden altar, whose slab/plank tags include Hexerei's mahogany, willow and
  //    witch hazel wood: a Book of Shadows altar craft returned three Eidolon altars. Eidolon's altar now excludes Hexerei woods.
  var HEX = ['mahogany', 'willow', 'witch_hazel']
  var hexWood = []
  HEX.forEach(function (w) {
    ;['planks', 'slab', 'connected', 'polished_planks', 'polished_slab', 'polished_connected', 'polished_layered', 'polished_pillar'].forEach(function (k) {
      hexWood.push({ item: 'hexerei:' + (k.indexOf('polished') === 0 ? 'polished_' + w + k.slice(8) : w + '_' + k) })
    })
  })
  function minus(base, subtracted) { return { type: 'neoforge:difference', base: base, subtracted: { type: 'neoforge:compound', children: subtracted } } }
  var edits = []
  event.forEachRecipe({ id: 'eidolon_repraised:wooden_altar' }, function (r) {
    var j = JSON.parse(String(r.json))
    j.key.x = minus({ tag: 'minecraft:wooden_slabs' }, hexWood)
    j.key.y = minus({ tag: 'minecraft:planks' }, hexWood)
    edits.push({ id: r.getId(), json: j })
  })
  // 6) Forbidden Arcanus Utrem Jar (glass + edelwood planks, ch4 mod) lost to Ice and Fire's empty pixie jar, whose plank slot is any plank.
  event.forEachRecipe({ id: 'iceandfire:jar_empty' }, function (r) {
    var j = JSON.parse(String(r.json))
    j.key.P = minus({ tag: 'minecraft:planks' }, [{ item: 'forbidden_arcanus:edelwood_planks' }, { item: 'forbidden_arcanus:arcane_edelwood_planks' }])
    edits.push({ id: r.getId(), json: j })
  })

  // 7) Create crushing of the non-metal ores. 04f_create_copper_cap.js fixed the metals; the same tag problem hits gems and coal: one ore
  //    item matches 5-7 recipes and the first one wins. Measured: diamond ore gave the Deeper Darker sculk-stone recipe (3 diamonds + 25%
  //    of a 4th = 3.25 per ore) instead of Create's 1 + 75% (1.75), +86%; lapis 15.5 vs 10.5; emerald the blackslag 2.25 vs 1.75.
  //    Every variant now gives what Create's own recipe for that ore gives (stone, deepslate, other planets and other stones are the same).
  var GEMS = {
    'c:ores/diamond': { base: 'create:crushing/diamond_ore', gem: 'minecraft:diamond' },
    'c:ores/emerald': { base: 'create:crushing/emerald_ore', gem: 'minecraft:emerald' },
    'c:ores/lapis': { base: 'create:crushing/lapis_ore', gem: 'minecraft:lapis_lazuli' },
    'c:ores/coal': { base: 'create:crushing/coal_ore', gem: 'minecraft:coal' },
    'c:ores/quartz': { base: 'create:crushing/nether_quartz_ore', gem: 'minecraft:quartz' }
  }
  var baseRes = {}
  event.forEachRecipe({ type: 'create:crushing' }, function (r) {
    for (var t in GEMS) if (GEMS[t].base == String(r.getId())) baseRes[t] = JSON.parse(String(r.json)).results
  })
  event.forEachRecipe({ type: 'create:crushing' }, function (r) {
    var j = JSON.parse(String(r.json))
    var ing = j.ingredients && j.ingredients[0]
    var t = ing && ing.tag
    if (!t || !GEMS[t] || !baseRes[t] || GEMS[t].base == String(r.getId())) return
    var gem = GEMS[t].gem, out = [], baseGem = baseRes[t].filter(function (x) { return String(x.id) == gem })
    if (!baseGem.length) return
    var placed = false
    j.results.forEach(function (x) {
      if (String(x.id) == gem) { if (!placed) { baseGem.forEach(function (b) { out.push(JSON.parse(JSON.stringify(b))) }); placed = true } }
      else out.push(x)
    })
    if (!placed) return
    j.results = out
    edits.push({ id: r.getId(), json: j })
  })

  edits.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })
})
