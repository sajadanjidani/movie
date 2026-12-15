import { useState , useEffect } from "react";
import CardSlider from "../../../components/CardSlider/CardSlider";
import { CategorySliderProvider } from "../../../context/CategorySliderContext";

import { useAuth } from "../../../context/AuthContext";
import { getMovieById } from "../../../services/imdb/movieService";
import { getSeriesById } from "../../../services/imdb/seriesService";


export default function ProfileHome () {

    const { currentUser, favorites } = useAuth();
    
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

    seriesData.map(series => {
        movieData.push(series)
    })

    return(
        <CategorySliderProvider>  
            <div className="w-full h-20 py-5 flex gap-10 items-center">
                <div className="h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user name : {currentUser.username}</div>
                <div className="h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user email : {currentUser.email}</div>
            </div>
            <h2 className="text-2xl font-extrabold">Favorite</h2>
                {movies.length > 0 || serias.length > 0 ? (
                    <>
                        <CardSlider items={movieData}/>
                    </>
                ) : (
                    <p>you dont have favorite movies</p>
                ) }
            <h2 className="text-2xl font-extrabold mt-2">Tickets</h2>
            <div className="mt-3">
                <ul className="w-full h-auto bg-white dark:bg-gray-900 *:border-b *:border-gray-100 *:last:border-none rounded-xl p-3 *:p-3">
                    <li>
                        🎉 Welcome to our website!

                        Congratulations on successfully creating your account!

                        We're happy to have you here. You can now explore movies and TV series, save your favorites, and create your own watchlist.

                        We hope you enjoy your experience with us! ❤️
                    </li>
                    <li>
                        💻 About This Project

                        This website is a personal practice project developed to improve my skills in frontend development and React.

                        The project focuses on practicing real-world frontend concepts such as authentication, form validation, state management, routing, and responsive UI design.

                        Please note that this is an educational project, not a commercial streaming platform.
                    </li>
                    <li>
                        🤝 Interested in Collaboration?

                        If you have a project idea, a collaboration proposal, or simply want to get in touch, I'd be happy to hear from you!

                        You can find my contact information and social media links in the website footer.

                        Feel free to reach out through any of the available channels.

                        Looking forward to connecting with you! 🚀
                    </li>
                </ul>
            </div>
        </CategorySliderProvider>
    )
}