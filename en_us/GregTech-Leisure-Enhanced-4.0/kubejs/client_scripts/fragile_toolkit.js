// Enable NBT subtype differentiation for the fragile toolkit cell pack, preserving preloaded tools and cell data.
;(() => {
// Helper functions used only in this module; do not pollute shared script scope.
JEIEvents.subtypes(event => {
    // Portable cells carry NBT data and must be differentiated by NBT
    event.useNBT('ae2:portable_item_cell_16k')
})

// Create the portable cell preloaded with fragile tools and add it to the item list.
// Generate NBT for a "portable cell preloaded with specified items"
const packed_infinity_cell = (cellname, type, list) => {
    let keysNBT = list.map(id => {
        return `{
            "#c": "ae2:i",
            id: "expatternprovider:infinity_cell",
            tag: {
                record: {
                    "#c": "ae2:${type}",
                    id: "${id}"
                }
            }
        }`
    }).join(",")
    let amtsNBT = list.map(() => "1L").join(",")
    let nameJson = JSON.stringify({ text: cellname })
    let finalNBT = `{
        RepairCost: 0,
        amts: [L;${amtsNBT}],
        display: {Name: '${nameJson}'},
        ic: ${list.length}L,
        internalCurrentPower: 20000.0d,
        keys: [${keysNBT}]
    }`
    return Item.of('ae2:portable_item_cell_16k', finalNBT)
}

JEIEvents.addItems(event => {
    // Fragile tool cell pack: preloaded with 10 fragile tools
    const fragileTools = [
        'fragile_tool:fragile_file', 'fragile_tool:fragile_hammer', 'fragile_tool:fragile_mallet',
        'fragile_tool:fragile_wrench', 'fragile_tool:fragile_wire_cutter', 'fragile_tool:fragile_crowbar',
        'fragile_tool:fragile_saw', 'fragile_tool:fragile_screwdriver', 'fragile_tool:fragile_knife',
        'fragile_tool:fragile_mortar'
    ]
    event.add(packed_infinity_cell('Fragile Tool Cell Pack', 'i', fragileTools))
})
})()
