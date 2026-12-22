// priority: -3
// Merge and apply UI configs after init; slots take max value, style and sound follow original priority.
;(function() {
    "use strict"
    if (!global.uiEditor.machinesToModify) {
        console.warn('[uiEditor] global.uiEditor.machinesToModify not found, aborting')
        global.uiEditor.isLoaded = false
        return -1
    }
    global.uiEditor.isLoaded = true

    let GuiTextures = Java.loadClass('com.gregtechceu.gtceu.api.gui.GuiTextures')
    let FillDirection = Java.loadClass('com.lowdragmc.lowdraglib.gui.texture.ProgressTexture$FillDirection')
    let ITEM_CAP = Java.loadClass('com.gregtechceu.gtceu.api.capability.recipe.ItemRecipeCapability').CAP
    let FLUID_CAP = Java.loadClass('com.gregtechceu.gtceu.api.capability.recipe.FluidRecipeCapability').CAP

    StartupEvents.postInit(() => {
        // These classes must wait until post-init to load
        let GTSoundEntries = Java.loadClass('com.gregtechceu.gtceu.common.data.GTSoundEntries')
        let GTLSoundEntries = Java.loadClass('org.gtlcore.gtlcore.common.data.GTLSoundEntries')
        let GTLAddSoundEntries = Platform.isLoaded('gtladditions') ?
            Java.loadClass('com.gtladd.gtladditions.common.modify.GTLAddSoundEntries') :
            'gtladditionsIsNotLoaded'
        let GTRecipeTypes = Java.loadClass('com.gregtechceu.gtceu.common.data.GTRecipeTypes')
        let GTLRecipeTypes = Java.loadClass('org.gtlcore.gtlcore.common.data.GTLRecipeTypes')
        let GTLAddRecipeTypes = Platform.isLoaded('gtladditions') ?
            Java.loadClass('com.gtladd.gtladditions.common.recipe.GTLAddRecipesTypes') :
            'gtladditionsIsNotLoaded'

        let recipeTypes = [GTRecipeTypes, GTLRecipeTypes, GTLAddRecipeTypes]
        let availableRecipeTypes = recipeTypes.filter(element => typeof element !== 'string')

        // Recipe type class lookup map
        let CLASS_MAP = {
            gtm: GTRecipeTypes,
            gtceu: GTRecipeTypes,
            gtl: GTLRecipeTypes,
            gtlcore: GTLRecipeTypes,
            gtladd: GTLAddRecipeTypes,
            gtladditions: GTLAddRecipeTypes
        }
        // Sound entry lookup map
        let SOUND_MAP = {
            'DTPF': [GTLSoundEntries, 'GTLCore', 'GTLSoundEntries'],
            'FUSIONLOOP': [GTLSoundEntries, 'GTLCore', 'GTLSoundEntries'],
            'FORGE_OF_THE_ANTICHRIST': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'QUANTUM_OSCILLATION': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'GENESIS_ENGINE': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'INTER_STELLAR': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries']
        }

        // Fall back to zero on lookup failure; inputs and outputs share error handling.
        function getMaxCount(recipeType, capability, input) {
            try {
                return input ? recipeType.getMaxInputs(capability) : recipeType.getMaxOutputs(capability)
            } catch (error) {
                console.warn(`[uiEditor] Slot limit lookup failed: ${error}`)
                return 0
            }
        }

        // Keep first-seen order; duplicate fields reuse the first config object and source.
        let mergedConfigs = []
        let byField = Object.create(null)
        let slotProperties = ["newItemInput", "newItemOutput", "newFluidInput", "newFluidOutput"]
        for (let config of global.uiEditor.machinesToModify) {
            let { fieldName, source } = config
            if (!fieldName || typeof fieldName !== "string") {
                console.warn("[uiEditor] Config entry missing source or fieldName, skipped:", config)
                continue
            }
            if (!source || typeof source !== "string") config.source = undefined
            if (!byField[fieldName]) {
                byField[fieldName] = config
                mergedConfigs.push(config)
                continue
            }
            let target = byField[fieldName]
            slotProperties.forEach(property => {
                target[property] = Math.max(target[property] ?? 0, config[property] ?? 0)
            })
            // Keep original rule: ties overwrite with later entry, comparing against first config priority.
            if ((target.progressBarPriority ?? 0) <= (config.progressBarPriority ?? 0)) {
                target.progressBar = config.progressBar
                target.fillDirection = config.fillDirection
                target.sound = config.sound
            }
        }
        console.log("[uiEditor] Config merge complete, " + mergedConfigs.length + " machines to modify")

        // Apply modifications one by one
        for (let config of mergedConfigs) {
            let { source, fieldName, progressBar, fillDirection, sound } = config

            // Determine recipe type source
            let recipeTypeClass
            if (source && typeof source === 'string') {
                let recipeType = CLASS_MAP[source.toLowerCase()]
                if (!recipeType) {
                    console.warn(`[uiEditor] Source ${source} does not exist, skipping`)
                    continue
                }
                if (typeof recipeType === 'string') {
                    console.warn(`[uiEditor] ${fieldName} tried to use a recipe type from an uninstalled mod, skipping`)
                    continue
                }
                recipeTypeClass = recipeType
            } else {
                for (let recipeType of availableRecipeTypes) {
                    try {
                        if (recipeType[fieldName] !== undefined) {
                            recipeTypeClass = recipeType
                            break
                        }
                    } catch (e) { }
                }
                if (!recipeTypeClass) {
                    console.warn(`[uiEditor] ${fieldName} does not exist, skipping`)
                    continue
                }
            }
            let recipeType = recipeTypeClass[fieldName]

            // Unspecified or string slots keep original value; query defaults before logging previous counts.
            let slots = [
                ["newItemInput", ITEM_CAP, true], ["newItemOutput", ITEM_CAP, false],
                ["newFluidInput", FLUID_CAP, true], ["newFluidOutput", FLUID_CAP, false]
            ]
            let desired = slots.map(([property, capability, input]) => {
                let value = config[property]
                return value === undefined || typeof value === "string" ? getMaxCount(recipeType, capability, input) : value
            })
            let current = slots.map(([, capability, input]) => getMaxCount(recipeType, capability, input))
            recipeType.setMaxIOSize(desired[0], desired[1], desired[2], desired[3])
            console.log(`[uiEditor] Modified successfully: ${fieldName} => II:${current[0]}->${desired[0]} IO:${current[1]}->${desired[1]}` +
                ` FI:${current[2]}->${desired[2]} FO:${current[3]}->${desired[3]}`)

            // Modify progress bar style
            if (progressBar && fillDirection) {
                try {
                    let texture = GuiTextures[progressBar]
                    let direction = FillDirection[fillDirection]
                    recipeType.setProgressBar(texture, direction)
                    console.log(`[uiEditor] Progress bar style updated: ${fieldName} -> ${progressBar}, ${fillDirection}`)
                } catch (error) {
                    console.warn(`[uiEditor] ${fieldName} : invalid progress bar config: ${progressBar}, ${fillDirection}, skipping`)
                }
            }

            // Modify sound effect
            if (sound) {
                let modifySound = (entries, entriesDisplayName) => {
                    try {
                        let soundEntry = entries[sound]
                        recipeType.setSound(soundEntry)
                        console.log(`[uiEditor] Sound updated: ${fieldName} -> ${sound}`)
                    } catch (err) {
                        console.warn(`[uiEditor] ${fieldName}: invalid sound config: ${entriesDisplayName}.${sound} does not exist, skipping`)
                    }
                }
                if (SOUND_MAP[sound]) {
                    let [entries, modId, displayName] = SOUND_MAP[sound]
                    if (entries !== `${modId.toLowerCase()}IsNotLoaded`) {
                        modifySound(entries, displayName)
                    } else {
                        console.warn(`[uiEditor] ${fieldName} tried to use sound from ${modId}, but the mod is not installed, skipping`)
                    }
                } else {
                    modifySound(GTSoundEntries, "GTSoundEntries")
                }
            }
        }
        console.log('[uiEditor] All modifications complete')
    })
})()
