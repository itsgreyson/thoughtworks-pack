// Free power from water (full audit 2026-12-31, Critical): smelting a water bucket made a Modern Industrialization steam bucket,
// and that steam is in c:steam, so Steam Powered and Oritech steam engines burned it. About 1,380 FE of smelting gave 27,800 FE back.
// The Refinery's lava recipe also gave 4 buckets of steam per bucket of lava; it now gives water in that slot. KubeJS 7 / Rhino: var only.
ServerEvents.recipes(function (event) {
  event.remove({ id: 'modern_industrialization:vanilla_recipes/steam_bucket' })
  event.remove({ output: 'modern_industrialization:steam_bucket' })
  event.remove({ id: 'oritech:refinery/lava' })
  event.custom({ type: 'oritech:refinery', fluidInput: { fluid: 'minecraft:lava' }, ingredients: [], results: [], time: 80, fluidOutputs: [
    { fluid: 'minecraft:water', amount: 4000 }, { fluid: 'oritech:still_sulfuric_acid', amount: 100 }, { fluid: 'oritech:still_sheol_fire', amount: 200 }
  ] }).id('thoughtworks:audit/refinery_lava')
})
