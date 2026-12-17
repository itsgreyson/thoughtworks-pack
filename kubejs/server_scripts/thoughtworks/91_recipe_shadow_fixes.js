// Test pass 2026-12-11: a 1-ingot shapeless recipe from another mod shadowed vanilla iron nuggets.
// Trash Cans Forever "train_bin" = shapeless #c:ingots/iron, identical to minecraft:iron_nugget (1 ingot -> 9 nuggets).
// The game takes the first match, so an iron ingot in the grid made a Train Bin and nuggets could not be hand-crafted.
// KubeJS 7 (Rhino): var only.
ServerEvents.recipes(function (event) {
    event.remove({ id: 'trashcans_forever:train_bin_recipe' })
    // keep the bin, but on a pattern that cannot collide with a single ingot.
    // 2026-12-12 sweep: the first pattern here (I I / III / III) IS the iron chestplate, which always won and left the bin uncraftable.
    // Checked against every grid recipe in the pack (20,788) in the sandbox: III / III / I I collides with nothing.
    event.shaped('trashcans_forever:train_bin', ['III', 'III', 'I I'], { I: '#c:ingots/iron' })
    // The black bin (black dye + iron ingot, shapeless) was shadowed by ExtendedCrafting's black iron ingot (same two inputs).
    // Keep the black iron ingot, and make the black bin a dye on a plain train bin.
    event.remove({ id: 'trashcans_forever:black_train_bin_recipe' })
    event.shapeless('trashcans_forever:black_train_bin', ['trashcans_forever:train_bin', 'minecraft:black_dye'])
})
