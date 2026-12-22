// priority: 50
// Opera apenas em receitas originais. Remove rotas conflitantes antes de acelerar a fundição para não recriar receitas removidas pelo C2.
ServerEvents.recipes(event => {
    const removeIds = [
        "gtceu:extractor/seed_oil_from_beetroot",
        "gtceu:extractor/seed_oil_from_melon",
        "gtceu:extractor/seed_oil_from_pumpkin",
        "gtceu:extractor/seed_oil_from_torchflower",
        "gtceu:extractor/seed_oil_from_tag_seeds",
        "gtlcore:fishbig_tm",
        "expatternprovider:silicon_block_disassembler",
        "kubejs:assembler/low_frequency_laser",
        "kubejs:assembler/medium_frequency_laser",
        "kubejs:assembler/high_frequency_laser",
        "kubejs:world_data_scanner/overworld_data",
        "kubejs:world_data_scanner/nether_data",
        "kubejs:world_data_scanner/end_data",
        "gtladditions:suprachronal_assembly_line/infinity_input_dual_hatch",
        "gtceu:research_station/1_x_gtladditions_super_input_dual_hatch",
        "gtceu:research_station/1_x_gtceu_dissolving_tank",
        "gtladditions:barnarda_data",
        "gtladditions:photon_matrix_etch/raw_photon_carrying_wafer",
        "gtladditions:photon_matrix_etch/nm_wafer",
        "gtladditions:photon_matrix_etch/pm_wafer",
        "gtladditions:photon_matrix_etch/fm_wafer",
        "gtladditions:photon_matrix_etch/prepared_cosmic_soc_wafer",
        "gtladditions:photon_matrix_etch/high_precision_crystal_soc",
        "gtladditions:photon_matrix_etch/fullerene_dust",
        "gtladditions:photon_matrix_etch/lanthanum_embedded_fullerene_dust",
        "avaritia:bedrock_from_deepslate",
        "gtladditions:distort/polycyclic_aromatic_mixture_dust",
        "gtceu:centrifuge/heavy_paramagnetic_residues_input",
        "gtceu:distillation_tower/distill_water_large",
        "gtceu:shaped/generator_array"
    ]
    removeIds.forEach(id => event.remove({ id: id }))
    event.remove({ input: 'expatternprovider:silicon_block' })
    event.remove({ output: 'expatternprovider:silicon_block' })
    event.remove({ mod: 'useless_mod' })
    event.remove({ type: 'gtceu:forge_hammer', output: '#forge:plates' })
    event.remove({ id: /gtceu:forge_hammer\/ingot_to_dust\/.*/ })
    const REMOVE_TYPES = ['gtceu:disassembly', 'gtceu:disassembler', 'gtceu:scrap', 'gtceu:recycling']
    REMOVE_TYPES.forEach(type => event.remove({ type: type }))
    ;
    [/.*disassembly.*/, /.*disassembler.*/, /.*disassemble.*/].forEach(regex => event.remove({ id: regex }))
    const REMOVE_OUTPUTS = [
        'extendedae_plus:virtual_crafting_card',
        'extendedae_plus:entity_speed_ticker',
        'extendedae_plus:entity_speed_card',
        'mae2:64x_crafting_accelerator',
        'mae2:16x_crafting_accelerator',
        'gtceu:disassembly',
        'mae2:4x_crafting_accelerator',
        'extendedae_plus:1024x_crafting_accelerator',
        'extendedae_plus:256x_crafting_accelerator',
        'extendedae_plus:64x_crafting_accelerator',
        'extendedae_plus:16x_crafting_accelerator',
        'extendedae_plus:4x_crafting_accelerator',
        // Antiga série de plantas de processamento (substituída por gtl_enhancedcore:xxx_plus e oculta no JEI)
        'gtceu:processing_plant',
        'gtceu:assemble_plant',
        'gtceu:separated_plant',
        'gtceu:mixed_plant'
    ]
    REMOVE_OUTPUTS.forEach(output => event.remove({ output: output }))
    event.remove({ type: 'gtceu:electrolyzer', input: 'gtceu:platinum_group_sludge_dust' })
    const BAD_PARTS = ['_plate', '_double_plate', '_dense_plate', '_rod', '_long_rod', '_bolt', '_screw', '_ring', '_spring', '_gear', '_small_gear', '_wire', '_fine_wire', '_cable', '_rotor', '_turbine_blade', '_frame', '_pipe', '_fluid_pipe', '_item_pipe', '_foil', '_block', '_nugget']
    const WHITELIST = ['ingot', 'dust', 'gem', 'raw', 'ore', 'gtceu:kevlar_plate', 'gtceu:reinforced_epoxy_resin_plate']
    const BAD_PART_REGEX = new RegExp(`(${BAD_PARTS.join('|')})$`)
    Ingredient.all.getItemIds().forEach(id => {
        const item = id.toString()
        if (WHITELIST.some(w => item.includes(w))) return
        if (BAD_PART_REGEX.test(item)) {
            event.remove({ type: 'gtceu:extractor', input: item, not: { mod: 'kubejs' } })
        }
    })
    // Mesmo que o callback do C2 rode depois, não deve contornar sua lista de exclusão com novos IDs.
    const excluded = new Set(removeIds.concat([
        "ad_astra:blasting/calorite_ingot_from_blasting_deepslate_calorite_ore",
        "ad_astra:blasting/calorite_ingot_from_blasting_raw_calorite",
        "ad_astra:blasting/calorite_ingot_from_blasting_venus_calorite_ore",
        "ad_astra:blasting/desh_ingot_from_blasting_deepslate_desh_ore",
        "ad_astra:blasting/desh_ingot_from_blasting_moon_desh_ore",
        "ad_astra:blasting/desh_ingot_from_blasting_raw_desh",
        "ad_astra:blasting/ice_shard_from_blasting_deepslate_ice_shard_ore",
        "ad_astra:blasting/ice_shard_from_blasting_glacio_ice_shard_ore",
        "ad_astra:blasting/ice_shard_from_blasting_mars_ice_shard_ore",
        "ad_astra:blasting/ice_shard_from_blasting_moon_ice_shard_ore",
        "ad_astra:blasting/ostrum_ingot_from_blasting_deepslate_ostrum_ore",
        "ad_astra:blasting/ostrum_ingot_from_blasting_mars_ostrum_ore",
        "ad_astra:blasting/ostrum_ingot_from_blasting_raw_ostrum",
        "ad_astra:cable_duct",
        "ad_astra:calorite_engine",
        "ad_astra:calorite_tank",
        "ad_astra:coal_generator",
        "ad_astra:compressor",
        "ad_astra:cryo_freezer",
        "ad_astra:desh_cable",
        "ad_astra:desh_engine",
        "ad_astra:desh_tank",
        "ad_astra:energizer",
        "ad_astra:engine_frame",
        "ad_astra:etrionic_blast_furnace",
        "ad_astra:fan",
        "ad_astra:fuel_refinery",
        "ad_astra:nasa_workbench",
        "ad_astra:ostrum_engine",
        "ad_astra:ostrum_tank",
        "ad_astra:rocket_fin",
        "ad_astra:rocket_nose_cone",
        "ad_astra:smelting/calorite_ingot_from_smelting_deepslate_calorite_ore",
        "ad_astra:smelting/calorite_ingot_from_smelting_raw_calorite",
        "ad_astra:smelting/calorite_ingot_from_smelting_venus_calorite_ore",
        "ad_astra:smelting/desh_ingot_from_smelting_deepslate_desh_ore",
        "ad_astra:smelting/desh_ingot_from_smelting_moon_desh_ore",
        "ad_astra:smelting/desh_ingot_from_smelting_raw_desh",
        "ad_astra:smelting/ice_shard_from_smelting_deepslate_ice_shard_ore",
        "ad_astra:smelting/ice_shard_from_smelting_glacio_ice_shard_ore",
        "ad_astra:smelting/ice_shard_from_smelting_mars_ice_shard_ore",
        "ad_astra:smelting/ice_shard_from_smelting_moon_ice_shard_ore",
        "ad_astra:smelting/ostrum_ingot_from_smelting_deepslate_ostrum_ore",
        "ad_astra:smelting/ostrum_ingot_from_smelting_mars_ostrum_ore",
        "ad_astra:smelting/ostrum_ingot_from_smelting_raw_ostrum",
        "ad_astra:solar_panel",
        "ad_astra:steel_block",
        "ad_astra:steel_cable",
        "ad_astra:steel_engine",
        "ad_astra:steel_ingot",
        "ad_astra:steel_tank",
        "ad_astra:water_pump",
        "ae2:materials/advancedcard",
        "ae2:materials/annihilationcore",
        "ae2:materials/basiccard",
        "ae2:materials/formationcore",
        "ae2:misc/deconstruction_certus_quartz_block",
        "ae2:misc/fluixpearl",
        "ae2:network/blocks/controller",
        "ae2:network/crafting/cpu_crafting_unit",
        "ae2:network/crafting/patterns_blank",
        "ae2:network/parts/export_bus",
        "ae2:network/parts/import_bus",
        "ae2:network/wireless_part",
        "avaritia:diamond_lattice",
        "avaritia:extreme_crafting_table",
        "expatternprovider:fishbig",
        "expatternprovider:silicon_block",
        "gtceu:centrifuge/rare_earth_separation",
        "gtceu:chemical_reactor/acetic_acid_from_methanol",
        "gtceu:chemical_reactor/calcite_from_quicklime",
        "gtceu:chemical_reactor/calcium_hydroxide",
        "gtceu:chemical_reactor/dimethylchlorosilane_from_chloromethane",
        "gtceu:chemical_reactor/ethylene_from_ethanol",
        "gtceu:chemical_reactor/formic_acid",
        "gtceu:chemical_reactor/stem_cells",
        "gtceu:chemical_reactor/styrene_from_ethylbenzene",
        "gtceu:chemical_reactor/vinyl_chloride_from_ethane",
        "gtceu:cutter/treated_planks",
        "gtceu:cutter/treated_planks_16_water",
        "gtceu:cutter/treated_planks_8_water",
        "gtceu:cutter/treated_planks_distilled_water",
        "gtceu:cutter/treated_planks_water",
        "gtceu:electrolyzer/bone_meal_electrolysis",
        "gtceu:electrolyzer/tungstic_acid_electrolysis",
        "gtceu:extruder/nan_certificate",
        "gtceu:forming_press/credit_cupronickel",
        "gtceu:large_chemical_reactor/calcite_from_quicklime",
        "gtceu:large_chemical_reactor/calcium_hydroxide",
        "gtceu:large_chemical_reactor/dimethylchlorosilane_from_chloromethane",
        "gtceu:large_chemical_reactor/ethylene_from_ethanol",
        "gtceu:large_chemical_reactor/formic_acid",
        "gtceu:large_chemical_reactor/stem_cells",
        "gtceu:large_chemical_reactor/styrene_from_ethylbenzene",
        "gtceu:large_chemical_reactor/vinyl_chloride_from_ethane",
        "gtceu:mixer/rocket_fuel_from_dinitrogen_tetroxide",
        "gtceu:shaped/maintenance_hatch_cleaning",
        "gtceu:shaped/treated_planks_saw",
        "gtceu:shapeless/treated_planks",
        "minecraft:compressed_crafting_table",
        "minecraft:crystal_matrix",
        "minecraft:double_compressed_crafting_table",
        "minecraft:ender_eye",
        "minecraft:netherite_ingot",
        "minecraft:netherite_scrap",
        "minecraft:netherite_scrap_from_blasting",
        "minecraft:neutron",
        "minecraft:neutron_ingot_from_neutron_block",
        "minecraft:neutron_ingot_from_nuggets",
        "minecraft:neutron_nugget",
        "minecraft:neutron_pile",
        "minecraft:neutron_pile_from_ingots"
    ]))
    event.forEachRecipe({ type: 'minecraft:smelting' }, recipe => {
        const oldId = String(recipe.getId())
        if (recipe.removed || excluded.has(oldId)) return
        const input = recipe.originalRecipeIngredients
        const output = recipe.originalRecipeResult
        recipe.remove()
        event.smelting(output, input)
            .cookingTime(1)
            .xp(0.7)
            .id(`fastsmelting:${oldId.replace(':', '/')}`)
    })
    event.forEachRecipe({ type: 'minecraft:blasting' }, recipe => {
        const oldId = String(recipe.getId())
        if (recipe.removed || excluded.has(oldId)) return
        const input = recipe.originalRecipeIngredients
        const output = recipe.originalRecipeResult
        recipe.remove()
        event.blasting(output, input)
            .cookingTime(1)
            .xp(0.7)
            .id(`fastblasting:${oldId.replace(':', '/')}`)
    })
})
