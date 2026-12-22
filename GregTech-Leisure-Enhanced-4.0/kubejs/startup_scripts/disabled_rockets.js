// priority: 94
// Foguetes existem apenas como itens de quest e receita, sem registro de veículo ou lançamento.
StartupEvents.registry("item", event => {
    for (let tier = 1; tier <= 7; tier++) {
        event.create(`disabled_rocket_tier_${tier}`).maxStackSize(1)
    }
})
