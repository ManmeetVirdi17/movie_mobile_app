import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import { getImageUrl } from '../../services/api'

const MediaCard = props => {
  const { item, navigation, type } = props

  const title = item.title || item.name
  const releaseDate = item.release_date || item.first_air_date
  const posterPath = getImageUrl(item.poster_path)

  const handlePress = () => {
    const mediaType = item.media_type || type
    const finalType = mediaType === 'multi' ? (item.title ? 'movie' : 'tv') : mediaType

    navigation.navigate('Show', {
      id: item.id,
      type: finalType,
      title: title
    })
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {posterPath ? (
          <Image source={{ uri: posterPath }} style={styles.poster} />
        ) : (
          <View style={[styles.poster, styles.placeholderPoster]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          {item.popularity && (
            <Text style={styles.detail}>Popularity: {item.popularity.toFixed(3)}</Text>
          )}
          {releaseDate && <Text style={styles.detail}>Release Date: {releaseDate}</Text>}
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Text style={styles.buttonText}>More Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  cardContent: {
    flexDirection: 'row',
    padding: 12
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 4,
    marginRight: 12
  },
  placeholderPoster: {
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center'
  },
  placeholderText: {
    color: '#999',
    fontSize: 12
  },
  info: {
    flex: 1,
    justifyContent: 'space-between'
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  detail: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4
  },
  button: {
    backgroundColor: '#00bcd4',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 8
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  }
})

export default MediaCard
