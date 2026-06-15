import React, { useState, useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import MoviePreview from "./MoviePreview";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { state, dispatch } = useContext(MovieContext);
  const { movies, loading, error } = state;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    dispatch({ type: "FETCH_START" });
    const apiKey = import.meta.env.VITE_OMDB_API_KEY;

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm.trim())}`,
      );
      const data = await response.json();

      if (data.Response === "True") {
        dispatch({ type: "FETCH_MOVIES_SUCCESS", payload: data.Search });
      } else {
        dispatch({
          type: "FETCH_ERROR",
          payload: data.Error || "No movies found.",
        });
      }
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: "Failed to fetch movies." });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
          Movie Finder
        </h1>
        <p className="text-slate-400 mt-2">
          Discover your next cinematic experience
        </p>
      </header>

      <form
        onSubmit={handleSearch}
        className="max-w-2xl mx-auto flex gap-3 mb-12"
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search movies... (e.g., Inception)"
          className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold px-6 py-3 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-orange-500/10 active:scale-95"
        >
          Search
        </button>
      </form>

      {loading && (
        <p className="text-center text-amber-500 font-medium animate-pulse text-lg">
          Searching the archives...
        </p>
      )}

      {error && (
        <div className="max-w-md mx-auto text-center bg-red-950/40 border border-red-800 text-red-400 p-4 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {!loading &&
          !error &&
          movies.map((movie) => (
            <MoviePreview key={movie.imdbID} movie={movie} />
          ))}
      </div>
    </div>
  );
};

export default Home;
