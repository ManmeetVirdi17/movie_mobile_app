import { useState, useEffect } from 'react'
import { getMovieDetails, getTVDetails } from '../../services/api'
import Loading from '../layout/Loading'
import MediaDetails from '../layout/MediaDetails'

const MediaDetailsContainer = props => {
  const [isLoading, setIsLoading] = useState(true)
  const [details, setDetails] = useState(null)

  const { id, type } = props.route.params

  useEffect(() => {
    fetchDetails()
  }, [id, type])

  const fetchDetails = async () => {
    setIsLoading(true)

    let detailsData

    if (type === 'movie') {
      detailsData = await getMovieDetails(id)
    } else {
      detailsData = await getTVDetails(id)
    }

    setDetails(detailsData)

    setIsLoading(false)
  }

  return <>{isLoading ? <Loading /> : <MediaDetails details={details} type={type} />}</>
}

export default MediaDetailsContainer
