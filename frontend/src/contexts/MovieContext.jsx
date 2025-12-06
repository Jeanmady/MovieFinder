// not a componenet it provides global state and helper functions think of state manager
import {createContext, useState, useContext, useEffect} from 'react';

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {  
    // Provide state to any components wrapped inside of it 
    // children is a reserved prop when you write a component and children is anything that is inside of the component that you rendered

    const [favourites, setFavourites] = useState([]);

    useEffect(() => {
        const storedFavs = localStorage.getItem("favourites");

        if (storedFavs) {
            setFavourites(JSON.parse(storedFavs));
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites));
    }, [favourites])

    const addToFavourites = (movie) => {
        setFavourites(prev => [...prev, movie])
    }
    
    const removeFromFavourites = (movieId) => {
        setFavourites(prev => [...prev.filter(movie => movie.id !== movieId)])
    }

    const isFavourite = (movieId) => {
        return favourites.some(movie => movie.id == movieId)
    }

    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>


}  