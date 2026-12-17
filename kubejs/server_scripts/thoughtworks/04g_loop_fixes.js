// Loop and cap fixes from the ch0-4 recipe audit (Greyson approved 2026-12-10). Reload-safe. KubeJS 7: var only.
ServerEvents.recipes(event => {
  // 1. String <-> cobweb loop: Create sequenced assembly makes a cobweb from 5 string, Mekanism enriching turned a cobweb into 9 string (x1.8 per trip). Now 4.
  event.remove({ id: 'mekanism:enriching/string' })
  event.custom({ type: 'mekanism:enriching', input: { item: 'minecraft:cobweb', count: 1 }, output: { id: 'minecraft:string', count: 4 } }).id('mekanism:enriching/string')

  // 2. Mekanism uranium: 3 raw -> 4 shards (was 8). Every other raw/ore/block route is brought down to the same ~1.33 per raw (Oritech ore -> 2 raw stays the ore line):
  //    injecting raw 3->4 shards, block 24->12, ore 4->2; purifying raw 2->1 clump, block 18->9, ore 3->2; dissolution slurry raw 2000->800 per 3 raw (= 4 crystals), block 6000->2400, ore 1000->400.
  //    Without the dissolution/purifying caps the 5x chain still gave 3.3 crystals per raw, so capping injecting alone would have done nothing.
  var U = {
    'mekanism:processing/uranium/shard/from_raw_ore': 4, 'mekanism:processing/uranium/shard/from_raw_block': 12, 'mekanism:processing/uranium/shard/from_ore': 2,
    'mekanism:processing/uranium/clump/from_raw_ore': 1, 'mekanism:processing/uranium/clump/from_raw_block': 9, 'mekanism:processing/uranium/clump/from_ore': 2,
    'mekanism:processing/uranium/slurry/dirty/from_raw_ore': 800, 'mekanism:processing/uranium/slurry/dirty/from_raw_block': 2400, 'mekanism:processing/uranium/slurry/dirty/from_ore': 400
  }
  var edits = []
  event.forEachRecipe({ id: /^mekanism:processing\/uranium\/(shard|clump|slurry\/dirty)\/from_(raw_ore|raw_block|ore)$/ }, function (r) {
    var v = U[String(r.getId())]; if (v == null) return
    var j = JSON.parse(String(r.json))
    if (j.output.count != null) j.output.count = v; else j.output.amount = v
    edits.push({ id: r.getId(), json: j })
  })
  edits.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })


  // 2b. Oritech clump compat recipes: Mekanism uranium clumps (the only clumps that exist before ch6) fed three Oritech recipes that multiplied them again
  //     (water centrifuge clump -> 3 dust, splashing -> 2 dust, dry centrifuge -> 2 dust + a guaranteed small plutonium dust). Measured by the 2026-12-10 re-check:
  //     with 2b missing, ore -> 2 raw -> clumps -> dust was still 8x at ch3. Now clump -> 1 dust; the plutonium byproducts are removed (nothing in the pack uses
  //     them before the nuclear chapters; delete the filter line below to keep them).
  var OU = /^oritech:(splashing\/compat\/create\/uraniumclump|centrifuge\/compat\/clump\/crushed_uranium|centrifuge\/fluid\/compat\/clumpwet\/crushed_uranium)$/
  var edits2 = []
  event.forEachRecipe({ id: OU }, function (r) {
    var j = JSON.parse(String(r.json)); var out = []
    j.results.forEach(function (x) { if (String(x.id).indexOf('plutonium') >= 0) return; if (String(x.id) === 'mekanism:dust_uranium') x.count = 1; out.push(x) })
    j.results = out; edits2.push({ id: r.getId(), json: j })
  })
  edits2.forEach(function (e) { event.remove({ id: e.id }); event.custom(e.json).id(e.id) })

  // 3. Mekanism Advanced Control Circuit is machine-only: the crafting-grid recipe is gone, the Metallurgic Infuser recipe (mekanism:control_circuit/infused_advanced) stays.
  event.remove({ id: 'mekanism:control_circuit/advanced' })
})
