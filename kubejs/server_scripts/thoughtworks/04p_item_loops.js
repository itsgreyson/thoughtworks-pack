// Item generation fixes, chapters 0-5 (Greyson 2026-12-25: close the free-item loops, leave farms a player has to build). KubeJS 7: var only.
// Rule check: tools/check_items.py on a private-server recipe dump. The metal ore SAG recipes are fixed in 04e_ore_caps.js, because scripts cannot see each other's new recipes.
// Rule 1: one ore gives at most about double until the chapter 6 clump step.
ServerEvents.recipes(event => {
  var redo = []
  function edit(filter, fn) {
    event.forEachRecipe(filter, r => { var j = JSON.parse(String(r.json)); if (fn(j, String(r.getId())) !== false) redo.push([String(r.getId()), j]) })
  }
  // Create's crushed raw metals sit in Oritech's clump tags, so the chapter 6 gem step took them from chapter 3 (3.4 ingots per ore).
  // Only the five gem recipes change; the tags stay, so washing and the zinc, osmium and uranium centrifuge recipes keep working.
  ;['iron', 'copper', 'gold', 'nickel', 'platinum'].forEach(m => {
    var clumps = [{ item: 'oritech:' + m + '_clump' }]
    if (Item.exists('mekanism:clump_' + m)) clumps.push({ item: 'mekanism:clump_' + m })
    edit({ id: 'oritech:centrifuge/clump/' + m }, j => { j.ingredients = [clumps.length > 1 ? clumps : clumps[0]] })
  })
  // Nether quartz ore: 3 in the Oritech grinder, 2 like every other ore.
  edit({ id: 'oritech:grinder/quartzore' }, j => { j.results[0].count = 2 })
  // Lapis haunted into prismarine and crushed gave 34 quartz per lapis ore. Crystals now give 1 quartz at 10%, about 2 per lapis ore.
  edit({ id: 'create:crushing/prismarine_crystals' }, j => { j.results = [{ id: 'minecraft:quartz', chance: 0.1 }].concat(j.results.filter(x => x.id != 'minecraft:quartz')) })
  // EnderIO grinding balls multiplied every main output by up to 1.75: ore, raw metal, coal, blaze rods. Balls now only save power.
  // The metal ore recipes come from 04e_ore_caps.js, which needs the same line itself.
  edit({ type: 'enderio:sag_milling' }, (j, id) => { if (j.bonus == 'none' || j.bonus == 'chance_only') return false; j.bonus = 'none' })
  // Coal or charcoal to 1.1 dust, dust smelts back to 1 coal: endless fuel (64 coal gave 133 dust with a ball).
  redo.forEach(x => { if (x[0] == 'enderio:sag_milling/coal') x[1].outputs = x[1].outputs.filter((o, i) => i != 1) })
  // Quartz to 1.1 dust, dust smelts back to 1 quartz: endless quartz.
  edit({ id: 'enderio:sag_milling/quartz' }, j => { j.outputs = [j.outputs[0]]; j.bonus = 'none' })
  // Mithril: 3 raw per ore and 2 scraps per raw made 6 scraps per ore. Now 2 and 1.
  edit({ id: /^oritech:(pulverizer|grinder)\/compat\/ironsspellbooks\/rawmithril$/ }, j => { j.results[0].count = 2 })
  edit({ id: 'oritech:foundry/alloy/compat/ironsspellbooks/mithrilscrap' }, j => { j.results[0].count = 2 })
  // Integrated Dynamics squeezers (chapter 5): flat 2 per ore. Five blaze powder per rod fed an endless rod loop, now 4.
  edit({ id: /^integrateddynamics:(mechanical_)?squeezer\/ore\/(raw_\w+|quartz|gem_quartz)$/ }, j => { var o = j.output_items[0]; (o.tag || o.item).count = 2; j.output_items = [o] })
  edit({ id: 'integrateddynamics:mechanical_squeezer/convenience/minecraft_blaze_powder' }, j => { j.output_items[0].item.count = 4 })
  // Rule 2: no recipe loop returns more than it takes.
  edit({ id: 'createaddition:mixing/netherrack' }, j => { var f = j.ingredients.filter(x => x.item == 'create:cinder_flour')[0]; j.ingredients.push(f) })
  event.remove({ id: 'create_new_age:mixing/thorium' })
  event.remove({ id: /^create:cutting\/.*eidolon_repraised\/polished_to_polished_planks$/ })
  // Rule 3: Mystical Agriculture metals come back as ore only (9 essence). These four stones crushed into 3.6 to 14 ingots per essence.
  ;['crimsite', 'asurine', 'veridium', 'ochrum'].forEach(s => event.remove({ id: 'mysticalagriculture:essence/create/' + s }))
  // Rule 4: no ore finders.
  event.remove({ id: 'botania:divining_rod' })
  redo.forEach(x => { event.remove({ id: x[0] }); event.custom(x[1]).id(x[0]) })
  console.info('item loop fixes: ' + redo.length + ' recipes')
})
