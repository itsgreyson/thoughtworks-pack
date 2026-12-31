// Full audit 2026-12-31: smaller bugs both audits found. KubeJS 7 / Rhino: var only.
// Mixed dishes that still had a crafting-grid route [recipe id, output, count, heated, ingredients] (generated from the recipe dump).
var AUDIT_GRID_FOODS = [["forbidden_arcanus:bat_soup","forbidden_arcanus:bat_soup",1,true,[{"tag":"c:mushrooms"},{"item":"minecraft:nether_wart"},{"item":"minecraft:bowl"},{"item":"forbidden_arcanus:bat_wing"}]],["brewinandchewin:quiche_from_bacon","brewinandchewin:quiche",1,false,[{"item":"farmersdelight:cooked_bacon"},{"tag":"c:crops/cabbage"},{"item":"farmersdelight:cooked_bacon"},{"tag":"c:drinks/milk"},{"tag":"brewinandchewin:foods/cheese_wedge"},{"tag":"c:drinks/milk"},{"item":"minecraft:egg"},{"item":"farmersdelight:pie_crust"},{"item":"minecraft:egg"}]],["brewinandchewin:quiche_from_mushroom","brewinandchewin:quiche",1,false,[{"item":"minecraft:brown_mushroom"},{"item":"farmersdelight:cabbage_leaf"},{"item":"minecraft:brown_mushroom"},{"tag":"c:drinks/milk"},{"tag":"brewinandchewin:foods/cheese_wedge"},{"tag":"c:drinks/milk"},{"item":"minecraft:egg"},{"item":"farmersdelight:pie_crust"},{"item":"minecraft:egg"}]],["supplementaries:integration/pancake_fd","supplementaries:pancake",3,false,[{"item":"minecraft:sugar"},{"tag":"c:drinks/milk"},{"tag":"c:foods/dough"},{"tag":"c:eggs"}]],["ars_nouveau:source_berry_pie","ars_nouveau:source_berry_pie",1,false,[{"item":"minecraft:egg"},{"item":"minecraft:sugar"},{"item":"ars_nouveau:magebloom"},{"item":"ars_nouveau:sourceberry_bush"},{"item":"ars_nouveau:sourceberry_bush"},{"item":"ars_nouveau:sourceberry_bush"}]],["ars_nouveau:source_berry_roll","ars_nouveau:source_berry_roll",1,false,[{"item":"minecraft:wheat"},{"item":"minecraft:wheat"},{"item":"minecraft:wheat"},{"item":"ars_nouveau:sourceberry_bush"}]],["rusticdelight:bell_pepper_medley","rusticdelight:bell_pepper_medley",1,false,[{"item":"rusticdelight:stuffed_bell_pepper_green"},{"item":"rusticdelight:stuffed_bell_pepper_yellow"},{"item":"rusticdelight:stuffed_bell_pepper_red"},{"item":"minecraft:bowl"}]],["rusticdelight:dark_bell_pepper_medley","rusticdelight:dark_bell_pepper_medley",1,false,[{"item":"rusticdelight:stuffed_bell_pepper_blue"},{"item":"rusticdelight:stuffed_bell_pepper_purple"},{"item":"rusticdelight:stuffed_bell_pepper_black"},{"item":"minecraft:bowl"}]],["rusticdelight:pale_bell_pepper_medley","rusticdelight:pale_bell_pepper_medley",1,false,[{"item":"rusticdelight:stuffed_bell_pepper_orange"},{"item":"rusticdelight:stuffed_bell_pepper_white"},{"item":"rusticdelight:stuffed_bell_pepper_pink"},{"item":"minecraft:bowl"}]]]

ServerEvents.tags('block', function (event) {
  // Pure Daisy takes logs, but not Botania's own wood: stripping livingwood and turning it back made endless bark, so endless paper.
  // The list is copied id by id, because a removal cannot reach inside a nested tag such as #minecraft:logs.
  event.get('minecraft:logs').getObjectIds().forEach(function (id) {
    var s = String(id)
    if (s.indexOf('botania:') == 0 && s.indexOf('livingwood') >= 0) return
    event.add('thoughtworks:daisy_logs', s)
  })
})

ServerEvents.recipes(function (event) {
  AUDIT_GRID_FOODS.forEach(function (g) {
    event.remove({ id: g[0] })
    var j = { type: 'create:mixing', ingredients: g[4], results: [{ id: g[1], count: g[2] }], processing_time: g[3] ? 200 : 100 }
    if (g[3]) j.heat_requirement = 'heated'
    event.custom(j).id('thoughtworks:mixer_food/' + g[0].replace(':', '/'))
  })
  event.remove({ id: 'minecraft:beetroot_soup' }) // the mixer version already exists
  event.remove({ id: 'rusticdelight:bell_pepper_soup' }) // the heated mixer version from the cooking pot (3 peppers) is the one recipe
  // Endless coal: the SAG mill gave coal dust plus sulfur, and every one of these turned the dust back into coal.
  event.remove({ id: 'neovitae:materials/smelting_coal_dust' })
  event.remove({ id: 'neovitae:materials/blasting_coal_dust' })
  event.remove({ id: 'enderio:smelting/neovitae/materials/smelting_coal_dust' })
  event.remove({ id: 'mekanism:processing/coal/from_dust' })
  event.remove({ id: 'modern_industrialization:materials/coal/compressor/coal' })
  // Endless soul soil: torches haunted into soul torches, then sawn back into torches plus soul soil.
  event.remove({ id: 'mekanism:sawing/soul_torch' })

  event.remove({ id: 'botania:pure_daisy/livingwood' })
  event.custom({ type: 'botania:state_copying_pure_daisy', input: { type: 'tag', tag: 'thoughtworks:daisy_logs' }, output: 'botania:livingwood_log' }).id('thoughtworks:audit/livingwood')

  // NuclearCraft smelted plates back into ingots for 1 XP each: press, smelt, repeat was free experience.
  event.remove({ id: /^nuclearcraft:(smelting|blasting)\/[a-z_]+_plate$/ })
  // Sand back into gravel closed a flint and clay loop with the Crushing Wheels.
  event.remove({ id: 'mekanism:enriching/conversion/sand_to_gravel' })
  // Hand recipes beside the Foundry's cheaper adamant, and a second pump recipe without the silicon.
  event.remove({ id: 'oritech:crafting/alloy/adamant' })
  event.remove({ id: 'oritech:compat/enderio/crafting/pump' })

  // Recipe sweep 12-31: netherite at 12 times vanilla's yield, gold that multiplied through gilded blackstone, sand as silicon.
  event.remove({ id: 'oritech:foundry/alloy/netherite' })
  event.remove({ id: 'mekanism:processing/netherite/ancient_debris_to_dirty_scrap' })
  event.remove({ id: 'mekanism:metallurgic_infusing/blackstone_to_gilded_blackstone' })
  event.remove({ id: 'mekanism:compat/ae2/sand_to_silicon' })
  // Heaters into a Mekanism boiler into Steam Powered engines gave back more power than it took.
  event.remove({ id: 'mekanism:rotary/steam' })
  // Audit L5: the Oritech centrifuge turned redstone into uranium dust from chapter 3.
  event.remove({ id: 'oritech:centrifuge/redstoneuran' })
  // Bronze needs tin: Create Big Cannons mixed it from cinder flour instead.
  event.remove({ id: 'createbigcannons:mixing/alloy_bronze_tinless' })
  event.remove({ id: 'createbigcannons:mixing/alloy_bronze_brass' })
  // New players no longer get this manual, and the mod's own recipe sits in a folder the game does not read.
  event.shapeless('patchouli:guide_book[patchouli:book="advancedperipherals:manual"]', ['minecraft:book', '#computercraft:wired_modem'])
    .id('thoughtworks:audit/peripherals_manual')
})
