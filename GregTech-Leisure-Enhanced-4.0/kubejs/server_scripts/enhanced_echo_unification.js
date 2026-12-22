// priority: -20001
// Mantém as receitas manuais de implosão de Fragmento de Eco, removendo exatamente duplicatas antigas e mantendo as do C2.
// A rota elétrica permanece 4 pó → 3 fragmentos, UV, 1 tick; a rota normal mantém 4 explosivos, duração, EU e chance de cinza.
ServerEvents.recipes(event => {
    event.remove({ id: 'gtceu:electric_implosion_compressor/electric_implode_dust_echo_shard_' })
    ;['powderbarrel', 'tnt', 'dynamite', 'itnt'].forEach(explosive => {
        event.remove({ id: 'gtceu:implosion_compressor/implode_dust_echo_shard__' + explosive })
    })
})
