// import React, { useEffect, useState } from "react";
// import instance from "../../utility/MovieInstance.js";
// import requests from "../../utility/requestUrl.js";
// import styles from "./Display.module.css";
// import SlideShow from "../SlideShow/SlideShow.jsx";


// function DisplayRow() {
//   const [movies, setMovies] = useState({
//     action: [],
//     comedy: [],
//     horror: [],
//     romance: [],
//     documentaries: [],
//   });

//   useEffect(() => {
//     async function fetchMovies() {
//       try {
//         const [
//           actionResponse,
//           comedyResponse,
//           horrorResponse,
//           romanceResponse,
//           documentaryResponse,
//         ] = await Promise.all([
//           instance.get(requests.fetchActionMovies),
//           instance.get(requests.fetchComedyMovies),
//           instance.get(requests.fetchHorrorMovies),
//           instance.get(requests.fetchRomanceMovies),
//           instance.get(requests.fetchDocumentaries),
//         ]);

//         setMovies({
//           action: actionResponse.data.results,
//           comedy: comedyResponse.data.results,
//           horror: horrorResponse.data.results,
//           romance: romanceResponse.data.results,
//           documentaries: documentaryResponse.data.results,
//         });
//       } catch (error) {
//         console.error("Error fetching movies:", error);
//       }
//     }

//     fetchMovies();
//   }, []);

//  return (
//    <div className={styles.displayRow}>
//      <SlideShow title="Action Movies" movies={movies.action} />

//      <SlideShow title="Comedy Movies" movies={movies.comedy} />

//      <SlideShow title="Horror Movies" movies={movies.horror} />

//      <SlideShow title="Romance Movies" movies={movies.romance} />

//      <SlideShow title="Documentaries" movies={movies.documentaries} />
//    </div>
//  );
// }

// export default DisplayRow;





import { useEffect, useState } from "react";
import instance from "../../utility/MovieInstance.js";
import requests from "../../utility/requestUrl.js";
import styles from "./Display.module.css";
import SlideShow from "../SlideShow/SlideShow.jsx";

function DisplayRow() {
  const [movies, setMovies] = useState({
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(() => {
    async function fetchMovies() {
      try {
        const [
          actionResponse,
          comedyResponse,
          horrorResponse,
          romanceResponse,
          documentaryResponse,
        ] = await Promise.all([
          instance.get(requests.fetchActionMovies),
          instance.get(requests.fetchComedyMovies),
          instance.get(requests.fetchHorrorMovies),
          instance.get(requests.fetchRomanceMovies),
          instance.get(requests.fetchDocumentaries),
        ]);

        setMovies({
          action: actionResponse.data.results || [],
          comedy: comedyResponse.data.results || [],
          horror: horrorResponse.data.results || [],
          romance: romanceResponse.data.results || [],
          documentaries: documentaryResponse.data.results || [],
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    }

    fetchMovies();
  }, []);

  return (
    <div className={styles.displayRow}>
      <SlideShow title="Action Movies" movies={movies.action} />

      <SlideShow title="Comedy Movies" movies={movies.comedy} />

      <SlideShow title="Horror Movies" movies={movies.horror} />

      <SlideShow title="Romance Movies" movies={movies.romance} />

      <SlideShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default DisplayRow;
