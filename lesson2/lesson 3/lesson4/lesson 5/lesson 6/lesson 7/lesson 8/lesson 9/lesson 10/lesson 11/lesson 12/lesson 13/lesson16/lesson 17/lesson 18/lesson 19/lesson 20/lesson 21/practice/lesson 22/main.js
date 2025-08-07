const animeInfo = document.querySelector('.anime_info');


let animeList = [];


const showAnimeInfo = async () => {
    const params = new URLSearchParams(window.location.search);
    const animeId = +params.get('id');

    if (!animeId)  {
        animeInfo.innerHTML = '<p>Аниме не найдено<p>';
        return;
    }

    try {
        const response = await fetch('')
    }
}