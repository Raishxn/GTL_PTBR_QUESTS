StartupEvents.registry('item', event => {
    const fragileTools = [
        { tool: 'crowbar', name: 'Pé de Cabra', tag: 'crowbars' },
        { tool: 'hammer', name: 'Martelo', tag: 'hammers' },
        { tool: 'mallet', name: 'Malho', tag: 'mallets' },
        { tool: 'saw', name: 'Serra', tag: 'saws' },
        { tool: 'screwdriver', name: 'Chave de Fenda', tag: 'screwdrivers' },
        { tool: 'wire_cutter', name: 'Alicate', tag: 'wire_cutters' },
        { tool: 'wrench', name: 'Chave Inglesa', tag: 'wrenches' },
        { tool: 'file', name: 'Lima', tag: 'files' },
        { tool: 'knife', name: 'Faca', tag: 'knives' },
        { tool: 'mortar', name: 'Almofariz', tag: 'mortars' }
    ]
    fragileTools.forEach(i => {
        event.create('fragile_tool:fragile_' + i.tool)
            .texture('thetornproductionline:item/fragile_' + i.tool)
            .tag("forge:tools/" + i.tag)
            .displayName(i.name + ' Frágil')
            // Atributo comestível: pode ser comido a qualquer hora, restaura fome/saturação e concede 10 min de Saturação
            .food(food => {
                food.hunger(20).saturation(20.0).alwaysEdible()
                    .effect('minecraft:saturation', 6000, 0, 1.0)
            })
    })

    // Fragmento Cósmico (resíduo de fissão de singularidade)
    event.create('cosmic_fragment')
        .displayName('§cFrag§emento §aCós§bmico')
        .modelJson({
            parent: 'minecraft:item/generated',
            textures: { layer0: 'sihuobancaizhi:item/yuzhousuipian' }
        });
})
