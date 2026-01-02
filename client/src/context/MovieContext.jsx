import React, { createContext, useContext, useState, useEffect } from 'react';

const MovieContext = createContext();

// Mock Data
const INITIAL_MOVIES = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    duration: "2h 28m",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=crop",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    price: 15
  },
  {
    id: 2,
    title: "Dune: Part Two",
    genre: "Sci-Fi/Adventure",
    duration: "2h 46m",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    price: 18
  },
  {
    id: 3,
    title: "The Grand Budapest Hotel",
    genre: "Comedy/Drama",
    duration: "1h 39m",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?q=80&w=800&auto=format&fit=crop",
    description: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years under an exceptional concierge.",
    price: 14
  },
  {
    id: 4,
    title: "Interstellar",
    genre: "Sci-Fi",
    duration: "2h 49m",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=800&auto=format&fit=crop",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    price: 16
  }
];

const INITIAL_SHOWTIMES = [
  "10:00 AM", "01:30 PM", "04:45 PM", "08:00 PM", "11:15 PM"
];

const INITIAL_THEATRES = ["IMAX Hall A", "Dolby Cinema B", "Standard Screen C"];

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [bookings, setBookings] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // Mock "Database" methods
  const addMovie = (movie) => {
    const newMovie = { ...movie, id: Date.now() };
    setMovies([...movies, newMovie]);
  };

  const addBooking = (booking) => {
    setBookings([...bookings, { ...booking, id: Date.now(), timestamp: new Date() }]);
  };

  const getMovie = (id) => movies.find(m => m.id === parseInt(id));

  return (
    <MovieContext.Provider value={{
      movies,
      addMovie,
      bookings,
      addBooking,
      getMovie,
      isAdmin,
      toggleAdmin: () => setIsAdmin(!isAdmin),
      showtimes: INITIAL_SHOWTIMES,
      theatres: INITIAL_THEATRES
    }}>
      {children}
    </MovieContext.Provider>
  );
}

export function useMovieContext() {
  return useContext(MovieContext);
}
