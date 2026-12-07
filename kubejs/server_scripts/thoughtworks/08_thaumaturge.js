// Thaumaturge opens ch8 (Greyson 2026-12-07). Token = the previous chapter's cortex (ch7 = cortex_beyond).
// Every Thaumaturge recipe needs research, and research starts with the Thaumonomicon. Normally you make it by
// throwing Salis Mundus on a bookshelf (a "dust trigger", no ingredients to swap). We remove that trigger and
// craft the book instead: book + Salis Mundus + Cortex of the Beyond. Using the book grants "gotthaumonomicon",
// so the research tree starts as usual. Safety net: placement_gate/thaumaturge_aae.json ("thaumaturge": 7).
// No-duplication rule: the crucible's nugget transmutations (1 nugget + metallum -> 3 nuggets) make metal
// from essentia, so they are removed (same reason Alkahestry was).
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('thaumaturge')) return
  event.remove({ id: 'thaumaturge:dust_trigger/bookshelf_to_thaumonomicon' })
  event.shapeless('thaumaturge:thaumonomicon', ['minecraft:book', 'thaumaturge:salis_mundus', 'thoughtworks:cortex_beyond'])
    .keepIngredient('thoughtworks:cortex_beyond').id('thoughtworks:thaumaturge/thaumonomicon') // cortex is a key, never a cost
  event.remove({ id: 'thaumaturge:crucible/iron_nugget_transmutation' })
  event.remove({ id: 'thaumaturge:crucible/gold_nugget_transmutation' })
  // Machine-only rule: 3 ingots -> 3 iron/brass plates by hand skips the press. Thaumaturge recipes use the
  // c:plates/iron and c:plates/brass tags, so Create/IE pressed plates still work. (Thaumium/void plates stay: no machine makes them.)
  event.remove({ id: 'thaumaturge:plate_iron' })
  event.remove({ id: 'thaumaturge:plate_brass' })
})
