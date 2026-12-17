// Magic duplication removals (Greyson 2026-12-09: "remove both"). Rawest-form rule: no ore doubling, no ore from nothing.
// (Its Occultism half went with the mod, 2026-12-10.)
ServerEvents.recipes(event => {
  if (Platform.isLoaded('neovitae')) {
    // Ritual of the Meteor (and Deus Meteor) summons ore from blood. The ritual layouts are data and stay; with no
    // meteor recipes they produce nothing.
    event.remove({ type: 'neovitae:meteor' })
  }
})
