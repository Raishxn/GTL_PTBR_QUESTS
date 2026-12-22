// priority: 0
// O C2 já cobre minérios vanilla, AE2, tábuas e circuitos. Complementa bloco de silício, materiais do Stargate e índices de lentes.
ServerEvents.tags('item', event => {
    event.removeAllTagsFrom('expatternprovider:silicon_block')
    event.add('forge:storage_blocks/silicon', 'gtceu:silicon_block')
    ;['sgjourney:naquadah_rod', 'sgjourney:naquadah_alloy', 'sgjourney:naquadah', 'sgjourney:raw_naquadah']
        .forEach(id => { if (Item.exists(id)) event.removeAllTagsFrom(id) })
    // Módulo de lentes: 16 lentes coloridas → tags kubejs:laser_1~16 (para identificação na substituição de circuitos)
    const LENS_COLORS = ['glass', 'black', 'red', 'green', 'brown', 'blue', 'purple', 'cyan', 'light_gray', 'gray', 'pink', 'lime', 'yellow', 'light_blue', 'magenta', 'orange']
    LENS_COLORS.forEach((color, i) => {
        const lensId = color === 'glass' ? 'gtceu:glass_lens' : `gtceu:${color}_glass_lens`
        event.add(`kubejs:laser_${i + 1}`, lensId)
    })
})
