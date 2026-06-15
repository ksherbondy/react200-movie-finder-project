import { createContext, useReducer, createElement } from 'react';

export const MovieContext = createContext();

const initialState = {
  loading: false,
  error: null,
  movies: [],
  selectedMovie: null,
};

const movieReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_MOVIES_SUCCESS':
      return { ...state, loading: false, movies: action.payload, error: null };
    case 'FETCH_MOVIE_SUCCESS':
      return { ...state, loading: false, selectedMovie: action.payload, error: null };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const MovieProvider = ({ children }) => {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  return createElement(
    MovieContext.Provider,
    { value: { state, dispatch } },
    children
  );
};

export default MovieContext;