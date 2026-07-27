import React from 'react';
import { StarsRating } from './StarsRating';
import { GenreBadge } from './GenreBadge';

export const MovieInfo = ({ title, overview, voteAverage, genres }) => {
    return (
        <div className="movie-info">
            <h2>{title}</h2>
            <StarsRating rating={voteAverage} />
            <div className="genres-list" style={{ marginTop: '10px' }}>
                {genres && genres.map((g) => <GenreBadge key={g.id} genre={g} />)}
            </div>
            <p style={{ marginTop: '15px', lineHeight: '1.6' }}>{overview}</p>
        </div>
    );
};