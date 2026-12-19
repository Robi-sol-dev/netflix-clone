// import React, { useEffect, useState } from "react";
// import { Play, Info } from "lucide-react";
// import instance from "../../utility/MovieInstance.js";
// import requests from "../../utility/requestUrl.js";
// import styles from "./Banner.module.css";

// function Banner() {
//   const [movie, setMovie] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const request = await instance.get(requests.fetchNetflixOriginals);

//         const movies = request.data.results;

//         const randomMovie = movies[Math.floor(Math.random() * movies.length)];

//         setMovie(randomMovie);
//       } catch (error) {
//         console.error("Error fetching Netflix Originals:", error);
//       }
//     }

//     fetchData();
//   }, []);

//   if (!movie) return null;

//   return (
//     <div
//       className={styles.banner}
//       style={{
//         backgroundImage: `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`,
//       }}
//     >
//       <div className={styles.banner_contents}>
//         <h3>NETFLIX</h3>

//         <h1>{movie.name || movie.title}</h1>

//         <p>
//           {movie.overview?.length > 150
//             ? movie.overview.slice(0, 150) + "..."
//             : movie.overview}
//         </p>

//         <div className={styles.banner_buttons}>
//           <button>
//             <Play size={22} />
//             Play
//           </button>

//           <button>
//             <Info size={22} />
//             My List
//           </button>
//         </div>
//       </div>

//       <div className={styles.banner_fadeBottom}></div>
//     </div>
//   );
// }

// export default Banner;



import { useEffect, useState } from "react";
import { Play, Info } from "lucide-react";
import instance from "../../utility/MovieInstance.js";
import requests from "../../utility/requestUrl.js";
import styles from "./Banner.module.css";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await instance.get(requests.fetchNetflixOriginals);

        const movies = request.data.results;

        if (movies && movies.length > 0) {
          const randomMovie = movies[Math.floor(Math.random() * movies.length)];

          setMovie(randomMovie);
        }
      } catch (error) {
        console.error("Error fetching Netflix Originals:", error);
      }
    }

    fetchData();
  }, []);

  if (!movie) return null;

  return (
    <div
      className={styles.banner}
      style={{
        backgroundImage: `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`,
      }}
    >
      <div className={styles.banner_contents}>
        <h3>NETFLIX</h3>

        <h1>{movie.name || movie.title}</h1>

        <p>
          {movie.overview?.length > 150
            ? movie.overview.slice(0, 150) + "..."
            : movie.overview}
        </p>

        <div className={styles.banner_buttons}>
          <button type="button">
            <Play size={22} />
            Play
          </button>

          <button type="button">
            <Info size={22} />
            My List
          </button>
        </div>
      </div>

      <div className={styles.banner_fadeBottom}></div>
    </div>
  );
}

export default Banner;
