// priority: -2
// Declara GUIs de máquinas que precisam de mais slots, barras ou sons; mantém ordem original.
;(() => {
    // Escopo de função isolado para evitar conflito de nomes no ambiente compartilhado.
    if (!global?.uiEditor?.uiEditor_builder?.isLoaded) return
    // Cada linha contém: campo de receita, origem, métodos de configuração e argumentos.
    const settings = [
        ["VACUUM_RECIPES", "gtm", [["newItemInput", 2], ["newItemOutput", 2]]], // Congelador a Vácuo
        ["VOID_FLUID_DRILLING_RIG_RECIPES", "gtl", [["newFluidOutput", 24]]], // Perfuratriz de Fluidos do Vazio
        ["BLOCK_CONVERSION_RECIPES", "gtl", [["newItemOutput", 1],
            ["progressBar", "PROGRESS_BAR_REPLICATOR", "LEFT_TO_RIGHT"]]], // Câmara de Conversão de Blocos
        ["LAVA_FURNACE_RECIPES", "gtl", [["newFluidInput", 1], ["newItemOutput", 1]]], // Fornalha de Lava
        ["DIMENSIONALLY_TRANSCENDENT_PLASMA_FORGE_RECIPES", "gtl", [["sound", "ARC"]]], // Forja de Plasma Transdimensional
        ["FISSION_REACTOR_RECIPES", "gtl", [["newItemInput", 2], ["newFluidInput", 2], ["newFluidOutput", 1],
            ["newItemOutput", 1], ["progressBar", "PROGRESS_BAR_FUSION", "LEFT_TO_RIGHT"]]], // Reator de Fissão
        ["NEUTRON_ACTIVATOR_RECIPES", "gtl", [["newItemInput", 9]]], // Ativador de Nêutrons
        ["DYSON_SPHERE_RECIPES", "gtl", [["progressBar", "PROGRESS_BAR_FUSION", "LEFT_TO_RIGHT"]]], // Esfera de Dyson
        ["FUSION_RECIPES", "gtm", [["newItemInput", 2], ["newItemOutput", 2]]], // Reator de Fusão
        ["LARGE_NAQUADAH_REACTOR_RECIPES", "gtl", [["newItemInput", 2]]], // Reator Grande de Naquadah
        ["HYPER_REACTOR_RECIPES", "gtl", [["newItemInput", 2], ["newFluidInput", 2]]], // Hiper-Reator
        ["ADVANCED_HYPER_REACTOR_RECIPES", "gtl", [["newItemInput", 2]]], // Hiper-Reator Avançado
        ["ANNIHILATE_GENERATOR_RECIPES", "gtl", [["newFluidInput", 1]]] // Gerador de Aniquilação
    ]
    settings.forEach(([field, source, methods]) => {
        const builder = global.uiEditor.modify(field).source(source)
        methods.forEach(entry => builder[entry[0]].apply(builder, entry.slice(1)))
    })
})()
