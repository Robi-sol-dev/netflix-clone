import { useEffect, useState } from "react";
import instance from "./utility/MovieInstance";
import requests from "./utility/requestUrl";

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    instance
      .get(requests.fetchTrending, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
        },
      })
      .then((response) => {
        setMovies(response.data.results);
        console.log("TMDB MOVIES:", response.data.results);
      })
      .catch((error) => {
        console.error("Error fetching movies:", error);
      });
  }, []);

  return (
    <div>
      <h1>TMDB API Test</h1>
      <p>Movies fetched: {movies.length}</p>
    </div>
  );
}

export default App;
