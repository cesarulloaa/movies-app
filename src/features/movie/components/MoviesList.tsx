import GenericList from '../../../componentes/GenericList';
import type Movie from '../models/Movie.model';
import IndividualMovie from './IndividualMovie';
import styles from './MoviesList.module.css'

export default function MoviesList(props: MoviesListProp) {

    return (
        <GenericList<Movie> list={props.movies} voidList={<>No movies to show</>}>
            <div className={styles.div}>
                {props.movies?.map(movie => <IndividualMovie key={movie.id} movie={movie}/>)}
            </div>
        </GenericList>
    
  )



}

interface MoviesListProp {
    movies?: Movie[];
}