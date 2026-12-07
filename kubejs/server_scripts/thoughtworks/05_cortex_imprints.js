// Cortex imprints (review M7, 2026-12-07). Rule since 840e63e: a chapter cortex is a KEY. Crafting-grid recipes hold it
// with keepIngredient; only Forge stages consume it (a team gets one per chapter). Altars and in-world recipes can't give
// an ingredient back, so they take an imprint: Empty Cortex Shell + the cortex (kept) -> imprint. Used by the Astral
// Sorcery altar steps (data/astralsorcery/recipe/altar/*.json, focal_combine/altar_illumination.json).
// Items come from startup_scripts/thoughtworks_items.js (needs a restart), so this file is skipped until they exist.
ServerEvents.recipes(event => {
  var ok = false
  try { ok = !Item.of('thoughtworks:imprint_network').isEmpty() } catch (e) { ok = false }
  if (!ok) return
  ;['create', 'arcane', 'steel', 'industrial', 'network', 'occult', 'beyond', 'power', 'lunar', 'martian', 'inner',
    'glacio', 'life', 'draconic'].forEach(c => {
    event.shapeless('thoughtworks:imprint_' + c, ['thoughtworks:empty_cortex', 'thoughtworks:cortex_' + c])
      .keepIngredient('thoughtworks:cortex_' + c).id('thoughtworks:imprint/' + c)
  })
})
