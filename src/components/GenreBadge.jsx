import React from 'react';

export const GenreBadge = ({ genre, isActive, onClick }) => {
    return (
        <button
            className={`genre-badge ${isActive ? 'active' : ''}`}
            onClick={() => onClick && onClick(genre.id)}
        >
            {genre.name}
        </button>
    );
};