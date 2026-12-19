// Steel comes ONLY from the Oritech Foundry (Greyson 2026-12-09). Every other route that makes a steel ingot out of
// non-steel inputs is removed: other mods' alloy furnaces, blast furnaces, EnderIO alloy smelter, grid crafting, Mystical
// Agriculture, Productive Bees, melt-and-cast loops. Conversions that start from steel (nuggets, blocks, packers, plate and
// dust smelting) stay. The Foundry's own recipes are in 03_steel_and_sparks.js (iron + coal dust) and here (biopolymer + iron).
ServerEvents.recipes(event => {
  var P = 'thoughtworks:ch03/'
  var IDS = [
    'nuclearcraft:alloy_smelter/steel_charcoal', 'nuclearcraft:alloy_smelter/steel', 'nuclearcraft:alloy_smelter/steel_ingots',
    'nuclearcraft:ingot_former/steel', 'nuclearcraft:kugelblitz_chamber/ingots_steel',
    'createbigcannons:compacting/forge_steel_ingot', 'evolvedmekanism:solidifying/steel/to_ingot',
    'oritech:compat/enderio/alloy/steel', 'oritech:compat/enderio/alloy/biosteel',
    'enderio:smelting/oritech/biosteel_ingot_from_smelting_biosteel_dust',
    'oritech:biosteel_ingot_from_smelting_biosteel_dust', 'oritech:biosteel_ingot_from_blasting_biosteel_dust',
    'productivebees:centrifuge/oritech/honeycomb_biosteel', 'productivebees:centrifuge/alloys/honeycomb_steel',
    'modern_industrialization:materials/blast_furnace/steel', 'modern_industrialization:materials/blast_furnace/steel_with_carbon',
    'ad_astra:steel_ingot', 'mysticalagriculture:essence/common/steel_ingot',
    // steel dust makers (dust smelts to an ingot in NuclearCraft/EnderIO recipes)
    'mekanism:processing/steel/enriched_iron_to_dust', 'oritech:compat/mekanism/infusing/biosteel_dust',
    'modern_industrialization:materials/mixer/uncooked_steel_dust', 'modern_industrialization:materials/uncooked_steel_dust'
  ]
  IDS.forEach(function (id) { event.remove({ id: id }) })
  if (Platform.isLoaded('oritech')) {
    event.remove({ id: 'oritech:foundry/alloy/biosteel' })
    event.custom({
      type: 'oritech:foundry', time: 1200,
      ingredients: [{ item: 'oritech:raw_biopolymer' }, { tag: 'c:storage_blocks/iron' }],
      results: [{ id: 'mekanism:ingot_steel', count: 4 }]
    }).id(P + 'foundry_steel_biopolymer')
  }
})
