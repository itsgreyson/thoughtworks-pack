// Audit ch0-2 pass 2 (DESIGN_AUDIT_CH00-02.md G1): close day-1 bypasses.
// KubeJS 7 (Rhino): var only.
ServerEvents.recipes(function (event) {
    // Oritech Create-compat alloy mixes (steel in ch1, adamant, duratium, energite, electrum, biosteel)
    event.remove({ id: /^oritech:mixing\/compat\/create\// })
    // Reliquary uncrafting (blaze rods etc. without the Nether) until ch11
    event.remove({ id: /^reliquary:uncrafting\// })
})
