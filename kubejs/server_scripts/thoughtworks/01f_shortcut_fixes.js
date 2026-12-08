// Shortcut-hunter fixes (SHORTCUT_REPORT.md, 2026-12-08). No progression skipping: only the approved duplication stays.
// Each line removes ONE half of a loop that returned more than it consumed.
ServerEvents.recipes(event => {
  // 1-2: EnderIO SAG (1 pearl -> 9 dust, 1 obsidian -> 4 powder) + Occultism crystallize (1 dust -> 1 item).
  event.remove({ id: 'occultism:crystallize/ender_pearl' })
  event.remove({ id: 'occultism:crystallize/obsidian' })
  // 3: Apothic infusion 1 honey bottle -> 8 / 32 XP bottles, then Create emptying. Keep only the 1:1 recipe.
  event.remove({ id: 'apothic_enchanting:infusion/xp_bottle_2' })
  event.remove({ id: 'apothic_enchanting:infusion/xp_bottle_3' })
  // 4: infused breath x3 (the fluid half is untagged below), so the infusion itself stays.
  // 5: Create cutting plank -> trapdoor/gate (1:1) + Mekanism sawing trapdoor -> 3 planks, gate -> 2 planks + 4 sticks.
  event.remove({ id: /^mekanism:sawing\/trapdoor\// })
  event.remove({ id: /^mekanism:sawing\/fence_gate\// })
})
ServerEvents.tags('fluid', event => {
  // Create filling turns the infused fluid back into dragon breath because it is in the same tag.
  event.remove('c:dragon_breath', ['create_enchantment_industry:infused_dragon_breath', 'create_enchantment_industry:flowing_infused_dragon_breath'])
})
