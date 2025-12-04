const API_KEY = "735802be15f2e7210d5bdb1f38b3500e";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  //means asynchoronus
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`); //await means wait for the fetch to complete
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
