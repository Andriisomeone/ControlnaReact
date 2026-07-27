import React from 'react';
import { getImageUrl } from '../services/tmdbApi';

export const PosterPreview = ({ path, alt }) => {
    return <img className="poster" src={getImageUrl(path)} alt={alt} />;
};