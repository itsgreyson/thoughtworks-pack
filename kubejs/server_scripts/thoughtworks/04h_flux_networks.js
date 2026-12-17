// Flux Networks opens in ch4 (Greyson 2026-12-10: "no one wants to build a ton of long distance power lines").
// Placement: pack default.json copy has fluxnetworks 3 (placement_gate/default.json, stopgap until core drops its key).
// Entry gate: the Flux Core (4 per craft) takes one Basic Neural Circuit, the ch4 token. Every plug, point, controller and
// storage is built from cores, so the whole network is behind it. Flux Dust itself is made in the world, not by recipe.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('fluxnetworks')) return
  event.remove({ id: 'fluxnetworks:flux_core' })
  event.shaped(Item.of('fluxnetworks:flux_core', 4), ['fof', 'oeo', 'fNf'], {
    f: 'fluxnetworks:flux_dust', o: 'minecraft:obsidian', e: 'minecraft:ender_eye', N: 'thoughtworks:neural_circuit_basic'
  }).id('thoughtworks:ch04/flux_core')
})
