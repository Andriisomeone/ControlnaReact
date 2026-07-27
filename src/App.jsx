import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MoviesPage } from './components/pages/MoviesPage';
import { MovieDetailsPage } from './components/pages/MovieDetailsPage';

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MoviesPage />} />
                <Route path="/movie/:id" element={<MovieDetailsPage />} />
            </Routes>
        </Router>
    );
}