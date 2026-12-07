// Thoughtworks (2026-12-07): every chest and barrel is a Sophisticated Storage one, so hide the vanilla
// chest and barrel from JEI. A looted vanilla chest or barrel still converts 1:1 (01b_basics.js from_vanilla).
RecipeViewerEvents.removeEntries('item', function (event) {
  event.remove('minecraft:chest')
  event.remove('minecraft:barrel')
})
