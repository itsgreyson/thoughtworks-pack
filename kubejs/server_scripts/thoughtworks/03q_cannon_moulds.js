// Create Big Cannons cast moulds (ch3, Workshop line). The jar's moulds came from sawing ANY log (random result, removed
// in 01f_shortcut_fixes.js on 2026-12-08). Each mould is now its own Create mechanical-crafting recipe from planks (no
// log input) plus a size-scaled core: andesite alloy for the small and cannon moulds, iron for the end/breech moulds,
// brass for the autocannon moulds. Sizes follow the mould's size; costs are one wooden pattern each.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('createbigcannons')) return
  var P = 'thoughtworks:ch03/cannon_mould/'
  var K = {
    P: { tag: 'minecraft:planks' },
    A: { item: 'create:andesite_alloy' },
    I: { tag: 'c:ingots/iron' },
    B: { tag: 'c:ingots/brass' }
  }
  var mould = (name, pattern) => {
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: false,
      category: 'misc',
      key: (function () { var used = {}; pattern.join('').split('').forEach(function (c) { if (K[c]) used[c] = K[c] }); return used })(),
      pattern: pattern,
      result: { count: 1, id: 'createbigcannons:' + name + '_cast_mould' }
    }).id(P + name)
  }
  mould('very_small', ['PP', 'PA'])
  mould('small', ['PPP', 'PAP'])
  mould('medium', ['PPP', 'PAP', 'PPP'])
  mould('large', ['PPPP', 'PAAP', 'PPPP'])
  mould('very_large', ['PPPPP', 'PAAAP', 'PPPPP'])
  mould('cannon_end', ['PPP', 'PIP'])
  mould('screw_breech', ['PPP', 'PIP', 'PPP'])
  mould('sliding_breech', ['PPPP', 'PIIP', 'PPPP'])
  mould('autocannon_barrel', ['PPP', 'PBP'])
  mould('autocannon_breech', ['PPP', 'PBP', 'PPP'])
  mould('autocannon_recoil_spring', ['PP', 'PB'])
})
