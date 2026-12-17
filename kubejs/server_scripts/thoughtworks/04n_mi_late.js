// Modern Industrialization is LATE GAME (Greyson 2026-12-10). It used to open in ch4; Create + Oritech + Mekanism carry the
// early game now, so every early recipe that took an MI part was reworked (04_industrial_revolution.js, 04m_assembly_hall.js).
//
// ONE CONSTANT: the chapter MI opens in is the placement gate value in placement_gate/pack_overrides.json
// ("modern_industrialization": N opens in chapter N+1; 9 = ch10). Extended Industrialization needs MI, so
// placement_gate/tech_adds.json ("extended_industrialization") must be >= that value. The recipe token below is the Forge
// result of the chapter BEFORE the one MI opens in (ch10 needs the ch9 Power Cortex; the same token 08_tech_adds.js uses
// for the Extended Industrialization chain). Change both together to move MI.
//
// Entry recipes (bronze casing, LV hull, bronze boiler) are rebuilt with the token kept in the grid (like the other
// late-mod keys). MI's assembler copies of them skip the token, so they are removed.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('modern_industrialization')) return
  var TW_MI_TOKEN = 'thoughtworks:cortex_power'
  var ID = function (n) { return 'thoughtworks:mi_entry/' + n }

  event.remove({ id: 'modern_industrialization:steam_age/bronze/machine_casing_asbl' })
  event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/bronze/machine_casing' })
  event.shaped('modern_industrialization:bronze_machine_casing', ['PPP', 'PGP', 'PKP'], {
    P: '#c:plates/bronze', G: '#c:gears/bronze', K: TW_MI_TOKEN
  }).keepIngredient(TW_MI_TOKEN).id(ID('bronze_machine_casing'))

  event.remove({ id: 'modern_industrialization:electric_age/hull/lv_machine_hull_asbl' })
  event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/hull/lv_machine_hull' })
  event.shaped('modern_industrialization:basic_machine_hull', [' A ', 'BCB', 'ccc'], {
    A: TW_MI_TOKEN, B: 'modern_industrialization:redstone_battery', c: 'modern_industrialization:tin_cable', C: 'modern_industrialization:steel_machine_casing'
  }).keepIngredient(TW_MI_TOKEN).id(ID('basic_machine_hull'))

  event.remove({ id: 'modern_industrialization:steam_age/bronze/boiler_asbl' })
  event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/bronze/boiler' })
  event.shaped('modern_industrialization:bronze_boiler', ['#T#', '#F#', 'BBB'], {
    B: 'modern_industrialization:fire_clay_bricks', '#': '#c:plates/bronze', T: 'modern_industrialization:bronze_tank', F: TW_MI_TOKEN
  }).keepIngredient(TW_MI_TOKEN).id(ID('bronze_boiler'))
})
