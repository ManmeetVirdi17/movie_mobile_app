import { FlatList, StyleSheet } from 'react-native'
import MediaCard from '../listItems/MediaCard'

const MediaList = props => {
  const { navigation, media, type } = props

  return (
    <FlatList
      data={media}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => <MediaCard item={item} navigation={navigation} type={type} />}
      contentContainerStyle={styles.listContent}
      style={styles.list}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: '#f5f5f5'
  },
  listContent: {
    padding: 16
  }
})

export default MediaList
