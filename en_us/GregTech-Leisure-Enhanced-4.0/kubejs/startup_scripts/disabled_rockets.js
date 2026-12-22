// priority: 94
// Rockets serve only as quest and recipe items, with no vehicle or launch functionality registered.
StartupEvents.registry("item", event => {
    for (let tier = 1; tier <= 7; tier++) {
        event.create(`disabled_rocket_tier_${tier}`).maxStackSize(1)
    }
})
