const contenedor = document.getElementById('detalle')

// Obtener ID de la URL
const params = new URLSearchParams(window.location.search)
const id = params.get('id')

const cargarPokemon = async () => {
    try {

        // 🔹 Datos básicos
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        const pokemon = await res.json()

        // 🔹 Species (descripción)
        const res2 = await fetch(pokemon.species.url)
        const species = await res2.json()

        const descripcionObj = species.flavor_text_entries.find(
            e => e.language.name === 'es'
        )

        const descripcion = descripcionObj 
            ? descripcionObj.flavor_text 
            : 'Sin descripción'

        // 🔹 Evoluciones
        const res3 = await fetch(species.evolution_chain.url)
        const evoData = await res3.json()

let evo = evoData.chain
let evoluciones = []

// Obtener nombres de evoluciones
do {
    evoluciones.push(evo.species.name)
    evo = evo.evolves_to[0]
} while (evo)

// 🔥 Obtener imagen de cada evolución
const evolucionesHTML = await Promise.all(
    evoluciones.map(async (nombre) => {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        const data = await res.json()

        const imagen = data.sprites.front_default

        return `
            <div style="display:inline-block; text-align:center; margin:10px;">
                <img src="${imagen}" style="height:100px;">
                <p>${nombre}</p>
            </div>
        `
    })
)
        // 🔹 Render final
        contenedor.innerHTML = `
            <h2>${pokemon.name} (#${pokemon.id})</h2>

            <img src="${pokemon.sprites.front_default}">

            <h3>Tipos</h3>
            <p>${pokemon.types.map(t => t.type.name).join(', ')}</p>

            <h3>Habilidades</h3>
            <p>${pokemon.abilities.map(a => a.ability.name).join(', ')}</p>

            <h3>Movimientos</h3>
            <p>${pokemon.moves.slice(0,5).map(m => m.move.name).join(', ')}</p>

            <h3>Descripción</h3>
            <p>${descripcion}</p>

            <h3>Evoluciones</h3>
            <div>${evolucionesHTML.join('')}</div>

            <br>
            <a href="index.html">Volver</a>
        `

    } catch (error) {
        console.error('Error:', error)
    }
}

cargarPokemon()