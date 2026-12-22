// priority: -1
// Fornece interface encadeada para configurar GUIs de máquinas, mantendo validação e placeholders.
;(() => {
    const prototype = {
        source(source) {
            if (!source || typeof source !== "string") {
                console.warn("[uiEditor] Parâmetro source deve ser string, ignorado")
            } else this._target.source = source
            return this
        },
        progressBar(texture, direction) {
            if (typeof texture !== "string" || typeof direction !== "string") {
                console.warn("[uiEditor] Parâmetros de progressBar devem ser duas strings, ignorado")
            } else {
                this._target.progressBar = texture
                this._target.fillDirection = direction
            }
            return this
        },
        sound(sound) {
            if (typeof sound !== "string") console.warn("[uiEditor] Parâmetro sound deve ser string, ignorado")
            else this._target.sound = sound
            return this
        },
        // Mantém método final original; a configuração já é inserida ao chamar modify().
        push() {}
    }
    const slotProperties = ["newItemInput", "newItemOutput", "newFluidInput", "newFluidOutput"]
    slotProperties.concat(["progressBarPriority"]).forEach(property => {
        prototype[property] = function(value) {
            const isSlot = property !== "progressBarPriority"
            if (!Number.isInteger(value) || (isSlot && value < 0)) {
                console.warn("[uiEditor] " + property + " deve ser um inteiro" + (isSlot ? " não negativo" : "") + ", ignorado")
            } else this._target[property] = value
            return this
        }
    })
    global.uiEditor = global.uiEditor || {}
    global.uiEditor.machinesToModify = global.uiEditor.machinesToModify || []
    global.uiEditor.modify = function(fieldName) {
        if (!fieldName || typeof fieldName !== "string") {
            console.warn("[uiEditor] Parâmetro fieldName de modify() deve ser string, operação ignorada")
            // Entradas inválidas ainda suportam encadeamento sem criar config ou expor push().
            let ignored = {}
            ;["source", "progressBar", "sound", "progressBarPriority"].concat(slotProperties).forEach(method => {
                ignored[method] = function() { return this }
            })
            return ignored
        }
        const config = { fieldName: fieldName }
        global.uiEditor.machinesToModify.push(config)
        const builder = Object.create(prototype)
        builder._target = config
        return builder
    }
    global.uiEditor.uiEditor_builder = { isLoaded: true }
})()
