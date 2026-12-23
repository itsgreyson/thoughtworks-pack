var twGateFailsLast = null
// Gate self-test (review M7, 2026-12-07). Gates "fail open": if a mod update changes a recipe, replaceInput silently does
// nothing, or a second recipe for the same item appears, and the item is suddenly ungated. This checks the loaded recipes.
// For every gated item below, EVERY loaded recipe that outputs it must contain its token. Runs at server start and with
// /twgates (ops; run it after a /reload). Failures go to the log and to ops at login.
// Recipes whose type hides its ingredients (rituals, MI assemblers) are listed as "unchecked", not as passes.
// When you add a gate, add its item here.
var TW_GATES = {
  'thoughtworks:cortex_industrial': ['aeronautics:adjustable_burner', 'aeronautics:propeller_bearing', 'aeronautics:gyroscopic_propeller_bearing', 'aeronautics:smart_propeller', 'aeronautics:andesite_propeller', 'aeronautics:steam_vent'],
  'thoughtworks:neural_circuit_basic': ['mekanism:metallurgic_infuser', 'mekanism:steel_casing', 'ironjetpacks:strap',
    'fluxnetworks:flux_core',
    'envirotech_legacy:solar_cont_1', 'thoughtworks:scrubber_controller'],
  'thoughtworks:cortex_steel': ['mysticalagriculture:prudentium_essence'],
  'thoughtworks:cortex_arcane': ['ironfurnaces:augment_generator', 'mysticalagriculture:infusion_altar', 'enderio:void_chassis', 'botania:apothecary_default', 'botania:apothecary_deepslate',
    'botania:apothecary_blackstone', 'botania:apothecary_nether_brick', 'botania:apothecary_red_nether_brick', 'botania:apothecary_mossy'],
  'thoughtworks:cortex_network': ['mysticalagriculture:tertium_essence'],
  'thoughtworks:cortex_occult': ['productivebees:centrifuge', 'neovitae:ara_vitae'],
  'thoughtworks:cortex_beyond': ['envirotech_legacy:solar_cont_2', 'mysticalagriculture:imperium_essence', 'thaumaturge:thaumonomicon'],
  'thoughtworks:cortex_inner': ['advanced_ae:quantum_core'],
  'thoughtworks:cortex_lunar': ['appflux:core_1k', 'appflux:flux_accessor', 'envirotech_legacy:lightning_cont_1', 'thoughtworks:spire_controller', 'botania:mana_fluxfield'],
  'thoughtworks:cortex_power': ['modern_industrialization:bronze_machine_casing', 'modern_industrialization:basic_machine_hull', 'modern_industrialization:bronze_boiler',
    'mysticalagriculture:supremium_essence', 'extended_industrialization:processing_array', 'envirotech_legacy:void_ore_miner_cont_1',
    'envirotech_legacy:void_res_miner_cont_1', 'envirotech_legacy:void_botanic_miner_cont_1', 'thoughtworks:spire_cap_2'],
  'thoughtworks:cortex_martian': ['mysticalagradditions:insanium_essence'],
  'thoughtworks:cortex_life': ['spectrum:pedestal_basic_amethyst', 'spectrum:pedestal_basic_citrine', 'spectrum:pedestal_basic_topaz',
    'envirotech_legacy:nano_cont_personal_1', 'envirotech_legacy:nano_cont_ranged_1', 'thoughtworks:spire_cap_3'],
  'thoughtworks:cortex_glacio': ['evolvedmekanism:dense_control_circuit'],
  'thoughtworks:cortex_draconic': ['envirotech_legacy:modifier_creative_flight']
}

// Recipes that can't skip a gate: they unpack a later product (MA block/tier uncrafting).
// MI hatch unpackers give back the casing/hull the hatch was built from, so they can't skip the token either.
// aeronautics wooden <-> andesite propeller swaps need a gated propeller to start with.
var TW_GATE_ALLOW = [/_uncraft$/, /^aeronautics:.*_propeller_from_andesite$/, /^modern_industrialization:hatches\/.*\/unpacker\//, /^extended_industrialization:machines\/.*_hatch\/unpacker$/]

function twGateSelfTest(server) {
  var want = {}
  Object.keys(TW_GATES).forEach(tok => TW_GATES[tok].forEach(it => { want[it] = tok }))
  var fails = [], unchecked = [], seen = {}
  var reg = server.registryAccess()
  server.getRecipeManager().getRecipes().forEach(h => {
    var r = h.value(), out
    try { out = String(r.getResultItem(reg).id) } catch (e) { return }
    var tok = want[out]
    if (!tok) return
    seen[out] = true
    if (TW_GATE_ALLOW.some(re => re.test(String(h.id())))) return
    var ings = r.getIngredients()
    if (ings.isEmpty()) { unchecked.push(h.id() + ' -> ' + out); return }
    var tokStack = Item.of(tok), outStack = Item.of(out), ok = false
    // a recipe that takes the gated item itself (reset/copy recipes, e.g. Solar Flux sp_1 -> sp_1) can't skip the gate
    ings.forEach(i => { if (i.test(tokStack) || i.test(outStack)) ok = true })
    if (!ok) fails.push(h.id() + ' makes ' + out + ' without ' + tok)
  })
  Object.keys(want).forEach(it => { if (!seen[it]) unchecked.push('no readable recipe for ' + it) })
  fails.forEach(f => console.error('[thoughtworks] GATE OPEN: ' + f))
  unchecked.forEach(u => console.warn('[thoughtworks] gate unchecked: ' + u))
  console.info('[thoughtworks] gate self-test: ' + fails.length + ' open, ' + unchecked.length + ' unchecked')
  twGateFailsLast = fails
  return { fails: fails, unchecked: unchecked }
}

ServerEvents.loaded(event => { twGateSelfTest(event.server) })

PlayerEvents.loggedIn(event => {
  var f = twGateFailsLast
  if (f && f.length > 0 && event.player.hasPermissions(2))
    event.player.tell(Text.red('[Thoughtworks] ' + f.length + ' recipe gate(s) are OPEN. Run /twgates for the list.'))
})

ServerEvents.commandRegistry(event => {
  var C = event.commands
  event.register(C.literal('twgates').requires(s => s.hasPermission(2)).executes(ctx => {
    var src = ctx.getSource()
    try {
      var res = twGateSelfTest(src.getServer())
      var lines = ['Gate self-test: ' + res.fails.length + ' open, ' + res.unchecked.length + ' unchecked (details in the log)'].concat(res.fails)
      // sendSystemMessage works for players, the console and RCON alike (sendSuccess needs a Java Supplier)
      lines.forEach(l => src.sendSystemMessage(Text.of(l)))
    } catch (e) {
      console.error('[thoughtworks] /twgates failed: ' + e)
      src.sendFailure(Text.of('/twgates failed: ' + e))
    }
    return 1
  }))
})
