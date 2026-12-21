// Thoughtworks ch0-1 basics (Greyson, 2026-12-05): by hand costs more, a machine gives the old rate or better.
// The PLANKS and CHESTS arrays come from balance/audit/gen_basics.py (re-run it after mod updates).
// Never touch: crafting table, furnace, torches, bucket, first iron tools and armour, food (Hard survival).
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'basics/' + n
  // 1. Log -> 2 planks by hand (was 4). Create's saw (stripped log -> 6 planks) is untouched.
  var PLANKS = [["ad_astra:aeronos_planks", "ad_astra:aeronos_planks", "#ad_astra:aeronos_caps"], ["ad_astra:glacian_planks", "ad_astra:glacian_planks", "#ad_astra:glacian_logs"], ["ad_astra:strophar_planks", "ad_astra:strophar_planks", "#ad_astra:strophar_caps"], ["aether:skyroot_planks", "aether:skyroot_planks", "#aether:crafts_skyroot_planks"], ["ars_nouveau:archwood_planks", "ars_nouveau:archwood_planks", "#c:logs/archwood"], ["biomesoplenty:dead_planks", "biomesoplenty:dead_planks", "#biomesoplenty:dead_logs"], ["biomesoplenty:empyreal_planks", "biomesoplenty:empyreal_planks", "#biomesoplenty:empyreal_logs"], ["biomesoplenty:fir_planks", "biomesoplenty:fir_planks", "#biomesoplenty:fir_logs"], ["biomesoplenty:hellbark_planks", "biomesoplenty:hellbark_planks", "#biomesoplenty:hellbark_logs"], ["biomesoplenty:jacaranda_planks", "biomesoplenty:jacaranda_planks", "#biomesoplenty:jacaranda_logs"], ["biomesoplenty:magic_planks", "biomesoplenty:magic_planks", "#biomesoplenty:magic_logs"], ["biomesoplenty:mahogany_planks", "biomesoplenty:mahogany_planks", "#biomesoplenty:mahogany_logs"], ["biomesoplenty:maple_planks", "biomesoplenty:maple_planks", "#biomesoplenty:maple_logs"], ["biomesoplenty:palm_planks", "biomesoplenty:palm_planks", "#biomesoplenty:palm_logs"], ["biomesoplenty:pine_planks", "biomesoplenty:pine_planks", "#biomesoplenty:pine_logs"], ["biomesoplenty:redwood_planks", "biomesoplenty:redwood_planks", "#biomesoplenty:redwood_logs"], ["biomesoplenty:umbran_planks", "biomesoplenty:umbran_planks", "#biomesoplenty:umbran_logs"], ["biomesoplenty:willow_planks", "biomesoplenty:willow_planks", "#biomesoplenty:willow_logs"], ["deeperdarker:bloom_planks", "deeperdarker:bloom_planks", "#deeperdarker:bloom_stems"], ["deeperdarker:echo_planks", "deeperdarker:echo_planks", "#deeperdarker:echo_logs"], ["eidolon_repraised:illwood_planks", "eidolon_repraised:illwood_planks", "#eidolon_repraised:illwood_logs"], ["evilcraft:crafting/undead_planks", "evilcraft:undead_planks", "#evilcraft:undead_logs"], ["forbidden_arcanus:aurum_planks", "forbidden_arcanus:aurum_planks", "#forbidden_arcanus:mysterywood_logs"], ["forbidden_arcanus:fungyss_planks", "forbidden_arcanus:fungyss_planks", "#forbidden_arcanus:fungyss_stems"], ["garnished:wood/nut/nut_planks", "garnished:nut_planks", "#garnished:nut_logs"], ["garnished:wood/sepia/sepia_planks", "garnished:sepia_planks", "#garnished:sepia_stems"], ["hexerei:mahogany_planks", "hexerei:mahogany_planks", "hexerei:mahogany_log"], ["hexerei:mahogany_planks_from_stripped_log", "hexerei:mahogany_planks", "hexerei:stripped_mahogany_log"], ["hexerei:mahogany_planks_from_stripped_wood", "hexerei:mahogany_planks", "hexerei:stripped_mahogany_wood"], ["hexerei:mahogany_planks_from_wood", "hexerei:mahogany_planks", "hexerei:mahogany_wood"], ["hexerei:willow_planks", "hexerei:willow_planks", "hexerei:willow_log"], ["hexerei:willow_planks_from_stripped_log", "hexerei:willow_planks", "hexerei:stripped_willow_log"], ["hexerei:willow_planks_from_stripped_wood", "hexerei:willow_planks", "hexerei:stripped_willow_wood"], ["hexerei:willow_planks_from_wood", "hexerei:willow_planks", "hexerei:willow_wood"], ["hexerei:witch_hazel_planks", "hexerei:witch_hazel_planks", "hexerei:witch_hazel_log"], ["hexerei:witch_hazel_planks_from_stripped_log", "hexerei:witch_hazel_planks", "hexerei:stripped_witch_hazel_log"], ["hexerei:witch_hazel_planks_from_stripped_wood", "hexerei:witch_hazel_planks", "hexerei:stripped_witch_hazel_wood"], ["hexerei:witch_hazel_planks_from_wood", "hexerei:witch_hazel_planks", "hexerei:witch_hazel_wood"], ["iceandfire:dreadwood_planks", "iceandfire:dreadwood_planks", "iceandfire:dreadwood_log"], ["integrateddynamics:crafting/menril_planks", "integrateddynamics:menril_planks", "#integrateddynamics:menril_logs"], ["malum:runewood_planks", "malum:runewood_planks", "#malum:runewood_logs"], ["malum:soulwood_planks", "malum:soulwood_planks", "#malum:soulwood_logs"], ["minecraft:acacia_planks", "minecraft:acacia_planks", "#minecraft:acacia_logs"], ["minecraft:birch_planks", "minecraft:birch_planks", "#minecraft:birch_logs"], ["minecraft:cherry_planks", "minecraft:cherry_planks", "#minecraft:cherry_logs"], ["minecraft:crimson_planks", "minecraft:crimson_planks", "#minecraft:crimson_stems"], ["minecraft:dark_oak_planks", "minecraft:dark_oak_planks", "#minecraft:dark_oak_logs"], ["minecraft:jungle_planks", "minecraft:jungle_planks", "#minecraft:jungle_logs"], ["minecraft:mangrove_planks", "minecraft:mangrove_planks", "#minecraft:mangrove_logs"], ["minecraft:oak_planks", "minecraft:oak_planks", "#minecraft:oak_logs"], ["minecraft:spruce_planks", "minecraft:spruce_planks", "#minecraft:spruce_logs"], ["minecraft:warped_planks", "minecraft:warped_planks", "#minecraft:warped_stems"], ["mowziesmobs:jungle_planks_from_clawed_log", "minecraft:jungle_planks", "mowziesmobs:clawed_log"], ["quark:world/crafting/woodsets/ancient/ancient_planks", "quark:ancient_planks", "#quark:ancient_logs"], ["quark:world/crafting/woodsets/azalea/azalea_planks", "quark:azalea_planks", "#quark:azalea_logs"], ["quark:world/crafting/woodsets/blossom/blossom_planks", "quark:blossom_planks", "#quark:blossom_logs"], ["securitycraft:reinforced_acacia_planks", "securitycraft:reinforced_acacia_planks", "#securitycraft:reinforced/acacia_logs"], ["securitycraft:reinforced_birch_planks", "securitycraft:reinforced_birch_planks", "#securitycraft:reinforced/birch_logs"], ["securitycraft:reinforced_cherry_planks", "securitycraft:reinforced_cherry_planks", "#securitycraft:reinforced/cherry_logs"], ["securitycraft:reinforced_crimson_planks", "securitycraft:reinforced_crimson_planks", "#securitycraft:reinforced/crimson_stems"], ["securitycraft:reinforced_dark_oak_planks", "securitycraft:reinforced_dark_oak_planks", "#securitycraft:reinforced/dark_oak_logs"], ["securitycraft:reinforced_jungle_planks", "securitycraft:reinforced_jungle_planks", "#securitycraft:reinforced/jungle_logs"], ["securitycraft:reinforced_mangrove_planks", "securitycraft:reinforced_mangrove_planks", "#securitycraft:reinforced/mangrove_logs"], ["securitycraft:reinforced_oak_planks", "securitycraft:reinforced_oak_planks", "#securitycraft:reinforced/oak_logs"], ["securitycraft:reinforced_spruce_planks", "securitycraft:reinforced_spruce_planks", "#securitycraft:reinforced/spruce_logs"], ["securitycraft:reinforced_warped_planks", "securitycraft:reinforced_warped_planks", "#securitycraft:reinforced/warped_stems"], ["twilightforest:wood/canopy_planks", "twilightforest:canopy_planks", "#twilightforest:canopy_logs"], ["twilightforest:wood/dark_planks", "twilightforest:dark_planks", "#twilightforest:darkwood_logs"], ["twilightforest:wood/mangrove_planks", "twilightforest:mangrove_planks", "#twilightforest:mangrove_logs"], ["twilightforest:wood/mining_planks", "twilightforest:mining_planks", "#twilightforest:mining_logs"], ["twilightforest:wood/sorting_planks", "twilightforest:sorting_planks", "#twilightforest:sortwood_logs"], ["twilightforest:wood/time_planks", "twilightforest:time_planks", "#twilightforest:timewood_logs"], ["twilightforest:wood/transformation_planks", "twilightforest:transformation_planks", "#twilightforest:transwood_logs"], ["twilightforest:wood/twilight_oak_planks", "twilightforest:twilight_oak_planks", "#twilightforest:twilight_oak_logs"], ["undergarden:ancient_root_planks", "undergarden:ancient_root_planks", "undergarden:ancient_root"], ["undergarden:grongle_planks", "undergarden:grongle_planks", "#undergarden:grongle_logs"], ["undergarden:smogstem_planks", "undergarden:smogstem_planks", "#undergarden:smogstem_logs"], ["undergarden:wigglewood_planks", "undergarden:wigglewood_planks", "#undergarden:wigglewood_logs"]]
  PLANKS.forEach(p => {
    event.remove({ id: p[0] })
    event.shapeless(Item.of(p[1], 2), [p[2]]).id(ID('planks/' + p[0].replace(':', '/')))
  })
  // 2. Wooden chests: 4 logs + 4 planks (was 8 planks). Greyson 2026-12-05: every crafted chest is a
  //    Sophisticated Storage chest, so there is one chest to learn and it can be tier-upgraded in place.
  //    The vanilla chest and the wood-variant chests (Quark, Twilight, Ars) can no longer be crafted; a looted
  //    vanilla chest converts 1:1. Recipes that asked for minecraft:chest now take #c:chests/wooden (SS chest added).
  if (Platform.isLoaded('sophisticatedstorage')) {
    event.remove({ id: 'minecraft:chest' })
    event.remove({ output: /^(quark|twilightforest):(?!.*trapped)[a-z_]+_chest$/ })
    event.remove({ id: 'ars_nouveau:archwood_chest' })
    event.remove({ output: 'sophisticatedstorage:chest' })
    // 2026-12-07 playtest: the vanilla-looking 8-plank chest and the 8 logs -> 4 chests recipe were Quark's "mixed"
    // chest recipes and Modern Industrialization's easy chest (other ids, so removing minecraft:chest missed them).
    event.remove({ output: 'minecraft:chest' })
    event.remove({ id: /^quark:building\/crafting\/chests\/mixed_chest/ })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/easy_chest' })
    event.custom({
      // SS's own 'any wood' recipe type (2026-12-07): JEI shows it as the base chest recipe; the wood look follows the planks used
      type: 'sophisticatedstorage:generic_wood_storage', category: 'misc',
      key: { L: { tag: 'minecraft:logs' }, P: { tag: 'minecraft:planks' } },
      pattern: ['LPL', 'P P', 'LPL'],
      result: { count: 1, id: 'sophisticatedstorage:chest', components: { 'sophisticatedstorage:wood_type': 'oak' } }
    }).id(ID('chest/sophisticated'))
    event.custom({
      type: 'minecraft:crafting_shapeless', category: 'misc', ingredients: [{ item: 'minecraft:chest' }],
      result: { count: 1, id: 'sophisticatedstorage:chest', components: { 'sophisticatedstorage:wood_type': 'oak' } }
    }).id(ID('chest/from_vanilla'))
    event.replaceInput({ not: { id: ID('chest/from_vanilla') } }, 'minecraft:chest', '#c:chests/wooden')
    // Barrels (2026-12-07, same rule as chests): one Sophisticated Storage barrel. Greyson: the vanilla barrel shape
    // with logs in the corners (LSL / P P / LSL = 4 logs, 2 slabs, 2 planks).
    // Vanilla, Aether skyroot and every SS wood variant recipe go; a looted vanilla barrel converts 1:1.
    event.remove({ output: 'minecraft:barrel' })
    event.remove({ id: 'aether:skyroot_barrel' })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/assembler/barrel' })
    event.remove({ output: 'sophisticatedstorage:barrel' })
    event.custom({
      type: 'sophisticatedstorage:generic_wood_storage', category: 'misc',
      key: { L: { tag: 'minecraft:logs' }, P: { tag: 'minecraft:planks' }, S: { tag: 'minecraft:wooden_slabs' } },
      pattern: ['LSL', 'P P', 'LSL'],
      result: { count: 1, id: 'sophisticatedstorage:barrel', components: { 'sophisticatedstorage:wood_type': 'oak' } }
    }).id(ID('barrel/sophisticated'))
    event.custom({
      type: 'minecraft:crafting_shapeless', category: 'misc', ingredients: [{ item: 'minecraft:barrel' }],
      result: { count: 1, id: 'sophisticatedstorage:barrel', components: { 'sophisticatedstorage:wood_type': 'oak' } }
    }).id(ID('barrel/from_vanilla'))
    event.replaceInput({ not: { id: ID('barrel/from_vanilla') } }, 'minecraft:barrel', '#c:barrels/wooden')
  } else {
    event.remove({ id: 'minecraft:chest' })
    event.shaped('minecraft:chest', ['LPL', 'P P', 'LPL'], { L: '#minecraft:logs', P: '#minecraft:planks' }).id(ID('chest/minecraft/chest'))
  }
  // Sticks (2026-12-07): Quark's 2 logs -> 16 sticks became 2 logs -> 8; halved to 4 on 2026-12-08 (2 planks -> 2 sticks).
  event.remove({ id: 'quark:tweaks/crafting/utility/misc/easy_sticks' })
  event.shaped(Item.of('minecraft:stick', 4), ['L', 'L'], { L: '#minecraft:logs' }).id(ID('sticks_from_logs'))
  // Drying racks (2026-12-07): Hexerei's herb drying rack is the only one. Twilight Forest's racks can't be placed
  // before its chapter anyway (placement gate), so their recipes only confused players.
  event.remove({ output: /^twilightforest:[a-z_]+_drying_rack$/ })
  if (Platform.isLoaded('create')) {
    // 3. Large cogwheel (2026-12-19, hub items): machine only. The Create deployer (cogwheel + plank) is the only route. No early machine
    //    is built from one, but the mixer needs 30+ RPM and a water wheel gives 8, so the Wheels and Water quest rewards two (2026-12-21).
    //    The hand routes for the small cogwheel and the andesite casing STAY: the press and millstone that start every machine
    //    chain need both, and the deployer that automates them needs a press first (bootstrap, checked 2026-12-19).
    event.remove({ id: 'create:crafting/kinetics/large_cogwheel' })
    event.remove({ id: 'create:crafting/kinetics/large_cogwheel_from_little' })
    // 4. Water wheel: 4 logs + 4 planks + shaft
    event.remove({ id: 'create:crafting/kinetics/water_wheel' })
    event.shaped('create:water_wheel', ['LPL', 'PSP', 'LPL'], { L: '#minecraft:logs', P: '#minecraft:planks', S: 'create:shaft' }).id(ID('water_wheel'))
    // Large water wheel: 8 logs around the water wheel (was 8 planks). Greyson 2026-12-08.
    event.remove({ id: 'create:crafting/kinetics/large_water_wheel' })
    event.shaped('create:large_water_wheel', ['LLL', 'LWL', 'LLL'], { L: '#minecraft:logs', W: 'create:water_wheel' }).id(ID('large_water_wheel'))
    // 6. Piston: andesite alloy instead of the iron ingot
    event.replaceInput({ output: 'minecraft:piston' }, 'minecraft:iron_ingot', 'create:andesite_alloy')  // vanilla, Terralith alt, Aether skyroot
    // 7. Andesite casing: by hand 4 alloy + stripped log -> 2 (2 alloy each); a deployer keeps 1 alloy per casing
    event.remove({ id: 'create:item_application/andesite_casing_from_log' })
    event.remove({ id: 'create:item_application/andesite_casing_from_wood' })
    event.shaped(Item.of('create:andesite_casing', 2), [' A ', 'ALA', ' A '], { A: 'create:andesite_alloy', L: '#c:stripped_logs' }).id(ID('andesite_casing_hand'))
    event.custom({ type: 'create:deploying', ingredients: [{ tag: 'c:stripped_logs' }, { item: 'create:andesite_alloy' }], results: [{ id: 'create:andesite_casing' }] }).id(ID('andesite_casing_deploying'))
    // 8. Belt: 5 dried kelp + 1 leather (was 6 kelp)
    event.remove({ id: 'create:crafting/kinetics/belt_connector' })
    event.shaped('create:belt_connector', ['KKK', 'KLK'], { K: 'minecraft:dried_kelp', L: '#c:leathers' }).id(ID('belt_connector'))
    // 9. Shafts and pipes (Greyson 2026-12-05, card): by hand half the old output. The saw keeps 1 alloy -> 6 shafts
    //    (machine beats hand, same as planks). Cogwheels (shaft + plank) follow the shaft cost.
    event.remove({ id: 'create:crafting/kinetics/shaft' })
    event.shaped(Item.of('create:shaft', 4), ['A', 'A'], { A: 'create:andesite_alloy' }).id(ID('shaft'))
    event.remove({ id: 'create:crafting/kinetics/fluid_pipe' })
    event.shaped(Item.of('create:fluid_pipe', 2), ['SCS'], { S: '#c:plates/copper', C: '#c:ingots/copper' }).id(ID('fluid_pipe'))
    event.remove({ id: 'create:crafting/kinetics/fluid_pipe_vertical' })
    event.shaped(Item.of('create:fluid_pipe', 2), ['S', 'C', 'S'], { S: '#c:plates/copper', C: '#c:ingots/copper' }).id(ID('fluid_pipe_vertical'))
    // 5. Iron parts need a press: hopper, cauldron, rails take iron sheets. The press itself needs no sheet
    //    (shaft + andesite casing + iron block), so nothing here can softlock. Bucket stays vanilla (ch0 quest).
    ;['minecraft:hopper', 'minecraft:cauldron', 'minecraft:rail'].forEach(r => {
      event.replaceInput({ output: r }, 'minecraft:iron_ingot', 'create:iron_sheet')
    })
  }
})

// SS chest counts as a wooden chest everywhere a recipe asks for #c:chests/wooden (backpacks, minecarts, Ring I...)
ServerEvents.tags('item', event => {
  if (Platform.isLoaded('sophisticatedstorage')) {
    event.add('c:chests/wooden', 'sophisticatedstorage:chest')
    event.add('c:barrels/wooden', 'sophisticatedstorage:barrel')
  }
})

// JEI quick-craft (Greyson 2026-12-08): JEI tells Sophisticated Storage chests/barrels apart by wood type, and the
// #c:chests/wooden tag only shows a chest with no wood type, so the "+" button never found the player's oak/spruce/...
// chest. Every recipe that takes the tag now also lists the SS chest (and barrel) in each wood, so JEI matches any of
// them. Crafting by hand was never affected (the tag still matches). Checked on a test server: 26 recipes rewritten.
// The backpack's own recipe is a custom type that replaceInput can't reach, so it is re-added in full.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('sophisticatedstorage')) return
  var woods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped']
  var anyWood = (tag, item) => Ingredient.of(['#' + tag].concat(woods.map(w => item + '[sophisticatedstorage:wood_type="' + w + '"]')))
  event.replaceInput({}, '#c:chests/wooden', anyWood('c:chests/wooden', 'sophisticatedstorage:chest'))
  event.replaceInput({}, '#c:barrels/wooden', anyWood('c:barrels/wooden', 'sophisticatedstorage:barrel'))
  if (Platform.isLoaded('sophisticatedbackpacks')) {
    var chest = [{ tag: 'c:chests/wooden' }]
    woods.forEach(w => chest.push({ type: 'neoforge:components', items: 'sophisticatedstorage:chest', strict: false, components: { 'sophisticatedstorage:wood_type': w } }))
    event.remove({ id: 'sophisticatedbackpacks:backpack' })
    event.custom({
      type: 'sophisticatedbackpacks:basic_backpack', category: 'misc',
      key: { C: chest, L: { tag: 'c:leathers' }, S: { tag: 'c:strings' } },
      pattern: ['SLS', 'SCS', 'LLL'], result: { count: 1, id: 'sophisticatedbackpacks:backpack' }
    }).id('thoughtworks:basics/backpack')
  }
})
