// Habilita distinção por NBT para o pacote de ferramentas frágeis, mantendo as ferramentas e dados pré-carregados.
;(() => {
// Funções auxiliares usadas apenas neste módulo; não poluem o escopo compartilhado.
JEIEvents.subtypes(event => {
    // Células portáteis possuem NBT e devem ser diferenciadas por NBT
    event.useNBT('ae2:portable_item_cell_16k')
})

// Cria a célula portátil pré-carregada com ferramentas frágeis e adiciona à lista de itens.
// Gera NBT de "célula portátil pré-carregada com os itens especificados"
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
    // Pacote de ferramentas frágeis: pré-carregado com 10 ferramentas frágeis
    const fragileTools = [
        'fragile_tool:fragile_file', 'fragile_tool:fragile_hammer', 'fragile_tool:fragile_mallet',
        'fragile_tool:fragile_wrench', 'fragile_tool:fragile_wire_cutter', 'fragile_tool:fragile_crowbar',
        'fragile_tool:fragile_saw', 'fragile_tool:fragile_screwdriver', 'fragile_tool:fragile_knife',
        'fragile_tool:fragile_mortar'
    ]
    event.add(packed_infinity_cell('Pacote de Ferramentas Frágeis', 'i', fragileTools))
})
})()
