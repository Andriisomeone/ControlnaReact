import React, { useState, useEffect } from 'react';
import { getMovies, searchMovies, getGenres } from "../../services/tmdbApi.js";
import { Header } from '../Header';
import { MoviesList } from '../MoviesList';
import { GenreBadge } from '../GenreBadge';
import { Pagination } from '../Pagination';

export const MoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('popularity.desc');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        getGenres()
            .then(data => setGenres(data || []))
            .catch(err => console.error("Помилка завантаження жанрів:", err));
    }, []);

    useEffect(() => {
        const fetchMoviesData = async () => {
            try {
                let data;
                // Очищаємо рядок від зайвих пробілів
                const cleanQuery = searchQuery ? searchQuery.trim() : '';

                if (cleanQuery) {
                    data = await searchMovies(cleanQuery, page);
                } else {
                    data = await getMovies(page, sortBy, selectedGenre);
                }

                if (data && data.results) {
                    setMovies(data.results);
                    setTotalPages(data.total_pages > 500 ? 500 : data.total_pages);
                } else {
                    setMovies([]);
                }
            } catch (error) {
                console.error("Помилка при отриманні фільмів:", error);
                setMovies([]);
            }
        };

        fetchMoviesData();
    }, [page, sortBy, selectedGenre, searchQuery]);

    const handleGenreClick = (id) => {
        setSelectedGenre(prev => prev === id ? '' : id);
        setPage(1);
    };

    return (
        <>
            <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <div className="container">
                <div className="controls">
                    <div>
                        <label style={{ marginRight: '10px' }}>Сортування:</label>
                        <select className="select-input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="popularity.desc">За популярністю</option>
                            <option value="vote_average.desc">За рейтингом</option>
                            <option value="release_date.desc">За датою виходу</option>
                        </select>
                    </div>
                </div>

                <div className="genres-list">
                    {genres && genres.map((g) => (
                        <GenreBadge
                            key={g.id}
                            genre={g}
                            isActive={selectedGenre === g.id}
                            onClick={handleGenreClick}
                        />
                    ))}
                </div>

                <MoviesList movies={movies} />

                {totalPages > 1 && (
                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={(newPage) => setPage(newPage)}
                    />
                )}
            </div>
        </>
    );
};