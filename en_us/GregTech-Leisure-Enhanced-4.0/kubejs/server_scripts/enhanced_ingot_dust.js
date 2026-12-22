// priority: 0
// Preserve the full path passed by the legacy script; GT adds the machine prefix.
ServerEvents.recipes(event => {
    const gtr = event.recipes.gtceu
    Ingredient.of('#forge:ingots').getItemIds().forEach(ingotId => {
        const ingotIdStr = ingotId.toString()
        const [mod, path] = ingotIdStr.split(':')
        if (!mod || !path) return
        const materialName = path.replace(/_ingot$/, '')
        let dustId = mod === 'minecraft' ? `gtceu:${materialName}_dust` : `${mod}:${materialName}_dust`
        if (!Item.exists(dustId)) {
            let tagDust = Ingredient.of(`#forge:dusts/${materialName}`).getFirst()
            if (!tagDust || tagDust.isEmpty()) return
            dustId = tagDust.getId()
        }
        const safeMaterial = materialName.replace(/[^a-z0-9/._-]/g, '_')
        gtr.forge_hammer(`gtceu:forge_hammer/ingot_to_dust/${mod}_${safeMaterial}`)
            .itemInputs(`64x ${ingotIdStr}`)
            .itemOutputs(`64x ${dustId}`)
            .duration(200)
            .EUt(2)
    })
})
