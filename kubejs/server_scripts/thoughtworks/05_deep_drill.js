// Oritech Deep Drill = the mid-game (ch5-9) alternative to Mystical Agriculture Cultivation for automating raw resources.
// Greyson 2026-12-09. Opens in chapter 5 (placement gate oritech:deep_drill_block = 4, placement_gate/oritech_early.json).
// Cost per ore is 200,000 FE (oritech-common.toml: 20 steps x 10,000 FE). Recipe: the native one needs duratium and a
// heisenberg compensator (endgame Oritech), so it is replaced with ch5 parts; the Industrial Cortex is the key, kept in the grid.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('oritech')) return
  event.remove({ id: 'oritech:crafting/deepdrill' })
  // resource split (Greyson 2026-12-09): gems and dyes belong to Mystical Agriculture, metals to the drill.
  // The gem nodes are also removed from worldgen (data/oritech/worldgen/configured_feature), so no node wastes power.
  ;['diamond', 'emerald', 'lapis'].forEach(o => event.remove({ id: 'oritech:deepdrill/' + o }))
  event.shaped('oritech:deep_drill_block', ['fsf', 'mcm', 'bbb'], {
    f: '#c:plates/steel', s: 'thoughtworks:neural_circuit_advanced', m: 'oritech:motor',
    c: 'thoughtworks:cortex_industrial', b: 'oritech:machine_plating_block'
  }).keepIngredient('thoughtworks:cortex_industrial').id('thoughtworks:ch05/deep_drill')
})
