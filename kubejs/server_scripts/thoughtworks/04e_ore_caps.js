// ORE CAPS (2026-12-09 shortcut hunt). Rule: through ch5 the ONLY ore multiplier is the Oritech pulverizer (1 ore -> 2 raw);
// the ch6 refinery rung (04d, RUNG2_OPEN) is the next one. Measured in the loaded recipe dump, these alternatives beat it
// and stacked on top of it (ore -> 2 raw -> SAG dust x1.8 = 3.6, MI macerator ore -> 3 raw, MI hammer ore -> 4 dust, ...):
//   EnderIO SAG mill      ore -> raw x1.33, raw -> dust x1.8 (+5% tin)
//   MI macerator          ore -> 3 raw, raw -> dust x1.5; MI forge hammer ore -> 2-3 raw or 4 dust, 3 raw -> 4 dust; MI centrifuge raw -> 1.33 dust
//   Oritech grinder       ore -> 2 raw PLUS a free second metal (iron gives nickel, copper gives gold); raw -> clump + 3 small clumps,
//                         which fed the dry centrifuge + foundry (2 gems -> 3 ingots) = 4 ingots per ore at ch3
//   Oritech pulverizer    raw -> dust + 3 small dust (x1.33) on top of the doubling
// Fix: every one of them is capped so that ore -> at most 2 and raw -> at most 1 (same count in, same count out). Create crushing
// (1.75 / deepslate 2.25 crushed per ore) is left as is: it is still about a doubling and Create is the chapter-1 line.
// KubeJS 7 / Rhino: var only.
ServerEvents.recipes(event => {
  var METAL = '(iron|copper|gold|zinc|tin|lead|nickel|silver|aluminum|osmium|uranium|platinum|iridium|tungsten)'
  var ORE_TAG = new RegExp('^(c:ores/' + METAL + '|minecraft:(iron|copper|gold)_ores)$')
  var RAW_TAG = new RegExp('^c:raw_materials/' + METAL + '$')
  var BONUS = /(raw_|dust|ingot|nugget|clump|crushed|gem)/
  function tagOf(x) {
    if (x == null) return null
    if (Array.isArray(x)) return x.length ? tagOf(x[0]) : null
    return x.tag || (x.item && x.item.tag) || null
  }
  function kind(t) { return t == null ? null : (ORE_TAG.test(t) ? 'ore' : (RAW_TAG.test(t) ? 'raw' : null)) }
  function arr(x) { return x == null ? [] : (Array.isArray(x) ? x : [x]) }
  var edits = []
  function put(r, j) { edits.push({ id: r.getId(), json: j }) }

  // ---- EnderIO SAG mill
  event.forEachRecipe({ type: 'enderio:sag_milling' }, function (r) {
    var j = JSON.parse(String(r.json)); var k = kind(tagOf(j.input)); if (!k) return
    var kept = []
    ;arr(j.outputs).forEach(function (o, i) {
      var id = o.item && o.item.id ? o.item.id : ''
      if (i === 0) { o.chance = 1; if (o.item) o.item.count = 1; kept.push(o) } else if (!BONUS.test(id)) kept.push(o)
    })
    j.outputs = kept; j.bonus = 'none'; put(r, j) // grinding balls must not multiply ore
  })

  // ---- Modern Industrialization macerator, centrifuge
  ;['modern_industrialization:macerator', 'modern_industrialization:centrifuge'].forEach(function (ty) {
    event.forEachRecipe({ type: ty }, function (r) {
      var j = JSON.parse(String(r.json)); var ins = arr(j.item_inputs)
      var k = kind(tagOf(ins[0])); if (!k || ins.length !== 1) return
      var inAmt = ins[0].amount || 1, cap = k === 'ore' ? 2 : inAmt
      var outs = arr(j.item_outputs), kept = [], mainSeen = false
      outs.forEach(function (o) {
        var id = o.item || ''
        if (!BONUS.test(id)) { kept.push(o); return }
        if (!mainSeen && (o.probability == null || o.probability >= 1)) { mainSeen = true; o.amount = Math.min(o.amount || 1, cap); kept.push(o) }
        else if (ty === 'modern_industrialization:centrifuge') kept.push(o) // other-material byproducts stay
        // macerator: the extra chance drop is removed
      })
      j.item_outputs = kept; put(r, j)
    })
  })

  // ---- Modern Industrialization forge hammer (hand tool)
  event.forEachRecipe({ type: 'modern_industrialization:forge_hammer' }, function (r) {
    var j = JSON.parse(String(r.json)); var k = kind(tagOf(j.ingredient)); if (!k || !j.result) return
    var inAmt = j.count || 1
    j.result.count = Math.min(j.result.count || 1, k === 'ore' ? 2 : inAmt); put(r, j)
  })

  // ---- Oritech pulverizer + grinder
  ;['oritech:pulverizer', 'oritech:grinder'].forEach(function (ty) {
    event.forEachRecipe({ type: ty }, function (r) {
      var j = JSON.parse(String(r.json)); var k = kind(tagOf(j.ingredients)); if (!k) return
      if (ty === 'oritech:grinder' && k === 'raw') { event.remove({ id: r.getId() }); return } // raw -> clump chain (x1.33 clump, centrifuge, foundry x1.5)
      var res = arr(j.results); if (!res.length) return
      res[0].count = Math.min(res[0].count || 1, k === 'ore' ? 2 : 1)
      j.results = [res[0]]; put(r, j) // drops the free second metal / small dust
    })
  })

  edits.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })
  console.info('[04e] ore caps rewrote ' + edits.length + ' recipes')
})
