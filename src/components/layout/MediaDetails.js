import { View, Text, Image, ScrollView, StyleSheet } from 'react-native'
import { getImageUrl } from '../../services/api'

const MediaDetails = props => {
  const { details, type } = props

  if (!details) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load details</Text>
      </View>
    )
  }

  const title = details.title || details.name
  const releaseDate = details.release_date || details.first_air_date
  const posterPath = getImageUrl(details.poster_path)

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        {posterPath && <Image source={{ uri: posterPath }} style={styles.poster} />}

        <View style={styles.detailsContainer}>
          {details.overview && (
            <View style={styles.section}>
              <Text style={styles.overview}>{details.overview}</Text>
            </View>
          )}

          {details.popularity && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Popularity:</Text>
              <Text style={styles.infoValue}>{details.popularity.toFixed(3)}</Text>
            </View>
          )}

          {releaseDate && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Release Date:</Text>
              <Text style={styles.infoValue}>{releaseDate}</Text>
            </View>
          )}

          {details.vote_average && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Rating:</Text>
              <Text style={styles.infoValue}>{details.vote_average.toFixed(1)}/10</Text>
            </View>
          )}

          {details.runtime && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Runtime:</Text>
              <Text style={styles.infoValue}>{details.runtime} minutes</Text>
            </View>
          )}

          {details.number_of_seasons && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Seasons:</Text>
              <Text style={styles.infoValue}>{details.number_of_seasons}</Text>
            </View>
          )}

          {details.number_of_episodes && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Episodes:</Text>
              <Text style={styles.infoValue}>{details.number_of_episodes}</Text>
            </View>
          )}

          {details.genres && details.genres.length > 0 && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Genres:</Text>
              <Text style={styles.infoValue}>{details.genres.map(g => g.name).join(', ')}</Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  content: {
    padding: 16,
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#333'
  },
  poster: {
    width: 250,
    height: 375,
    borderRadius: 8,
    marginBottom: 24
  },
  detailsContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16
  },
  section: {
    marginBottom: 16
  },
  overview: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666',
    textAlign: 'center'
  },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    width: 120
  },
  infoValue: {
    fontSize: 14,
    color: '#666',
    flex: 1
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5'
  },
  errorText: {
    fontSize: 16,
    color: '#f44336'
  }
})

export default MediaDetails
