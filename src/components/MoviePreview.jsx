import React from "react";
import { useNavigate } from "react-router-dom";

const MoviePreview = ({ movie }) => {
  const navigate = useNavigate();

  // Handle missing poster placeholders gracefully
  const posterUrl =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster+Available";

  return (
    <div className="bg-slate-800 border border-slate-700/60 rounded-2xl overflow-hidden shadow-xl flex flex-col group hover:border-slate-600 transition-all">
      <div className="relative overflow-hidden aspect-[2/3] bg-slate-900">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-100 line-clamp-2 group-hover:text-amber-400 transition-colors">
            {movie.Title}
          </h3>
          <span className="inline-block bg-slate-700 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-md mt-2">
            {movie.Year}
          </span>
        </div>
        <button
          onClick={() => navigate(`/movie/${movie.imdbID}`)}
          className="w-full text-center bg-slate-700 hover:bg-amber-500 text-slate-200 hover:text-slate-950 font-semibold py-2.5 px-4 rounded-xl transition-all text-sm active:scale-95"
        >
          More Information
        </button>
      </div>
    </div>
  );
};

export default MoviePreview;
