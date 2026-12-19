import { useState } from "react";
import {
  Play,
  Plus,
  Check,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
} from "lucide-react";

import styles from "./MovieCard.module.css";

const genreNames = {
  28: "Action",
  35: "Comedy",
  27: "Horror",
  10749: "Romance",
  99: "Documentary",
  12: "Adventure",
  16: "Animation",
  18: "Drama",
  53: "Thriller",
  878: "Science Fiction",
  14: "Fantasy",
  80: "Crime",
  10751: "Family",
  36: "History",
  10402: "Music",
  9648: "Mystery",
  10752: "War",
  37: "Western",
};

function MovieCard({ movie, onPlay, onMoreInfo }) {
  const [isAdded, setIsAdded] = useState(false);
  const [reaction, setReaction] = useState(null);

  const imagePath = movie.backdrop_path || movie.poster_path;

  const movieTitle = movie.title || movie.name;

  const releaseDate = movie.release_date || movie.first_air_date;

  const releaseYear = releaseDate ? new Date(releaseDate).getFullYear() : null;

  const genres = movie.genre_ids
    ?.map((id) => genreNames[id])
    .filter(Boolean)
    .slice(0, 3);

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

  return (
    <article className={styles.movieCard}>
      {/* Movie thumbnail */}
      <div className={styles.imageWrapper}>
        {imagePath ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${imagePath}`}
            alt={movieTitle || "Movie"}
            loading="lazy"
          />
        ) : (
          <div className={styles.imageFallback}>No image available</div>
        )}
      </div>

      {/* Expanded hover content */}
      <div className={styles.movieDetails}>
        {/* Action buttons */}
        <div className={styles.actions}>
          <div className={styles.leftActions}>
            <button
              type="button"
              className={styles.playButton}
              aria-label={`Play ${movieTitle}`}
              onClick={() => onPlay?.(movie)}
            >
              <Play size={17} fill="currentColor" />
            </button>

            <button
              type="button"
              className={styles.iconButton}
              aria-label={isAdded ? "Remove from My List" : "Add to My List"}
              onClick={() => setIsAdded((previous) => !previous)}
            >
              {isAdded ? <Check size={19} /> : <Plus size={19} />}
            </button>

            <button
              type="button"
              className={`${styles.iconButton} ${
                reaction === "like" ? styles.activeReaction : ""
              }`}
              aria-label="Like movie"
              onClick={() =>
                setReaction((previous) => (previous === "like" ? null : "like"))
              }
            >
              <ThumbsUp size={17} />
            </button>
          </div>

          <button
            type="button"
            className={styles.iconButton}
            aria-label={`More information about ${movieTitle}`}
            onClick={() => onMoreInfo?.(movie)}
          >
            <ChevronDown size={20} />
          </button>
        </div>

        {/* Movie information */}
        <div className={styles.movieInfo}>
          <h3 className={styles.movieTitle}>{movieTitle}</h3>

          <div className={styles.metadata}>
            {rating && <span className={styles.rating}>★ {rating}</span>}

            {releaseYear && <span>{releaseYear}</span>}

            <span className={styles.quality}>HD</span>

            {movie.media_type && (
              <span>{movie.media_type === "tv" ? "TV Show" : "Movie"}</span>
            )}
          </div>

          {genres?.length > 0 && (
            <div className={styles.genres}>
              {genres.map((genre, index) => (
                <span key={genre}>
                  {genre}
                  {index < genres.length - 1 && (
                    <span className={styles.dot}> • </span>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
