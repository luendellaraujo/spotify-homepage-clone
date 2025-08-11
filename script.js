// Espera todo o conteúdo do HTML ser carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {
    // Dados dos artistas - array de objetos com nome e imagem
    const artistsData = [
        { name: 'Ariana Grande', image: './assets/artist-1.png' },
        { name: 'Camila Cabello', image: './assets/artist-2.png' },
        { name: 'Lana Del Rey', image: './assets/artist-3.png' },
        { name: 'Halsey', image: './assets/artist-4.png' },
        { name: 'Marina', image: './assets/artist-5.png' },
        { name: 'Tate Mcrae', image: './assets/artist-6.png' },
    ];

    // Dados dos álbuns - array de objetos com nome, artista e imagem
    const albumsData = [
        { name: 'Eternal Sunshine', artist: 'Ariana Grande', image: './assets/album-1.png' },
        { name: 'C,XOXO', artist: 'Camila Cabello', image: './assets/album-2.png' },
        { name: 'So Close To What', artist: 'Tate Mcrae', image: './assets/album-3.png' },
        { name: 'Princess Of Power', artist: 'Marina', image: './assets/album-4.png' },
        { name: 'The Great Impersonator', artist: 'Halsey', image: './assets/album-5.png' },
        { name: 'Addison', artist: 'Addison Rae', image: './assets/album-6.png' },
    ];

    // Seleciona a div no HTML que vai conter a grade de artistas
    const artistsGrid = document.querySelector('.artists-grid')

    // Seleciona a div no HTML que vai conter a grade de álbuns
    const albumsGrid = document.querySelector('.albums-grid')

    // Loop para criar e adicionar um card para cada artista da lista 
    artistsData.forEach(artist => {
        // Cria um novo elemento div para o card do artista
        const artistCard = document.createElement('div')

        // Adiciona a classe 'artist-card' a essa div para aplicar o CSS
        artistCard.classList.add('artist-card')

        // Define o conteúdo HTML do card, usando os dados do artista atual do loop
        artistCard.innerHTML = `
        <div class="card-img">
        <img src="${artist.image}" alt="imagem do ${artist.name}">
        </div>
        <div class="card-content">
        <h3>${artist.name}</h3>
        <p>Artista</p>
        </div>
        `
        // Adiciona o card completo ao grid de artistas
        artistsGrid.appendChild(artistCard)
    })

    // Loop para criar e adicionar um card para cada álbum da lista
    albumsData.forEach(album => {
        // Cria uma nova div para o card do álbum
        const albumCard = document.createElement('div')

        // Adiciona a classe 'album-card' para estilizar com CSS
        albumCard.classList.add('album-card')

        // Define o conteúdo HTML do card, usando os dados do álbum atual
        albumCard.innerHTML = `
        <div class="card-img">
        <img src="${album.image}" alt="imagem do ${album.name}">
        </div>
        <div class="card-content">
        <h3>${album.name}</h3>
        <p>${album.artist}</p>
        </div>
        `
        // Adiciona o card do álbum ao grid de álbuns dentro do HTML
        albumsGrid.appendChild(albumCard)
    })
})


