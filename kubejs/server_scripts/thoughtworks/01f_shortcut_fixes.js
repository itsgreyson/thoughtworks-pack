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
  // Review N6 (2026-12-08): the same loops for doors and modded woods (BOP, Deeper Darker). The group keeps log/boat/bed/plate sawing.
  event.remove({ id: /^mekanism:sawing\/door\// })
  event.remove({ id: /^mekanism:compat\/[a-z_]+\/sawing\/(door|trapdoor|fence_gate)\// })
  event.remove({ id: /^deeperdarker:compatibility\/mekanism\/sawing\/(door|trapdoor|fence_gate)\// })
  // Review N7: Iron Furnaces upgrades for metals that are not in the pack (their condition key is wrong, so they load anyway).
  event.remove({ id: 'ironfurnaces:upgrades/upgrade_allthemodium' })
  event.remove({ id: 'ironfurnaces:upgrades/upgrade_vibranium' })
  event.remove({ id: 'ironfurnaces:upgrades/upgrade_unobtainium' })
  // Greyson 2026-12-08: JEI shows 'redstone block -> Hexerei candle' (add_to_candle is a dynamic recipe that really needs a candle in the grid, but the listing misleads in the quest).
  event.remove({ id: 'hexerei:candles/add_redstone_base_to_candle' })
  // Live report 2026-12-08: a log thrown on a Create saw gave random Big Cannons cast moulds (CBC cutting recipes take #minecraft:logs).
  // Removed until CBC gets its chapter; re-add then with a non-log input.
  event.remove({ type: 'create:cutting', id: /^createbigcannons:cutting\/[a-z_]*cast_mould$/ })
})
ServerEvents.tags('item', event => {
  // Live report 2026-12-08: Create sandpaper takes #c:sands/colorless, red sandpaper #c:sands/red; BOP sands were in neither.
  event.add('c:sands/colorless', ['biomesoplenty:white_sand', 'biomesoplenty:black_sand'])
  event.add('c:sands/red', 'biomesoplenty:orange_sand')
})
ServerEvents.tags('fluid', event => {
  // Create filling turns the infused fluid back into dragon breath because it is in the same tag.
  event.remove('c:dragon_breath', ['create_enchantment_industry:infused_dragon_breath', 'create_enchantment_industry:flowing_infused_dragon_breath'])
})
