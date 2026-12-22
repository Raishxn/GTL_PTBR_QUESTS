// priority: -2
// Declare machine GUIs requiring extra slots, progress bars, or sounds in original order.
;(() => {
    // Isolated function scope avoids variable name collisions in the shared environment.
    if (!global?.uiEditor?.uiEditor_builder?.isLoaded) return
    // Each row lists: recipe field, source, builder methods, and arguments.
    const settings = [
        ["VACUUM_RECIPES", "gtm", [["newItemInput", 2], ["newItemOutput", 2]]], // Vacuum Freezer
        ["VOID_FLUID_DRILLING_RIG_RECIPES", "gtl", [["newFluidOutput", 24]]], // Void Fluid Drilling Rig
        ["BLOCK_CONVERSION_RECIPES", "gtl", [["newItemOutput", 1],
            ["progressBar", "PROGRESS_BAR_REPLICATOR", "LEFT_TO_RIGHT"]]], // Block Conversion Room
        ["LAVA_FURNACE_RECIPES", "gtl", [["newFluidInput", 1], ["newItemOutput", 1]]], // Lava Furnace
        ["DIMENSIONALLY_TRANSCENDENT_PLASMA_FORGE_RECIPES", "gtl", [["sound", "ARC"]]], // Dimensionally Transcendent Plasma Forge
        ["FISSION_REACTOR_RECIPES", "gtl", [["newItemInput", 2], ["newFluidInput", 2], ["newFluidOutput", 1],
            ["newItemOutput", 1], ["progressBar", "PROGRESS_BAR_FUSION", "LEFT_TO_RIGHT"]]], // Fission Reactor
        ["NEUTRON_ACTIVATOR_RECIPES", "gtl", [["newItemInput", 9]]], // Neutron Activator
        ["DYSON_SPHERE_RECIPES", "gtl", [["progressBar", "PROGRESS_BAR_FUSION", "LEFT_TO_RIGHT"]]], // Dyson Sphere
        ["FUSION_RECIPES", "gtm", [["newItemInput", 2], ["newItemOutput", 2]]], // Fusion Reactor
        ["LARGE_NAQUADAH_REACTOR_RECIPES", "gtl", [["newItemInput", 2]]], // Large Naquadah Reactor
        ["HYPER_REACTOR_RECIPES", "gtl", [["newItemInput", 2], ["newFluidInput", 2]]], // Hyper Reactor
        ["ADVANCED_HYPER_REACTOR_RECIPES", "gtl", [["newItemInput", 2]]], // Advanced Hyper Reactor
        ["ANNIHILATE_GENERATOR_RECIPES", "gtl", [["newFluidInput", 1]]] // Annihilation Generator
    ]
    settings.forEach(([field, source, methods]) => {
        const builder = global.uiEditor.modify(field).source(source)
        methods.forEach(entry => builder[entry[0]].apply(builder, entry.slice(1)))
    })
})()
