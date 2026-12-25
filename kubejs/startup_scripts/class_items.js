// Chapter 1 class gear (Greyson 2026-12-25): the Class Sigil (registered by the core mod) picks a class, the solo trial gives that class's relic,
// and relic + shared parts make the class's regalia, worn in the Curios "regalia" slot. The core mod handles the sigil's
// right click, the weapons and the perks. Changing this file needs a full restart. Textures and names are placeholders.
var TW_CLASS_GEAR = [
  // id, class name, relic name, relic placeholder texture, perk line
  ['artificer', 'Artificer', 'Brass Governor', 'minecraft:item/clock_00', 'Each sentry upgrade lets off a steam blast.'],
  ['astronomer', 'Astronomer', 'Fallen Star Shard', 'minecraft:item/amethyst_shard', 'A smaller twin of your star sign follows it.'],
  ['nullkeeper', 'Nullkeeper', 'Pale Shroud Thread', 'minecraft:item/string', 'Your wraiths take part of the damage for you.'],
  ['gunslinger', 'Gunslinger', 'Tarnished Star Badge', 'minecraft:item/gold_nugget', 'A full hit streak reloads instantly.'],
  ['plague_doctor', 'Plague Doctor', 'Stoppered Vial', 'minecraft:item/glass_bottle', 'Bigger, longer clouds.'],
  ['trickster', 'Trickster', 'Cracked Jester Bell', 'minecraft:item/iron_nugget', 'Sometimes a hit misses you and leaves a card.'],
  ['boneward', 'Boneward', 'Sculk Rib', 'minecraft:item/bone', 'A full shield fires a sonic boom.'],
  ['magnetist', 'Magnetist', 'Lodestone Core', 'minecraft:item/heart_of_the_sea', 'Returning scrap cuts.'],
  ['skylancer', 'Skylancer', 'Windworn Feather', 'minecraft:item/feather', 'A mid-air dash during Skyfall.'],
  ['attuner', 'Attuner', 'Prism Sliver', 'minecraft:item/prismarine_shard', 'Keeps half of your orb buff for yourself.']
]

StartupEvents.registry('item', function (e) {
  TW_CLASS_GEAR.forEach(function (c) {
    e.create('thoughtworks:' + c[0] + '_relic').displayName(c[2]).rarity('rare').maxStackSize(1).texture(c[3])
      .tag('thoughtworks:class_relic').tooltip(Text.gray(c[1] + ' trial prize. Goes into your regalia.'))
    e.create('thoughtworks:' + c[0] + '_regalia_1').displayName(c[1] + "'s Regalia").rarity('rare').maxStackSize(1)
      .texture('minecraft:item/leather_chestplate').tag('thoughtworks:regalia').tag('curios:regalia')
      .tooltip(Text.gray(c[4]))
  })
})
