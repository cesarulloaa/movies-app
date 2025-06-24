import { useState, useEffect } from "react";
import MoviesList from "../../movie/components/MoviesList";
import type Movie from "../../movie/models/Movie.model";
export default function LandingPage() {
    const [movies, setMovies] = useState<AppState>({})

    useEffect(() => {
        setTimeout(() => {
            const inTheather: Movie[] = [{
                id: 1,
                title: 'Sonic 3',
                poster: 'https://preview.redd.it/new-poster-for-sonic-3-v0-1nnlqo8h2o1e1.jpeg?auto=webp&s=97688abfcd2f6facfb6c060f289c00d18b85f8c9'
            }, {
                id: 2,
                title: 'Ballerina',
                poster: 'https://www.mubis.es/media/users/3724/344370/ballerina-poster-original.jpeg'
            }];

            const upcomingReleases: Movie[] = [{
                id: 2,
                title: 'Fantastic 4',
                poster: 'https://posterspy.com/wp-content/uploads/2025/02/DEFAULTFantasticFour_Poster84eb6f12-f082-4d79-8517-1b2343069892.jpg'
            }];


            setMovies({ inTheather, upcomingReleases })
        }, 1000)
    }, [])
    return (
        <>
             <h3>In Theathers</h3>
        <MoviesList movies={movies.inTheather}/>
    
        <h3>Upcoming releases</h3>
        <MoviesList movies={movies.upcomingReleases} />
        </>
    
    )
}


interface AppState {
    inTheather?: Movie[],
    upcomingReleases?: Movie[]

}