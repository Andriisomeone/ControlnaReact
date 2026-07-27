import React from 'react';
import { MoviesListCard } from './MoviesListCard';

export const MoviesList = ({ movies }) => {
    if (!movies.length) return <p>Фільмів не знайдено.</p>;

    return (
        <div className="movies-grid">
            {movies.map((movie) => (
                <MoviesListCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
};