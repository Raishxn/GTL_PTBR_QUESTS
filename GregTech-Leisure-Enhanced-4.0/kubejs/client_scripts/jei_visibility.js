// Oculta itens e máquinas indisponíveis ou duplicados, mantendo a lista e expressões originais.
JEIEvents.hideItems(event => {
    // Oculta todo o mod useless_mod
    event.hide(/^useless_mod:/)
    // Oculta máquinas específicas
    event.hide([
        'extendedae_plus:virtual_crafting_card',
        'extendedae_plus:entity_speed_ticker',
        'extendedae_plus:entity_speed_card',
        'mae2:64x_crafting_accelerator',
        'mae2:16x_crafting_accelerator',
        'mae2:4x_crafting_accelerator',
        'gtceu:generator_array',
        'gtceu:disassembly',
        'extendedae_plus:1024x_crafting_accelerator',
        'extendedae_plus:256x_crafting_accelerator',
        'extendedae_plus:64x_crafting_accelerator',
        'extendedae_plus:16x_crafting_accelerator',
        'extendedae_plus:4x_crafting_accelerator',
        'gtceu:processing_plant',
        'gtceu:assemble_plant',
        'gtceu:separated_plant',
        'gtceu:mixed_plant',
        // Bloco de silício do ExtendedAE: duplicado do bloco de silício GT, mantido oculto no JEI
        'expatternprovider:silicon_block'
    ])
})
