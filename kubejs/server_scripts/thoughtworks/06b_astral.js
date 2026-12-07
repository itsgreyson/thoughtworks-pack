// Astral Sorcery hooks (Greyson 2026-12-07: build recipes around AS; it opens ch6).
// Altar order in AS 2.0 (from each recipe's required_type): Illumination -> Resonance -> Luminance -> Radiance.
// Gates are datapack overrides (custom altar_crafting type): data/astralsorcery/recipe/altar/altar_*.json
//   Illumination ch6 (focal_combine/altar_illumination.json: Network Cortex), Resonance ch8 (Cortex of the Beyond),
//   Luminance ch10 (Power Cortex), Radiance ch12 (Living Cortex). Each upgrade consumes its cortex.
ServerEvents.recipes(event => {
  // Starmetal in space travel: every rocket starts with a nose cone; one steel plate becomes a starmetal ingot.
  event.remove({ id: 'ad_astra:rocket_nose_cone' })
  event.shaped('ad_astra:rocket_nose_cone', [' | ', ' M ', '###'], {
    '|': 'minecraft:lightning_rod', M: '#c:ingots/starmetal', '#': '#ad_astra:steel_plates'
  }).id('thoughtworks:ch08/astral/rocket_nose_cone')
})
