import React, { useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useContext(MovieContext);
  const { selectedMovie, loading, error } = state;

  useEffect(() => {
    const fetchMovie = async () => {
      dispatch({ type: "FETCH_START" });
      const apiKey = import.meta.env.VITE_OMDB_API_KEY;

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`,
        );
        const data = await response.json();

        if (data.Response === "True") {
          dispatch({ type: "FETCH_MOVIE_SUCCESS", payload: data });
        } else {
          dispatch({
            type: "FETCH_ERROR",
            payload: data.Error || "Failed to locate details.",
          });
        }
      } catch (err) {
        dispatch({
          type: "FETCH_ERROR",
          payload: "Network error encountered.",
        });
      }
    };
    fetchMovie();
  }, [id, dispatch]);

  if (loading)
    return (
      <div className="text-center text-slate-500 font-medium py-20 text-lg animate-pulse">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="text-center text-red-600 font-medium py-20">
        Error: {error}
      </div>
    );
  if (!selectedMovie) return null;

  const posterUrl =
    selectedMovie.Poster !== "N/A"
      ? selectedMovie.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <div className="min-h-screen bg-white p-4 sm:p-8 font-sans antialiased text-slate-800">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Main Title Header */}
        <header className="text-center py-4">
          <h1 className="text-4xl font-normal text-slate-900 tracking-tight">
            Movie Finder
          </h1>
        </header>

        {/* Go Back Text Link */}
        <div className="text-left max-w-3xl mx-auto px-2">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:underline font-medium text-base transition-all"
          >
            Go Back
          </button>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto items-start pt-2">
          {/* Left Column: Movie Poster */}
          <div className="rounded border border-slate-200 overflow-hidden shadow-sm bg-slate-50">
            <img
              src={posterUrl}
              alt={selectedMovie.Title}
              className="w-full h-auto object-cover display:block"
            />
          </div>

          {/* Right Column: Origin Detail Card */}
          <div className="border border-slate-300 rounded bg-white overflow-hidden shadow-sm">
            <div className="bg-sky-100/70 border-b border-slate-300 px-4 py-2.5 text-sm font-semibold text-sky-500">
              Movie Details
            </div>

            <div className="p-5 space-y-4">
              {/* Title */}
              <h2 className="text-xl font-bold text-slate-900 leading-tight">
                {selectedMovie.Title}
              </h2>

              {/* Green Pill Badges */}
              <div className="flex flex-wrap gap-1.5 text-xs font-semibold text-white">
                <span className="bg-emerald-500 px-2.5 py-1 rounded-full">
                  Released {selectedMovie.Year}
                </span>
                <span className="bg-emerald-500 px-2.5 py-1 rounded-full">
                  {selectedMovie.Runtime}
                </span>
                <span className="bg-emerald-500 px-2.5 py-1 rounded-full">
                  {selectedMovie.Genre}
                </span>
              </div>

              {/* Plot Summary */}
              <p className="text-sm text-slate-800 leading-relaxed font-normal">
                {selectedMovie.Plot || "No description available."}
              </p>

              {/* Awards / Nominations text block */}
              {selectedMovie.Awards && selectedMovie.Awards !== "N/A" && (
                <p className="text-sm text-slate-700 font-normal border-t border-slate-100 pt-3">
                  {selectedMovie.Awards}
                </p>
              )}

              {/* Scores Block */}
              <div className="space-y-1 pt-2 text-sm text-slate-900">
                <p>
                  <span className="font-bold">Metascore:</span>{" "}
                  {selectedMovie.Metascore
                    ? `${selectedMovie.Metascore}/100`
                    : "N/A"}
                </p>
                <p>
                  <span className="font-bold">IMDB:</span>{" "}
                  {selectedMovie.imdbRating || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
