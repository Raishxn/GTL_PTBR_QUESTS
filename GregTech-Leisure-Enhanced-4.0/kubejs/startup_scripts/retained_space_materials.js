// priority: 96
// Mantém materiais ainda usados por receitas, quests e multiblocos após a remoção de addons espaciais.
StartupEvents.registry("item", event => {
    ;["ice_shard", "ostrum_ingot", "calorite_ingot", "space_steel_plate", "space_iron_plate",
        "desh_ingot", "desh_plate", "calorite_plate"]
        .forEach(id => event.create(id))
})

StartupEvents.registry("block", event => {
    ;["moon_stone", "mars_stone", "venus_stone", "mercury_stone", "glacio_stone"].forEach(id => {
        event.create(id, "basic").hardness(1.5).resistance(6).tagBlock("mineable/pickaxe").requiresTool(true)
    })
    event.create("aeronos_cap", "basic").soundType("wood").hardness(0.2).tagBlock("mineable/axe")
    ;["iron_pillar", "marked_iron_pillar", "glowing_iron_pillar", "fluid_pipe_duct", "space_steel_block"].forEach(id => {
        let block = event.create(id, "basic").soundType("metal").mapColor("metal")
            .hardness(5).resistance(6).tagBlock("mineable/pickaxe").requiresTool(true)
        if (id.endsWith("_pillar")) {
            let top = `kubejs:block/${id}_top`
            block.textureAll(`kubejs:block/${id}`).texture("up", top).texture("down", top)
        }
        if (id === "glowing_iron_pillar") block.lightLevel(1.0)
    })
})

StartupEvents.registry("fluid", event => {
    let fuel = event.create("cryo_fuel").thinTexture(0x6cfffa).temperature(77).viscosity(71).density(71)
    fuel.bucketItem.parentModel("minecraft:item/generated").texture("kubejs:item/cryo_fuel_bucket")
})
