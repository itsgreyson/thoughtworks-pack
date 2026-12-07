// Extended Industrialization + Applied Create (Greyson 2026-12-07).
// EI opens ch8 (placement gate 7). Its Processing Array and Machine Chainer are the ch10 factory step: their
// controllers take a Power Cortex (ch9 token). The Nano Gravichestplate flies -> #thoughtworks:gate/ch12 tag.
// Applied Create opens with AE2 at ch5 (placement gate 4). Its creative stress cell <-> creative motor swaps are
// removed (no creative items in survival).
ServerEvents.recipes(event => {
  if (Platform.isLoaded('extended_industrialization')) {
    event.remove({ id: 'extended_industrialization:machines/processing_array/craft' })
    event.shaped('extended_industrialization:processing_array', ['ADA', 'CKC', 'ADA'], {
      A: 'modern_industrialization:robot_arm', D: 'modern_industrialization:digital_circuit',
      C: 'modern_industrialization:clean_stainless_steel_machine_casing', K: 'thoughtworks:cortex_power'
    }).keepIngredient('thoughtworks:cortex_power').id('thoughtworks:extended_industrialization/processing_array')
    event.remove({ id: 'extended_industrialization:machines/processing_array/assembler' })
    event.remove({ id: 'modern_industrialization:machines/machine_chainer/assembler' })
    event.custom({
      type: 'modern_industrialization:assembler', duration: 200, eu: 8,
      item_inputs: [
        { amount: 1, item: 'modern_industrialization:advanced_machine_hull' },
        { amount: 2, item: 'modern_industrialization:large_motor' },
        { amount: 2, item: 'modern_industrialization:large_pump' },
        { amount: 64, tag: 'modern_industrialization:item_pipes' },
        { amount: 64, tag: 'modern_industrialization:fluid_pipes' },
        { amount: 64, item: 'modern_industrialization:electrum_cable' },
        { amount: 1, item: 'thoughtworks:cortex_power', probability: 0 } // probability 0 = MI does not consume it (key)
      ],
      item_outputs: [{ amount: 1, item: 'extended_industrialization:machine_chainer' }]
    }).id('thoughtworks:extended_industrialization/machine_chainer')
  }
  if (Platform.isLoaded('appliedcreate')) {
    event.remove({ id: 'appliedcreate:creative_stress_cell' })
    event.remove({ id: 'appliedcreate:creative_motor_from_stress_cell' })
  }
})
