import CardSlider from "../../../components/CardSlider/CardSlider";
import { CategorySliderProvider } from "../../../context/CategorySliderContext";

import { useAuth } from "../../../context/AuthContext";

import { getMovieById } from "../../../services/imdb/movieService";
import { getSeriesById } from "../../../services/imdb/seriesService";

export default function ProfileFavorites () {
    
    const { favorites } = useAuth();
    
    let movies = []
    let serias = []

    favorites.map(favorite => {
        if(favorite.type == 'movie'){
            movies.push(favorite.id)
        }else{
            serias.push(favorite.id)
        }
    })

    const movieData = movies.map(movie => getMovieById(movie)).filter(Boolean);
    const seriesData = serias.map(seria => getSeriesById(seria)).filter(Boolean);

    return(
        <CategorySliderProvider>
            <div className="w-full h-full">
                    {movies.length > 0 || serias.length > 0 ? (
                        <>
                            <CardSlider items={movieData}/>
                            <CardSlider items={seriesData}/>
                        </>
                    ) : (
                        <p>you dont have favorite movies</p>
                    ) }
            </div>
        </CategorySliderProvider>
    )
}