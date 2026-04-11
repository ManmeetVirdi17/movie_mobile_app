import { useState } from 'react'
import { searchMedia } from '../../services/api'
import Loading from '../layout/Loading'
import MediaList from '../lists/MediaList'
import SearchForm from '../forms/SearchForm'
import EmptyState from '../layout/EmptyState'

const SearchContainer = props => {
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState('multi')
  const [results, setResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)

  const { navigation } = props

  const fetchSearchResults = async () => {
    if (!searchQuery.trim()) {
      return
    }

    setIsLoading(true)

    const searchResults = await searchMedia(searchQuery, searchType)

    setResults(searchResults)
    setHasSearched(true)

    setIsLoading(false)
  }

  const handleQueryChange = query => setSearchQuery(query)

  const handleTypeChange = type => setSearchType(type)

  return (
    <>
      <SearchForm
        searchQuery={searchQuery}
        searchType={searchType}
        onQueryChange={handleQueryChange}
        onTypeChange={handleTypeChange}
        onSubmit={fetchSearchResults}
      />
      {isLoading ? (
        <Loading />
      ) : hasSearched ? (
        <MediaList navigation={navigation} media={results} type={searchType} />
      ) : (
        <EmptyState message='Please initiate a search' />
      )}
    </>
  )
}

export default SearchContainer
