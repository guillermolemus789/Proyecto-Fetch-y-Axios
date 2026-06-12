const url = 'https://rickandmortyapi.com/api/character';
const container = document.getElementById('data-container');
const btnFetch = document.getElementById('btn-fetch');
const btnAxios = document.getElementById('btn-axios');

function mostrarPersonajes(personajes) {
    container.innerHTML = '';
    personajes.forEach(personaje => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}">
            <h3>${personaje.name}</h3>
        `;
        container.appendChild(card);
    });
}

function obtenerConFetch() {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la petición Fetch');
            }
            return response.json();
        })
        .then(data => {
            mostrarPersonajes(data.results);
        })
        .catch(error => {
            console.error(error);
        });
}

function obtenerConAxios() {
    axios.get(url)
        .then(response => {
            mostrarPersonajes(response.data.results);
        })
        .catch(error => {
            console.error(error);
        });
}

btnFetch.addEventListener('click', obtenerConFetch);
btnAxios.addEventListener('click', obtenerConAxios);