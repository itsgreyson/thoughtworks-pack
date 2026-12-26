// Chapter 1 regalia: one shared recipe, one trial relic per class (Greyson 2026-12-22 and 2026-12-25). No Thoughtworks chapter parts.
ServerEvents.recipes(function (event) {
  var classes = ['artificer', 'astronomer', 'nullkeeper', 'gunslinger', 'plague_doctor', 'trickster', 'boneward', 'magnetist', 'skylancer', 'attuner']
  classes.forEach(function (c) {
    event.shaped('thoughtworks:' + c + '_regalia_1', ['LIL', 'IRI', 'LIL'], {
      L: 'minecraft:leather',
      I: 'create:iron_sheet',
      R: 'thoughtworks:' + c + '_relic'
    }).id('thoughtworks:regalia_1/' + c)
  })
  // A lost Class Sigil can be made again. It takes the Sentinel's own drop, so it cannot exist before that fight is won.
  event.shapeless('thoughtworks:class_sigil', ['thoughtworks:sentinel_escapement', 'create:brass_sheet', 'minecraft:amethyst_shard']).id('thoughtworks:class_sigil')
})

// The core mod grants thoughtworks:class/<id>; the quest book needs one "any class" advancement.
PlayerEvents.advancement(function (event) {
  var id = String(event.advancement.id)
  if (id.startsWith('thoughtworks:class/') && id != 'thoughtworks:class/chosen') event.player.unlockAdvancement('thoughtworks:class/chosen')
})
