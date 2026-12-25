// Chapter 1 class gear (Greyson 2026-12-25): the Class Sigil (registered by the core mod) picks a class, the solo trial gives that class's relic,
// and relic + shared parts make the class's regalia, worn in the Curios "regalia" slot. The core mod handles the sigil's
// right click, the weapons and the perks. Changing this file needs a full restart. Textures and wording: tools/boss_art.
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
  ['skylancer', 'Skylancer', 'Windworn Pike', 'minecraft:item/feather', 'A mid-air dash during Skyfall.'],
  ['attuner', 'Attuner', 'Prism Sliver', 'minecraft:item/prismarine_shard', 'Keeps half of your orb buff for yourself.']
]

// id: [regalia name, relic tooltip, regalia tooltip] (Codex wording, tools/boss_art)
var TW_CLASS_TEXT = {
  "artificer": [
    "Artificer's Breastplate",
    "Artificer's trial relic. Fits an Artificer's Breastplate.",
    "Each sentry upgrade releases a blast of steam."
  ],
  "astronomer": [
    "Astronomer's Mantle",
    "Astronomer's trial relic. Fits an Astronomer's Mantle.",
    "A smaller twin follows your star sign."
  ],
  "nullkeeper": [
    "Nullkeeper's Shroud",
    "Nullkeeper's trial relic. Woven into a Nullkeeper's Shroud.",
    "Your wraiths take part of the damage dealt to you."
  ],
  "gunslinger": [
    "Gunslinger's Waistcoat",
    "Gunslinger's trial relic. Pins to a Gunslinger's Waistcoat.",
    "A full hit streak reloads your gun instantly."
  ],
  "plague_doctor": [
    "Plague Doctor's Overcoat",
    "Plague Doctor's trial relic. Fits a Plague Doctor's Overcoat.",
    "Your clouds spread wider and linger longer."
  ],
  "trickster": [
    "Trickster's Doublet",
    "Trickster's trial relic. Sewn into a Trickster's Doublet.",
    "Sometimes a hit misses you and leaves a card behind."
  ],
  "boneward": [
    "Boneward's Cuirass",
    "Boneward's trial relic. Forms a Boneward's Cuirass.",
    "A full shield fires a sonic boom."
  ],
  "magnetist": [
    "Magnetist's Harness",
    "Magnetist's trial relic. Powers a Magnetist's Harness.",
    "Returning scrap cuts enemies on the way back."
  ],
  "skylancer": [
    "Skylancer's Wingplate",
    "Skylancer's trial relic. Used to forge a Skylancer's Wingplate.",
    "Gain a midair dash during Skyfall."
  ],
  "attuner": [
    "Attuner's Vestments",
    "Attuner's trial relic. Set into an Attuner's Vestments.",
    "Keeps half of your orb buff for yourself."
  ]
}

StartupEvents.registry('item', function (e) {
  TW_CLASS_GEAR.forEach(function (c) {
    e.create('thoughtworks:' + c[0] + '_relic').displayName(c[2]).rarity('rare').maxStackSize(1).texture('thoughtworks:item/' + c[0] + '_relic')
      .tag('thoughtworks:class_relic').tooltip(Text.gray(TW_CLASS_TEXT[c[0]][1]))
    e.create('thoughtworks:' + c[0] + '_regalia_1').displayName(TW_CLASS_TEXT[c[0]][0]).rarity('rare').maxStackSize(1)
      .texture('thoughtworks:item/' + c[0] + '_regalia_1').tag('thoughtworks:regalia').tag('curios:regalia')
      .tooltip(Text.gray(TW_CLASS_TEXT[c[0]][2]))
  })
})
