// https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0

// Variable donde se irá acumulando el HTML de los pokemones
let listapokemones = ''

// Función para mostrar cada Pokémon en pantalla
const mostrarPokemon = (pokemon) => {

    // 👇 Evita error si la imagen no existe
    const imagen = pokemon.sprites?.other?.showdown?.front_default || ''

    // 👇 Obtener tipos (agua, fuego, etc.)
    const tipos = pokemon.types.map(t => t.type.name).join(', ')

    // Se va concatenando cada tarjeta
    listapokemones += `
    <div class="col-md-4">
        <div class="card" style="width: 18rem;">
            
            <img src="${imagen}" class="card-img-top" style="height:200px; object-fit:contain;">

            <div class="card-body">
                <h5 class="card-title">${pokemon.name}</h5>

                <p class="card-text"><strong>ID:</strong> ${pokemon.id}</p>

                <p class="card-text"><strong>Tipo:</strong> ${tipos}</p>

                <!-- Botón que lleva a la otra página -->
                <a href="detalle.html?id=${pokemon.id}" class="btn btn-primary">
                    Ver más
                </a>

            </div>
        </div>
    </div>`

    // Se selecciona el contenedor del HTML
    const contenedor = document.getElementById('listapokemones')

    // Se inserta todo el contenido acumulado
    contenedor.innerHTML = listapokemones
}

// Traer en un array cada pokemon con su url, luego hacer una peticion a cada url para obtener la informacion
// de cada pokemon, y mostrar en consola el nombre, id y tipo de cada pokemon obtenido.
const addpokemon = (url) => {
    fetch(url)
        .then(data => data.json())
        .then(data => {

            // 👇 Mostrar en consola lo que pedía el ejercicio
            console.log(
                'Nombre:', data.name,
                '| ID:', data.id,
                '| Tipo:', data.types.map(t => t.type.name).join(', ')
            )

            // 👇 Mostrar en pantalla
            mostrarPokemon(data) 
        })
        .catch(error => {
            console.error('Error al traer el pokemon:', error)
        })
}

// Cuando carga la pagina, se hace una peticion a la api de pokemon para obtener los primeros 50 pokemones,
// luego se muestra en consola el nombre y url de cada pokemon obtenido.
window.addEventListener('load', () => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100&offset=0')
        .then(response => response.json())
        .then(data => {

            console.info('Lista de pokemones:', data.results)

            // Recorrer cada pokemon y llamar la función
            data.results.forEach((pokemon) => {
                addpokemon(pokemon.url)
            })

        })
        .catch(error => {
            console.error('Error en conexion con el fetch', error)
        });
})