// Advanced AE (Greyson 2026-12-07; DESIGN.md AE2 tiering). Base parts (advanced pattern providers, encoder,
// buses) open with AE2 at ch5. The quantum line is ch12: every quantum item (Quantum Computer parts, quantum
// armor and its cards, incl. the flight card) is made from Quantum Alloy, so the alloy takes calorite (Venus)
// instead of copper, and the Quantum Core (the computer's heart) takes a Cortex of the Inner Planets.
// The reaction-chamber recipe is a custom type, so it is re-added in full with event.custom.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('advanced_ae')) return
  event.remove({ id: 'advanced_ae:quantum_alloy' })
  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 200000,
    input_fluid: { amount: 1000, ingredient: { fluid: 'advanced_ae:quantum_infusion_source' } },
    input_items: [
      { amount: 4, ingredient: { item: 'ad_astra:calorite_ingot' } },
      { amount: 4, ingredient: { item: 'advanced_ae:shattered_singularity' } },
      { amount: 4, ingredient: { item: 'ae2:singularity' } }
    ],
    output: { '#': 1, '#t': 'ae2:i', id: 'advanced_ae:quantum_alloy' }
  }).id('thoughtworks:advanced_ae/quantum_alloy')
  event.remove({ id: 'advanced_ae:quantumcore' })
  event.shaped('advanced_ae:quantum_core', ['SES', 'AUT', 'SCS'], {
    S: 'ae2:singularity', E: 'advanced_ae:shattered_singularity', A: 'advanced_ae:quantum_accelerator',
    T: 'advanced_ae:quantum_storage_256', U: 'advanced_ae:quantum_unit', C: 'thoughtworks:cortex_inner'
  }).keepIngredient('thoughtworks:cortex_inner').id('thoughtworks:advanced_ae/quantum_core')
})
