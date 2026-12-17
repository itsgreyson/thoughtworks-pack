// Create ore crushing, ALL metals (Greyson 2026-12-10, option A). Was copper-only (2026-12-09).
// Why: every Create ore-crushing recipe takes a TAG (c:ores/iron ...), so one ore item matches 6-9 recipes (stone, deepslate, blackslag, sculk, gloomslate,
// other planets) with different yields (1.75 / 2.25 / 3.25 crushed) and the machine uses the first match, which depends on recipe order. Audit
// 2026-12-09 measured: iron/gold/zinc first match 2.25, copper 1.75, Deeper Darker variants 3.25 (would win if the order flipped).
// Now every Create metal-ore crushing recipe gives the same: 2 crushed + 25% of a 3rd (2.25), whichever variant the machine picks.
// File name kept (04f_create_copper_cap.js) so it replaces the old copper-only script in place.
ServerEvents.recipes(event => {
  function arr(x) { return x == null ? [] : (Array.isArray(x) ? x : [x]) }
  function tagOf(x) { return x == null ? null : (x.tag || (x.item && x.item.tag) || null) }
  var METAL = /^c:ores\/(iron|copper|gold|zinc|tin|lead|silver|nickel|osmium|uranium|platinum|aluminum|cobalt|tungsten)$/
  var edits = []
  function put(r, j) { edits.push({ id: r.getId(), json: j }) }

  event.forEachRecipe({ type: 'create:crushing' }, function (r) {
    var j = JSON.parse(String(r.json)); var ing = arr(j.ingredients); var t = tagOf(ing[0]); if (!t || !METAL.test(t)) return
    var m = METAL.exec(t)[1]
    var res = arr(j.results); if (!res.length || String(res[0].id).indexOf('crushed_raw_' + m) < 0) return   // skips e.g. nether gold -> nuggets
    res[0].count = 2
    delete res[0].chance
    if (res[1] && String(res[1].id).indexOf('crushed_raw_' + m) >= 0) { res[1].count = 1; res[1].chance = 0.25 }
    else res.splice(1, 0, { id: res[0].id, chance: 0.25 })
    j.results = res; put(r, j)
  })

  edits.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })
})
