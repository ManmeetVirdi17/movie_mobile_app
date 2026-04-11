import { useState, useEffect } from 'react'
import { getTVShows } from '../../services/api'
import Loading from '../layout/Loading'
import MediaList from '../lists/MediaList'
import CategoryPicker from '../forms/CategoryPicker'

const TVContainer = props => {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('airing_today')
  const [shows, setShows] = useState([])

  const { navigation } = props

  const categories = [
    { label: 'Airing Today', value: 'airing_today' },
    { label: 'On The Air', value: 'on_the_air' },
    { label: 'Popular', value: 'popular' },
    { label: 'Top Rated', value: 'top_rated' }
  ]

  useEffect(() => {
    fetchTVShows()
  }, [selectedCategory])

  const fetchTVShows = async () => {
    setIsLoading(true)

    const showsData = await getTVShows(selectedCategory)

    setShows(showsData)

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
      {isLoading ? <Loading /> : <MediaList navigation={navigation} media={shows} type='tv' />}
    </>
  )
}

export default TVContainer
