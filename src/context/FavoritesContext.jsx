
import { createContext, useState, useEffect } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {

    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('newsapp-favorites');
        return saved ? JSON.parse(saved) : [];
    });


    useEffect(() => {
        localStorage.setItem('newsapp-favorites', JSON.stringify(favorites));
    }, [favorites]);


    const addFavorite = (source) => {
        setFavorites((prev) => [...prev, source]);
    };


    const removeFavorite = (sourceId) => {
        setFavorites((prev) => prev.filter((source) => source.id !== sourceId));
    };


    const isFavorite = (sourceId) => {
        return favorites.some((source) => source.id === sourceId);
    };


    const toggleFavorite = (source) => {
        if (isFavorite(source.id)) {
            removeFavorite(source.id);
        } else {
            addFavorite(source);
        }
    };

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                addFavorite,
                removeFavorite,
                isFavorite,
                toggleFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}
