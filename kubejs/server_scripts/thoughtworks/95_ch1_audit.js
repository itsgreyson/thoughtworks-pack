// Chapter 1 recipe audit (2026-12-25).

// 1. Handcrafted cupboards used the same grid as Functional Storage's 1x1 drawer (8 planks around a chest), so for most
// vanilla woods the table handed out a cupboard. Cupboards now use 6 planks and 2 slabs of the same wood.
ServerEvents.recipes(function (event) {
  if (!Platform.isLoaded('handcrafted')) return
  var woods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped']
  woods.forEach(function (w) {
    var id = 'handcrafted:' + w + '_cupboard'
    event.remove({ id: id })
    event.shaped(Item.of(id, 3), ['PPP', 'SCS', 'PPP'], {
      P: 'minecraft:' + w + '_planks', S: 'minecraft:' + w + '_slab', C: '#c:chests/wooden'
    }).id(id)
  })
})
