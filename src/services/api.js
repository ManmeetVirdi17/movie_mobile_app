import axios from 'axios'
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from '../config/apiConfig'

export const getMovies = async category => {
  const url = `${BASE_URL}/movie/${category}`

  try {
    const params = {
      api_key: API_KEY,
      language: 'en-US',
      page: 1
    }

    const response = await axios.get(url, { params })

    return response.data.results
  } catch (error) {
    throw error
  }
}

export const getTVShows = async category => {
  const url = `${BASE_URL}/tv/${category}`

  try {
    const params = {
      api_key: API_KEY,
      language: 'en-US',
      page: 1
    }

    const response = await axios.get(url, { params })

    return response.data.results
  } catch (error) {
    throw error
  }
}

export const searchMedia = async (query, type) => {
  const url = `${BASE_URL}/search/${type}`

  try {
    const params = {
      api_key: API_KEY,
      language: 'en-US',
      query: query,
      page: 1
    }

    const response = await axios.get(url, { params })

    return response.data.results
  } catch (error) {
    throw error
  }
}

export const getMovieDetails = async movieId => {
  const url = `${BASE_URL}/movie/${movieId}`

  try {
    const params = {
      api_key: API_KEY,
      language: 'en-US'
    }

    const response = await axios.get(url, { params })

    return response.data
  } catch (error) {
    throw error
  }
}

export const getTVDetails = async tvId => {
  const url = `${BASE_URL}/tv/${tvId}`

  try {
    const params = {
      api_key: API_KEY,
      language: 'en-US'
    }

    const response = await axios.get(url, { params })

    return response.data
  } catch (error) {
    throw error
  }
}

export const getImageUrl = path => {
  return path ? `${IMAGE_BASE_URL}${path}` : null
}
