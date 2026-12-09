// Pipe compat audit (2026-12-09): Pipez's dedicated Gas Pipe moves nothing (measured: handlers exist, 0 transfer).
// Remove its recipe so players don't build it; Universal Pipe and Mekanism pressurized tubes carry chemicals fine.
ServerEvents.recipes(function (event) {
  event.remove({ output: 'pipez:gas_pipe' })
})
