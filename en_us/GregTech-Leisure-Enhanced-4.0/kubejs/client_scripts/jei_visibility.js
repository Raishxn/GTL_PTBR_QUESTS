// Hide unavailable or duplicate items and machines, keeping the original list and regexes.
JEIEvents.hideItems(event => {
    // Hide everything from useless_mod
    event.hide(/^useless_mod:/)
    // Hide specific machines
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
        // ExtendedAE silicon block: duplicate of GT silicon block, kept hidden in JEI
        'expatternprovider:silicon_block'
    ])
})
