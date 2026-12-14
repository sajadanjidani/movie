import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { CategorySliderProvider } from "../../context/CategorySliderContext";

import { getMovieById } from "../../services/imdb/movieService";
import { getSeriesById } from "../../services/imdb/seriesService";
import { getMoviesByGenre } from "../../services/imdb/movieService";
import { getSeriesByGenre } from "../../services/imdb/seriesService";

import CardSlider from "../../components/CardSlider/CardSlider"

// icons
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";

export default function MovieDetails() {

    const { pathname } = useLocation();

    const mediaId = pathname.slice(7);

    const [media, setMedia] = useState(null);
    const [mediaType, setMediaType] = useState(null);

    const runtimeMinutes = media?.runtimeMinutes || 0
    
    const hours = Math.floor(runtimeMinutes / 60);
    const remainingMinutes = runtimeMinutes % 60;

    useEffect(() => {

        const movie = getMovieById(mediaId);

        if (movie) {
            setMedia(movie);
            setMediaType("Movie");
            return;
        }

        const series = getSeriesById(mediaId);

        if (series) {
            setMedia(series);
            setMediaType("Series");
            return;
        }

        setMedia(null);
        setMediaType("NotFound");

    }, [mediaId]);

    console.log(media)

    // rating
    const rating = media?.rating || 0
    
    const starCount = rating / 2;
    
    const fullStars = Math.floor(starCount);
    const hasHalfStar = starCount % 1 >= 0.5;

    return (
        <CategorySliderProvider>
            {media ? (
                <div>
                    <div className="flex w-full h-dvh">
                        <img src={media.bgImage} className="absolute left-0 -z-50 w-full h-full"/>
                        <div className="grid grid-rows-2 w-full h-full">
                            <div className="h-full px-14 row-start-2 row-end-3">
                                <h1 className="text-black dark:text-white text-4xl font-extrabold leading-13">{media.originalTitle}</h1>
                                <p className="text-black dark:text-white text-2xl font-extrabold">{hours}h {remainingMinutes}m - {media.startYear}</p>
                                {/* show rating */}
                                <div className="flex items-center mt-2 gap-1">
                                    <div className="flex gap-1.5 text-[#E5DB22] *:size-5">
                                      {
                                        [...Array(fullStars)].map((_, index) => (
                                          <FaStar key={index} />
                                        ))
                                      }
                                        
                                      {
                                        hasHalfStar && <FaStarHalfAlt />
                                      }
                            
                                      {
                                        [...Array(5 - fullStars - (hasHalfStar ? 1 : 0))]
                                          .map((_, index) => (
                                            <FaStar
                                              key={index}
                                              className="text-gray-400"
                                          />                                            ))
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-rows-2 w-full h-full">
                            <div className="flex justify-center items-center h-full row-start-2 row-end-3">
                                <button className="w-60 h-10 text-xl text-white bg-blue-400 hover:cursor-pointer hover:bg-blue-600 border border-white rounded-lg">Add favorite</button>
                            </div>
                        </div>
                    </div>
                    <div className="px-14 py-10">
                        <h2 className="text-black dark:text-white text-2xl font-extrabold">about {media.originalTitle}</h2>
                        <p className="py-2">{media.plot}</p>
                        <h2 className="text-black dark:text-white text-2xl font-extrabold">Genres</h2>
                        <ul className="px-4">
                            {media.genres.map((genre , index) => (
                                <li className="py-1" key={index}>{genre}</li>
                            ))}
                        </ul>                        
                        <h2 className="text-black dark:text-white text-2xl font-extrabold">Charactors</h2>
                        <ul className="px-4">
                            {media.actors.map(actor => (
                                <li className="py-1" key={actor.id}>{actor.name}</li>
                            ))}
                        </ul>
                        <h2 className="text-black dark:text-white text-2xl font-extrabold">Suggestion like "{media.originalTitle}"</h2>
                        {mediaType == 'Movie' ? (
                            <CardSlider category={media.genres[0]} items={getMoviesByGenre(media.genres[0])}/>
                        ) : (
                            <CardSlider category={media.genres[0]} items={getSeriesByGenre(media.genres[0])}/>
                        ) }
                    </div>

                    
                </div>
            ) : (
                <p>Media Not Found!</p>
            )}
        </CategorySliderProvider>
    );

}