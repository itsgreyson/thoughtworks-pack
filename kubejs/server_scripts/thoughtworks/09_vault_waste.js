// Containment Vault waste (Greyson 2026-12-08): the ch9 Vault is the one final sink for radioactive leftovers from every mod,
// and it takes exactly #thoughtworks:vault_waste (DESIGN_RADIATION_SCRUBBER.md section 2). Balance owns this list.
// Add new reactor mods' leftovers here. Mekanism's radioactive waste is a chemical (gas) and Oritech has no waste item, so
// the core Vault must handle chemicals/fluids itself: see the fluid tag below and the note in the hand-off.
ServerEvents.tags('item', event => {
  event.add('thoughtworks:vault_waste', [
    'nuclear_radiation:fallout_dust', 'nuclear_radiation:fallout_dust_block',   // Spire output
    'bigreactors:cyanite_ingot', 'bigreactors:cyanite_block',                    // Extreme Reactors 2 cyanite
    'mekanism:radioactive_waste_barrel'                                          // Mekanism waste barrel
  ])
  // NuclearCraft depleted fuel (every fuel/variant) and spallation waste
  event.add('thoughtworks:vault_waste', /^nuclearcraft:depleted_fuel_/)
  event.add('thoughtworks:vault_waste', /^nuclearcraft:[a-z_]+_spallation_waste$/)
  // Modern Industrialization depleted fuel rods
  event.add('thoughtworks:vault_waste', /^modern_industrialization:[a-z_]+_fuel_rod_depleted$/)
})
ServerEvents.tags('fluid', event => {
  event.add('thoughtworks:vault_waste', ['nuclearcraft:nuclear_waste', 'nuclearcraft:spent_nuclear_waste'])
  event.add('thoughtworks:vault_waste', /^nuclearcraft:(flowing_)?molten_depleted_fuel_/)
})
