import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import styles from "./SlideShow.module.css";
import MovieCard from "../MovieCard/MovieCard.jsx";

function SlideShow({ title, movies = [] }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className={styles.row}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.sliderWrapper}>
        <Swiper
          modules={[Navigation]}
          spaceBetween={12}
          slidesPerView={5.5}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.5,
            },
            480: {
              slidesPerView: 2.2,
            },
            768: {
              slidesPerView: 3.5,
            },
            1024: {
              slidesPerView: 4.5,
            },
            1280: {
              slidesPerView: 5.5,
            },
          }}
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Previous button */}
        <button
          ref={prevRef}
          type="button"
          className={`${styles.arrow} ${styles.prev}`}
          aria-label="Previous movies"
        >
          <ChevronLeft size={32} />
        </button>

        {/* Next button */}
        <button
          ref={nextRef}
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label="Next movies"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </section>
  );
}

export default SlideShow;
