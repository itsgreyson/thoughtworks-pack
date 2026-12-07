// Entry recipes for the two added magic mods (Greyson, 2026-12-07). Token = the previous chapter's cortex.
// Neo Vitae opens ch7: the Ara Vitae (its altar, the first thing you build) takes an Occult Cortex instead of a furnace.
// Spectrum opens ch12: the three basic Pedestals take a Living Cortex instead of planks. Spectrum's crafting-table recipes
// are spectrum:gated_crafting_shaped, which KubeJS replaceInput may not reach, so those are datapack overrides in
// kubejs/data/spectrum/recipe/crafting_table/pedestal_basic_*.json. Safety net: data/thoughtworks/placement_gate/magic_ch7_ch12.json.
ServerEvents.recipes(event => {
  if (Platform.isLoaded('neovitae')) {
    event.replaceInput({ id: 'neovitae:ara_vitae' }, 'minecraft:furnace', 'thoughtworks:cortex_occult')
  }
})
