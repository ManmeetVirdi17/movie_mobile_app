import { View, Text, StyleSheet } from 'react-native'

const EmptyState = props => {
  const { message } = props

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20
  },
  text: {
    fontSize: 18,
    color: '#666'
  }
})

export default EmptyState
