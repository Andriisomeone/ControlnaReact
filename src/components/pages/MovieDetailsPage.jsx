import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, getImageUrl } from "../../services/tmdbApi.js";
import { Header } from '../Header';
import { MovieInfo } from '../MovieInfo';

export const MovieDetailsPage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        getMovieDetails(id).then(setMovie);
    }, [id]);

    if (!movie) return <div className="container">Завантаження...</div>;

    return (
        <>
            <Header />
            <div className="container">
                <Link to="/" style={{ display: 'inline-block', marginBottom: '15px', color: '#38bdf8' }}>
                    ← Повернутися до списку
                </Link>
                <div className="movie-details">
                    <img src={getImageUrl(movie.poster_path)} alt={movie.title} />
                    <MovieInfo
                        title={movie.title}
                        overview={movie.overview}
                        voteAverage={movie.vote_average}
                        genres={movie.genres}
                    />
                </div>
            </div>
        </>
    );
};