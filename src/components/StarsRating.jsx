import React from 'react';

export const StarsRating = ({ rating }) => {
    const starsCount = Math.round(rating / 2);

    return (
        <div className="stars">
            {'★'.repeat(starsCount)}{'☆'.repeat(5 - starsCount)}
            <span style={{ marginLeft: '5px', color: '#94a3b8' }}>({rating})</span>
        </div>
    );
};