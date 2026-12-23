// Quest audit 2026-12-23 (M-02, M-08). Uses var only (KubeJS 7 / Rhino).

// M-08: Garnished stonecuts its "full block" tags 1:1, and those tags hold slabs. 3 blocks craft 6 slabs, so slabs doubled material.
var TW_SLAB_TAGS = ['garnished:amber_remnant_blocks', 'garnished:stone_types/abyssal_stone', 'garnished:stone_types/carnotite',
  'garnished:stone_types/ritualistic_stone', 'garnished:stone_types/unstable_stone', 'garnished:stone_types/dragon_stone']
;['basic', 'black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray', 'lime', 'magenta', 'orange', 'pink',
  'purple', 'red', 'white', 'yellow'].forEach(function (c) { TW_SLAB_TAGS.push('garnished:stone_types/zultanite/' + c) })
ServerEvents.tags('item', function (event) {
  TW_SLAB_TAGS.forEach(function (tag) {
    var slabs = []
    event.get(tag).getObjectIds().forEach(function (id) { if (String(id).endsWith('_slab')) slabs.push(String(id)) })
    if (slabs.length) event.remove(tag, slabs)
  })
})

// M-02: Create's diorite recycling (25 %) also took raw diorite and competed with the guaranteed quartz recipe.
ServerEvents.recipes(function (event) {
  if (!Platform.isLoaded('create')) return
  event.remove({ id: 'create:crushing/diorite_recycling' })
  event.custom({
    type: 'create:crushing',
    ingredients: [{ type: 'neoforge:difference', base: { tag: 'create:stone_types/diorite' }, subtracted: { item: 'minecraft:diorite' } }],
    processing_time: 350,
    results: [{ id: 'minecraft:quartz', chance: 0.25 }]
  }).id('thoughtworks:ch01/diorite_recycling')
})
