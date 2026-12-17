import { useEffect, useState } from 'react'
import { getMovies } from '../../services/imdb/movieService'
import { getSeries } from '../../services/imdb/seriesService'

import {
  CategorySliderProvider,
  useCategorySlider
} from '../../context/CategorySliderContext'

import CategorySlider from '../../components/CategorySlider/CategorySlider'

import Pagination from './components/Pagination/Pagination'
import MovieGrid from './components/MovieGrid/MovieGrid'


import { useLocation } from 'react-router-dom'


export default function Movies() {

  return (
    <CategorySliderProvider>
      <MoviesContent />
    </CategorySliderProvider>
  )
}


function MoviesContent() {
  
  let listMovies;
  const pathLoaction = useLocation().pathname

  if(pathLoaction === '/Series'){
    listMovies = getSeries();
  } else {
    listMovies = getMovies();
  }

  
  const {
    selectedCategories
  } = useCategorySlider();


  const selectedCategory = selectedCategories[0];


  const filteredMovies = selectedCategory
    ? listMovies.filter(movie =>
        movie.genres?.some(
          genre =>
            genre.toLowerCase() === selectedCategory.toLowerCase()
        )
      )
    : listMovies;


  const [counter, setCounter] = useState(1);


  useEffect(() => {
    setCounter(1);
  }, [selectedCategory]);


  const startIndex = (counter - 1) * 12;
  const endIndex = startIndex + 12;

  const showItems = filteredMovies.slice(
    startIndex,
    endIndex
  );


  const prevListItem = () => {

    if (counter > 1) {
      setCounter(prevCounter => prevCounter - 1);
    }

  };


  const nextListItem = () => {

    if (endIndex < filteredMovies.length) {
      setCounter(prevCounter => prevCounter + 1);
    }

  };


  return (
    <div>

      <div className="h-28"></div>

      <div className="w-full min-h-auto mx-auto">

        <div className="w-8/10 mx-auto">
          <CategorySlider />
        </div>

        <MovieGrid items={showItems} />

        <Pagination
          pageNumber={counter}
          prevHandler={prevListItem}
          nextHandler={nextListItem}
        />

      </div>

    </div>
  )
}