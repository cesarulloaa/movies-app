import type Movie from "../models/Movie.model"
import styles from './Movie.module.css'

export default function IndividualMovie(props: IndividualMovieProps) {
    const buildLink = () => `/movie/${props.movie.id}`
  return (
    <div className={styles.div}>
        <a href={buildLink()}>
            <img src={props.movie.poster} alt="Poster" />
        </a>
        <p>
            <a href={buildLink()}>{props.movie.title}</a>
        </p>
    </div>
  )
}

interface IndividualMovieProps {
    movie: Movie;
}