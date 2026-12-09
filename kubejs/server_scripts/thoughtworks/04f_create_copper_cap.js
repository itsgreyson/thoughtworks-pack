// PENDING GREYSON'S CALL (2026-12-09): cap Create's copper ore crushing, or accept Create as the early line. Delete this file to accept.
// Separate from 04e_ore_caps.js on purpose so it can be reverted alone.
ServerEvents.recipes(event => {
  function arr(x) { return x == null ? [] : (Array.isArray(x) ? x : [x]) }
  function tagOf(x) { return x == null ? null : (x.tag || (x.item && x.item.tag) || null) }
  var edits = []
  function put(r, j) { edits.push({ id: r.getId(), json: j }) }

  // ---- Create crushing, copper only: this pack's ores all drop ONE raw (Fortune III ~2.2), but Create's copper line gives 5 crushed
  // (stone) / 7 (deepslate) +25% per ore = 2.6-3.6x the pulverizer, at chapter 1-2. Copper now matches iron/gold: 1 + 75% (stone) or 2 + 25% (deep).
  event.forEachRecipe({ type: 'create:crushing' }, function (r) {
    var j = JSON.parse(String(r.json)); var ing = arr(j.ingredients); if (tagOf(ing[0]) !== 'c:ores/copper') return
    var res = arr(j.results); if (!res.length || String(res[0].id).indexOf('crushed_raw_copper') < 0) return
    var deep = /(deepslate|blackslag|sculk|gloomslate|nether|end_stone)/.test(String(r.getId()))
    res[0].count = deep ? 2 : 1
    if (res[1] && String(res[1].id).indexOf('crushed_raw_copper') >= 0) { res[1].count = 1; res[1].chance = deep ? 0.25 : 0.75 }
    j.results = res; put(r, j)
  })

  edits.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })
})
