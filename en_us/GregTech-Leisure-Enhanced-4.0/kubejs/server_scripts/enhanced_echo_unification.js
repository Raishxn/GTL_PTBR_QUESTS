// priority: -20001
// Keep hand-written Echo Shard implosion recipes, precisely removing legacy duplicates while keeping C2 recipes.
// Electric route remains 4 dust → 3 shards, UV, 1 tick; normal route retains 4 explosives, duration, EU, and ash byproduct chance.
ServerEvents.recipes(event => {
    event.remove({ id: 'gtceu:electric_implosion_compressor/electric_implode_dust_echo_shard_' })
    ;['powderbarrel', 'tnt', 'dynamite', 'itnt'].forEach(explosive => {
        event.remove({ id: 'gtceu:implosion_compressor/implode_dust_echo_shard__' + explosive })
    })
})
