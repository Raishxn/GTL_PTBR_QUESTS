StartupEvents.registry('item', event => {
    const fragileTools = [
        { tool: 'crowbar', name: 'Crowbar', tag: 'crowbars' },
        { tool: 'hammer', name: 'Hammer', tag: 'hammers' },
        { tool: 'mallet', name: 'Mallet', tag: 'mallets' },
        { tool: 'saw', name: 'Saw', tag: 'saws' },
        { tool: 'screwdriver', name: 'Screwdriver', tag: 'screwdrivers' },
        { tool: 'wire_cutter', name: 'Wire Cutter', tag: 'wire_cutters' },
        { tool: 'wrench', name: 'Wrench', tag: 'wrenches' },
        { tool: 'file', name: 'File', tag: 'files' },
        { tool: 'knife', name: 'Knife', tag: 'knives' },
        { tool: 'mortar', name: 'Mortar', tag: 'mortars' }
    ]
    fragileTools.forEach(i => {
        event.create('fragile_tool:fragile_' + i.tool)
            .texture('thetornproductionline:item/fragile_' + i.tool)
            .tag("forge:tools/" + i.tag)
            .displayName('Fragile ' + i.name)
            // Edible attribute: always edible, restores full hunger/saturation and grants 10 min Saturation
            .food(food => {
                food.hunger(20).saturation(20.0).alwaysEdible()
                    .effect('minecraft:saturation', 6000, 0, 1.0)
            })
    })

    // Cosmic Fragment (singularity fission residue)
    event.create('cosmic_fragment')
        .displayName('§cCos§emic §aFrag§bment')
        .modelJson({
            parent: 'minecraft:item/generated',
            textures: { layer0: 'sihuobancaizhi:item/yuzhousuipian' }
        });
})
