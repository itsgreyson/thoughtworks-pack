// Full audit 2026-12-31 (Greyson: "weaken the stronger gear"): the chapter 1 Rose Quartz Sword hit for 14.4 a second with 3 extra
// blocks of reach, enough to beat the chapter 4 Dynamo without a class. Now it is an iron sword: 6 damage, 1.6 speed, no extra reach.
// Refined obsidian gear moved to chapter 5 (tags/item/gate/ch05.json). Needs a full restart (startup script).
ItemEvents.modification(event => {
  event.modify('create_sa:rose_quartz_sword', item => {
    item.setAttributeModifiers([
      { attribute: 'minecraft:generic.attack_damage', modifier: { id: 'minecraft:base_attack_damage', amount: 5, operation: 'add_value' }, slot: 'mainhand' },
      { attribute: 'minecraft:generic.attack_speed', modifier: { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, slot: 'mainhand' }
    ])
  })
})
