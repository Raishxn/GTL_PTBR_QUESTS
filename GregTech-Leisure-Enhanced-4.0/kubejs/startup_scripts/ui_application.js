// priority: -3
// Mescla e aplica configurações de interface após inicialização; slots usam o máximo, estilo e som seguem a prioridade original.
;(function() {
    "use strict"
    if (!global.uiEditor.machinesToModify) {
        console.warn('[uiEditor] global.uiEditor.machinesToModify não encontrado, encerrando')
        global.uiEditor.isLoaded = false
        return -1
    }
    global.uiEditor.isLoaded = true

    let GuiTextures = Java.loadClass('com.gregtechceu.gtceu.api.gui.GuiTextures')
    let FillDirection = Java.loadClass('com.lowdragmc.lowdraglib.gui.texture.ProgressTexture$FillDirection')
    let ITEM_CAP = Java.loadClass('com.gregtechceu.gtceu.api.capability.recipe.ItemRecipeCapability').CAP
    let FLUID_CAP = Java.loadClass('com.gregtechceu.gtceu.api.capability.recipe.FluidRecipeCapability').CAP

    StartupEvents.postInit(() => {
        // Estas classes só podem ser carregadas após a inicialização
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

        // Tabela de mapeamento de classes de tipo de receita
        let CLASS_MAP = {
            gtm: GTRecipeTypes,
            gtceu: GTRecipeTypes,
            gtl: GTLRecipeTypes,
            gtlcore: GTLRecipeTypes,
            gtladd: GTLAddRecipeTypes,
            gtladditions: GTLAddRecipeTypes
        }
        // Tabela de mapeamento de efeitos sonoros
        let SOUND_MAP = {
            'DTPF': [GTLSoundEntries, 'GTLCore', 'GTLSoundEntries'],
            'FUSIONLOOP': [GTLSoundEntries, 'GTLCore', 'GTLSoundEntries'],
            'FORGE_OF_THE_ANTICHRIST': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'QUANTUM_OSCILLATION': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'GENESIS_ENGINE': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries'],
            'INTER_STELLAR': [GTLAddSoundEntries, 'GTLAdditions', 'GTLAddSoundEntries']
        }

        // Retorna zero em falha de consulta; entrada e saída usam o mesmo tratamento de erro.
        function getMaxCount(recipeType, capability, input) {
            try {
                return input ? recipeType.getMaxInputs(capability) : recipeType.getMaxOutputs(capability)
            } catch (error) {
                console.warn(`[uiEditor] Falha ao consultar limite de slots: ${error}`)
                return 0
            }
        }

        // Mantém a ordem da primeira ocorrência; campos iguais reutilizam a primeira configuração e origem.
        let mergedConfigs = []
        let byField = Object.create(null)
        let slotProperties = ["newItemInput", "newItemOutput", "newFluidInput", "newFluidOutput"]
        for (let config of global.uiEditor.machinesToModify) {
            let { fieldName, source } = config
            if (!fieldName || typeof fieldName !== "string") {
                console.warn("[uiEditor] Configuração sem source ou fieldName, ignorada:", config)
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
            // Mantém regra original: mesma prioridade sobrescreve com a posterior, comparando com a primeira.
            if ((target.progressBarPriority ?? 0) <= (config.progressBarPriority ?? 0)) {
                target.progressBar = config.progressBar
                target.fillDirection = config.fillDirection
                target.sound = config.sound
            }
        }
        console.log("[uiEditor] Mesclagem concluída, " + mergedConfigs.length + " máquinas serão modificadas")

        // Aplica as modificações uma a uma
        for (let config of mergedConfigs) {
            let { source, fieldName, progressBar, fillDirection, sound } = config

            // Determina a origem do tipo de receita
            let recipeTypeClass
            if (source && typeof source === 'string') {
                let recipeType = CLASS_MAP[source.toLowerCase()]
                if (!recipeType) {
                    console.warn(`[uiEditor] Origem ${source} não existe, ignorando`)
                    continue
                }
                if (typeof recipeType === 'string') {
                    console.warn(`[uiEditor] ${fieldName} tentou usar tipo de receita de mod não instalado, ignorando`)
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
                    console.warn(`[uiEditor] ${fieldName} não existe, ignorando`)
                    continue
                }
            }
            let recipeType = recipeTypeClass[fieldName]

            // Slots não especificados ou string mantêm o valor original; consulta os padrões antes de registrar.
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
            console.log(`[uiEditor] Modificado com sucesso: ${fieldName} => II:${current[0]}->${desired[0]} IO:${current[1]}->${desired[1]}` +
                ` FI:${current[2]}->${desired[2]} FO:${current[3]}->${desired[3]}`)

            // Modifica o estilo da barra de progresso
            if (progressBar && fillDirection) {
                try {
                    let texture = GuiTextures[progressBar]
                    let direction = FillDirection[fillDirection]
                    recipeType.setProgressBar(texture, direction)
                    console.log(`[uiEditor] Estilo da barra de progresso alterado: ${fieldName} -> ${progressBar}, ${fillDirection}`)
                } catch (error) {
                    console.warn(`[uiEditor] ${fieldName} : configuração inválida de barra de progresso: ${progressBar}, ${fillDirection}, ignorando`)
                }
            }

            // Modifica o efeito sonoro
            if (sound) {
                let modifySound = (entries, entriesDisplayName) => {
                    try {
                        let soundEntry = entries[sound]
                        recipeType.setSound(soundEntry)
                        console.log(`[uiEditor] Efeito sonoro alterado: ${fieldName} -> ${sound}`)
                    } catch (err) {
                        console.warn(`[uiEditor] ${fieldName}: configuração inválida de som: ${entriesDisplayName}.${sound} não existe, ignorando`)
                    }
                }
                if (SOUND_MAP[sound]) {
                    let [entries, modId, displayName] = SOUND_MAP[sound]
                    if (entries !== `${modId.toLowerCase()}IsNotLoaded`) {
                        modifySound(entries, displayName)
                    } else {
                        console.warn(`[uiEditor] ${fieldName} tentou usar som de ${modId}, mas o mod não está instalado, ignorando`)
                    }
                } else {
                    modifySound(GTSoundEntries, "GTSoundEntries")
                }
            }
        }
        console.log('[uiEditor] Todas as modificações concluídas')
    })
})()
