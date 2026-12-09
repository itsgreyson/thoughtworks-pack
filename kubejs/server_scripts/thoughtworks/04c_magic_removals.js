// Magic duplication removals (Greyson 2026-12-09: "remove both"). Rawest-form rule: no ore doubling, no ore from nothing.
// Staged for the next restart batch; nothing here touches the ch4 Occultism quest chain (bowls, spirit-attuned gems are spirit_fire/ritual recipes).
ServerEvents.recipes(event => {
  if (Platform.isLoaded('occultism')) {
    // Spirit crushers: ore -> 2-9 dust/clumps, raw -> 2, storage block -> 18. Every crushing recipe goes (ingot -> dust 1:1 is
    // already done by Create/Mekanism/IE crushers, so nothing is lost).
    event.remove({ type: 'occultism:crushing' })
    // Gambler spirit: gems -> metal nuggets (a transmutation back door).
    event.remove({ id: /^occultism:spirit_trade\/gambler_/ })
    // Spirit crystallizer: ORE -> 2-6 gems multiplies; dust -> gem 1:1 stays.
    event.remove({ id: /^occultism:crystallize\/.*_from_ore$/ })
  }
  if (Platform.isLoaded('neovitae')) {
    // Ritual of the Meteor (and Deus Meteor) summons ore from blood. The ritual layouts are data and stay; with no
    // meteor recipes they produce nothing.
    event.remove({ type: 'neovitae:meteor' })
  }
})
