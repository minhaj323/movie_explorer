import React, { useEffect, useState } from 'react'
import SearchBar from './components/Searchbar';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';
import MovieCard from './components/movieCard';
import { FaHeart } from "react-icons/fa";

const App = () => {

  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState("search");

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // 🔥 Fetch Movies
  useEffect(() => {

    if (view === "favorites") return;

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        let url;

        if (searchTerm) {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=${page}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch movies");

        const data = await res.json();

        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 0, 500));

      } catch (err) {
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

  }, [searchTerm, page, view]);

  // 🔥 Handle Search
  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1);
    setView("search");
  };

  // 🔥 Toggle Favorite
  const toggleFavorite = (movie) => {
    const exists = favorites.find(fav => fav.id === movie.id);

    if (exists) {
      setFavorites(favorites.filter(fav => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  const displayMovies = view === "favorites" ? favorites : movies;

  // 🔥 Smart Pagination Logic (max 5 buttons)
  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);

    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="min-h-screen bg-base-200">

      {/* 🔥 Navbar */}
      <div className="bg-base-100 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

          <h1 className="text-3xl font-extrabold">
            🎬 Movie Explorer
          </h1>

          {view === "search" && (
            <div className='w-full max-w-md'>
              <SearchBar onSearch={handleSearch} />
            </div>
          )}

          <div className='tabs tabs-border'>

            <button
              className={`tab text-lg ${view === "search" ? "tab-active" : ""}`}
              onClick={() => {
                setView("search");
                setPage(1);
              }}
            >
              Search / Popular
            </button>

            <button
              className={`tab text-lg flex items-center gap-2 
              ${view === "favorites" ? "tab-active" : ""}`}
              onClick={() => setView("favorites")}
            >
              <FaHeart className="text-red-500 text-xl" />
              {favorites.length > 0 && (
                <span className="badge badge-sm badge-error">
                  {favorites.length}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* 🔥 Content */}
      <div className="max-w-7xl mx-auto p-4">

        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && displayMovies.length === 0 && (
          <div className="text-center mt-10">
            {view === "favorites"
              ? "No favorites yet. Add some movies ❤️"
              : "No movies found. Try another search."}
          </div>
        )}

        {!loading && !error && displayMovies.length > 0 && (
          <>
            {/* Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
              {displayMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  toggleFavorite={toggleFavorite}
                  isFavorite={favorites.some(fav => fav.id === movie.id)}
                />
              ))}
            </div>

            {/* 🔥 Pagination */}
            {view === "search" && totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2 mt-10">

                <button
                  className="btn btn-sm"
                  disabled={page === 1}
                  onClick={() => {
                    setPage(page - 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Prev
                </button>

                {getPageNumbers().map(num => (
                  <button
                    key={num}
                    onClick={() => {
                      setPage(num);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`btn btn-sm ${page === num ? "btn-primary" : ""}`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  className="btn btn-sm"
                  disabled={page === totalPages}
                  onClick={() => {
                    setPage(page + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Next
                </button>

              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default App;