import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '593873d3cb1c8c91ee665b09306ac08b';
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: 'uk-UA',
    },
});

export const getMovies = async (page = 1, sortBy = 'popularity.desc', genreId = '') => {
    // Формуємо параметри динамічно
    const params = {
        page,
        sort_by: sortBy,
    };

    // Додаємо with_genres ТІЛЬКИ якщо жанр дійсно вибрано
    if (genreId) {
        params.with_genres = genreId;
    }

    const response = await api.get('/discover/movie', { params });
    return response.data;
};

export const searchMovies = async (query, page = 1) => {
    const response = await api.get('/search/movie', {
        params: {
            query,
            page,
        },
    });
    return response.data;
};

export const getGenres = async () => {
    const response = await api.get('/genre/movie/list');
    return response.data.genres;
};

export const getMovieDetails = async (movieId) => {
    const response = await api.get(`/movie/${movieId}`);
    return response.data;
};

export const getImageUrl = (path) => path ? `https://image.tmdb.org/t/p/w500${path}` : 'https://via.placeholder.com/500x750?text=No+Poster';