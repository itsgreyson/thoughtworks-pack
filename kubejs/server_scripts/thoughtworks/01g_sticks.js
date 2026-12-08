// Sticks halved (Greyson 2026-12-08): 2 planks -> 2 sticks (was 4), 2 logs -> 4 sticks (was 8). Log -> planks stays 2 (01b_basics.js).
// Machine stick routes are halved to match (rounded up), so hand crafting is not simply bypassed. Re-run the wood loop check after changes.
ServerEvents.recipes(event => {
  event.remove({ id: 'minecraft:stick' })
  event.shaped('2x minecraft:stick', ['P', 'P'], { P: '#minecraft:planks' }).id('thoughtworks:sticks/stick')
  event.remove({ id: 'quark:tweaks/crafting/utility/misc/easy_sticks_bamboo' })
  event.shaped('4x minecraft:stick', ['B', 'B'], { B: '#minecraft:bamboo_blocks' }).id('thoughtworks:sticks/bamboo_blocks')
  if (Platform.isLoaded('aether')) {
    event.remove({ id: 'aether:skyroot_stick' })
    event.shaped('2x aether:skyroot_stick', ['S', 'S'], { S: '#aether:skyroot_stick_crafting' }).id('thoughtworks:sticks/skyroot_stick')
  }
  if (Platform.isLoaded('mekanism')) {
    event.remove({ id: 'mekanism:sawing/planks' }); event.custom({"input":{"tag":"minecraft:planks","count":1},"main_output":{"id":"minecraft:stick","count":3},"secondary_output":{"id":"mekanism:sawdust","count":1},"secondary_chance":0.25,"type":"mekanism:sawing"}).id('mekanism:sawing/planks')
    event.remove({ id: 'mekanism:sawing/sign' }); event.custom({"input":{"tag":"minecraft:signs","count":1},"main_output":{"id":"minecraft:stick","count":2},"secondary_output":{"id":"mekanism:sawdust","count":1},"secondary_chance":0.25,"type":"mekanism:sawing"}).id('mekanism:sawing/sign')
    event.remove({ id: 'mekanism:sawing/slabs' }); event.custom({"input":{"tag":"minecraft:wooden_slabs","count":1},"main_output":{"id":"minecraft:stick","count":2},"secondary_output":{"id":"mekanism:sawdust","count":1},"secondary_chance":0.125,"type":"mekanism:sawing"}).id('mekanism:sawing/slabs')
    event.remove({ id: 'mekanism:sawing/fences' }); event.custom({"input":{"tag":"c:fences/wooden","count":1},"main_output":{"id":"minecraft:stick","count":2},"type":"mekanism:sawing"}).id('mekanism:sawing/fences')
    event.remove({ id: 'mekanism:sawing/stairs' }); event.custom({"input":{"tag":"minecraft:wooden_stairs","count":1},"main_output":{"id":"minecraft:stick","count":5},"secondary_output":{"id":"mekanism:sawdust","count":1},"secondary_chance":0.375,"type":"mekanism:sawing"}).id('mekanism:sawing/stairs')
    event.remove({ id: 'mekanism:sawing/ladder' }); event.custom({"input":{"item":"minecraft:ladder","count":3},"main_output":{"id":"minecraft:stick","count":4},"type":"mekanism:sawing"}).id('mekanism:sawing/ladder')
    event.remove({ id: 'mekanism:sawing/item_frame' }); event.custom({"input":{"item":"minecraft:item_frame","count":1},"main_output":{"id":"minecraft:stick","count":4},"secondary_output":{"id":"minecraft:leather","count":1},"secondary_chance":1,"type":"mekanism:sawing"}).id('mekanism:sawing/item_frame')
  }
})
