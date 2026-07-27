import React from 'react';
import { Link } from 'react-router-dom';
import { UserInfo } from './UserInfo';

export const Header = ({ searchQuery, setSearchQuery }) => {
    return (
        <header className="header">
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h2>🎬 MoviesApp</h2>
            </Link>
            {setSearchQuery && (
                <input
                    type="text"
                    className="search-input"
                    placeholder="Пошук фільмів..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            )}
            <UserInfo />
        </header>
    );
};