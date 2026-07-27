import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PosterPreview } from './PosterPreview';
import { StarsRating } from './StarsRating';

export const MoviesListCard = ({ movie }) => {
    const navigate = useNavigate();

    return (
        <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
            <PosterPreview path={movie.poster_path} alt={movie.title} />
            <div className="movie-card-content">
                <h3>{movie.title}</h3>
                <StarsRating rating={movie.vote_average} />
            </div>
        </div>
    );
};