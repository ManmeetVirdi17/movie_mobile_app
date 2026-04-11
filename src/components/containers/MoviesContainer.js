import { useState, useEffect } from 'react'
import { getMovies } from '../../services/api'
import Loading from '../layout/Loading'
import MediaList from '../lists/MediaList'
import CategoryPicker from '../forms/CategoryPicker'

const MoviesContainer = props => {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('now_playing')
  const [movies, setMovies] = useState([])

  const { navigation } = props

  const categories = [
    { label: 'Now Playing', value: 'now_playing' },
    { label: 'Popular', value: 'popular' },
    { label: 'Top Rated', value: 'top_rated' },
    { label: 'Upcoming', value: 'upcoming' }
  ]

  useEffect(() => {
    fetchMovies()
  }, [selectedCategory])

  const fetchMovies = async () => {
    setIsLoading(true)

    const moviesData = await getMovies(selectedCategory)

    setMovies(moviesData)

    setIsLoading(false)
  }

  const handleCategoryChange = category => setSelectedCategory(category)

  return (
    <>
      <CategoryPicker
        selectedCategory={selectedCategory}
        categories={categories}
        onCategoryChange={handleCategoryChange}
      />
      {isLoading ? <Loading /> : <MediaList navigation={navigation} media={movies} type='movie' />}
    </>
  )
}

export default MoviesContainer
