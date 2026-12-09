// Study Lens (core 0.1.70): a key item, not consumed. Held in one hand with a stack of samples in the other, the Forge
// studies the sample and the team learns that resource, which unlocks Mystical Agriculture seeds at the Infusion Altar.
// Cheap on purpose (DESIGN_KNOWLEDGE.md): glass and brass, nothing gated.
ServerEvents.recipes(event => {
  if (!Item.exists('thoughtworks:study_lens')) return
  event.shaped('thoughtworks:study_lens', [' B ', 'BGB', ' B '], {
    B: 'create:brass_sheet', G: 'minecraft:glass_pane'
  }).id('thoughtworks:ch03/study_lens')
})
