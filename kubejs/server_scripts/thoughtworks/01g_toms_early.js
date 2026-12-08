// Tom's Simple Storage opens in chapter 1 (Greyson 2026-12-08). Its stock recipes need glowstone dust (Nether) and an
// ender pearl, which a ch1 player can't have, so the terminal and connector use redstone and a Create brass sheet instead.
// The placement-gate entry (toms_storage) is removed in design/placement_gate.json, and core's default.json must follow.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('toms_storage')) return
  event.remove({ id: 'toms_storage:storage_terminal' })
  event.remove({ id: 'toms_storage:inventory_connector' })
  event.shaped('toms_storage:storage_terminal', ['PCP', 'cGg', 'PCP'], {
    P: '#minecraft:planks', c: '#c:chests', C: 'minecraft:comparator', G: 'minecraft:redstone', g: '#c:glass_blocks/colorless'
  }).id('thoughtworks:ch01/toms_storage_terminal')
  event.shaped('toms_storage:inventory_connector', ['PCP', 'cDc', 'PEP'], {
    P: '#minecraft:planks', c: '#c:chests', D: '#c:gems/diamond', C: 'minecraft:comparator', E: 'create:brass_sheet'
  }).id('thoughtworks:ch01/toms_inventory_connector')
})
