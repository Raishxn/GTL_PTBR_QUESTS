// priority: 0
// C2 already covers vanilla ores, AE2, planks, and circuits. Supplement silicon block, Stargate materials, and lens indices.
ServerEvents.tags('item', event => {
    event.removeAllTagsFrom('expatternprovider:silicon_block')
    event.add('forge:storage_blocks/silicon', 'gtceu:silicon_block')
    ;['sgjourney:naquadah_rod', 'sgjourney:naquadah_alloy', 'sgjourney:naquadah', 'sgjourney:raw_naquadah']
        .forEach(id => { if (Item.exists(id)) event.removeAllTagsFrom(id) })
    // Lens module: 16 colored lenses → kubejs:laser_1~16 tags (for lens identification during circuit replacement)
    const LENS_COLORS = ['glass', 'black', 'red', 'green', 'brown', 'blue', 'purple', 'cyan', 'light_gray', 'gray', 'pink', 'lime', 'yellow', 'light_blue', 'magenta', 'orange']
    LENS_COLORS.forEach((color, i) => {
        const lensId = color === 'glass' ? 'gtceu:glass_lens' : `gtceu:${color}_glass_lens`
        event.add(`kubejs:laser_${i + 1}`, lensId)
    })
})
