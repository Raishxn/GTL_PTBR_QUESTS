// priority: 0
// After reload, generate a preloaded portable cell pack based on the current ore tags.
ServerEvents.recipes(event => {
    const gtr = event.recipes.gtceu
    const VARIANT_PREFIXES = [
        'moon_stone', 'mars_stone', 'venus_stone', 'mercury_stone', 'glacio_stone',
        'titanstone', 'plutostone', 'iostone', 'ganymedestone', 'enceladusstone',
        'ceresstone', 'granite', 'diorite', 'andesite', 'red_granite', 'marble',
        'deepslate', 'tuff', 'sand', 'red_sand', 'gravel', 'basalt', 'netherrack',
        'blackstone', 'endstone', 'basaltic', 'granitic', 'mars', 'glacio', 'venus', 'moon'
    ].map(p => p + '_')
    const baseOreMap = new Map()
    Ingredient.of('#forge:ores').getItemIds().forEach(oreId => {
        const oreStr = String(oreId)
        const [namespace, path] = oreStr.split(':')
        if (!namespace || !path) return
        let basePath = path
        if (path.endsWith('_ore')) basePath = path.slice(0, -4)
        if (!VARIANT_PREFIXES.some(prefix => basePath.startsWith(prefix))) {
            baseOreMap.set(`${namespace}:${basePath}`, oreStr)
        }
    })
    // Pack infinity cells for all base ores into a single portable pack and register one recipe.
    const oreIds = []
    baseOreMap.forEach(oreStr => oreIds.push(oreStr))
    oreIds.sort()
    const oreComponents = oreIds.map(oreStr => `{
        "#c": "ae2:i",
        id: "expatternprovider:infinity_cell",
        tag: {record: {"#c": "ae2:i", id: "${oreStr}"}}
    }`).join(',')
    const amounts = oreIds.map(() => '1L').join(',')
    const oreCellPack = Item.of('ae2:portable_item_cell_16k', `{
        RepairCost: 0,
        amts: [L;${amounts}],
        ic: ${oreIds.length}L,
        internalCurrentPower: 20000.0d,
        keys: [${oreComponents}]
    }`)
    gtr.electric_implosion_compressor('kubejs:infinity_ore_pack')
        .circuit(1)
        .notConsumable('kubejs:cosmic_fragment')
        .itemOutputs(oreCellPack)
        .EUt(8192).duration(200)
})
