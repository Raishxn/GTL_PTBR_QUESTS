// priority: -1
// Provides a fluent builder API for machine GUIs, preserving validation and placeholder semantics.
;(() => {
    const prototype = {
        source(source) {
            if (!source || typeof source !== "string") {
                console.warn("[uiEditor] source parameter must be a string, ignored")
            } else this._target.source = source
            return this
        },
        progressBar(texture, direction) {
            if (typeof texture !== "string" || typeof direction !== "string") {
                console.warn("[uiEditor] progressBar parameters must be two strings, ignored")
            } else {
                this._target.progressBar = texture
                this._target.fillDirection = direction
            }
            return this
        },
        sound(sound) {
            if (typeof sound !== "string") console.warn("[uiEditor] sound parameter must be a string, ignored")
            else this._target.sound = sound
            return this
        },
        // Keep original terminator method; config is already pushed when modify() is called.
        push() {}
    }
    const slotProperties = ["newItemInput", "newItemOutput", "newFluidInput", "newFluidOutput"]
    slotProperties.concat(["progressBarPriority"]).forEach(property => {
        prototype[property] = function(value) {
            const isSlot = property !== "progressBarPriority"
            if (!Number.isInteger(value) || (isSlot && value < 0)) {
                console.warn("[uiEditor] " + property + " must be a" + (isSlot ? " non-negative" : "") + " integer, ignored")
            } else this._target[property] = value
            return this
        }
    })
    global.uiEditor = global.uiEditor || {}
    global.uiEditor.machinesToModify = global.uiEditor.machinesToModify || []
    global.uiEditor.modify = function(fieldName) {
        if (!fieldName || typeof fieldName !== "string") {
            console.warn("[uiEditor] modify() parameter fieldName must be a string, ignored")
            // Invalid entries still allow chaining without creating a config or exposing push().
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
