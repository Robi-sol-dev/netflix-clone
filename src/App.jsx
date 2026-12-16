import { movies } from "./assets/Data/Data.js";

function App() {
  console.log("MOVIES:", movies);

  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.id}>
          <img src={movie.poster_path} alt={movie.title} />
          <h3>{movie.title}</h3>
          <p>
            {movie.category} • {movie.matureRating}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default App;
