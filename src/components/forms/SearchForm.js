import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Ionicons } from '@expo/vector-icons'

const SearchForm = props => {
  const { searchQuery, searchType, onQueryChange, onTypeChange, onSubmit } = props
  const [error, setError] = useState('')

  const searchTypes = [
    { label: 'Multi', value: 'multi' },
    { label: 'Movie', value: 'movie' },
    { label: 'TV', value: 'tv' }
  ]

  const handleSubmit = () => {
    if (!searchQuery.trim()) {
      setError('Please select a search type')
      return
    }

    setError('')
    onSubmit()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Search Movie/TV Show Name*</Text>
      <View style={styles.inputContainer}>
        <Ionicons name='search' size={20} color='#999' style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder='i.e. James Bond, CSI...'
          value={searchQuery}
          onChangeText={text => {
            onQueryChange(text)
            setError('')
          }}
          onSubmitEditing={handleSubmit}
        />
      </View>

      <Text style={styles.label}>Choose Search Type*</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={searchType}
          onValueChange={itemValue => onTypeChange(itemValue)}
          style={styles.picker}
        >
          {searchTypes.map(type => (
            <Picker.Item key={type.value} label={type.label} value={type.value} />
          ))}
        </Picker>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Ionicons name='search' size={20} color='#fff' />
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 16,
    paddingHorizontal: 12
  },
  icon: {
    marginRight: 8
  },
  input: {
    flex: 1,
    height: 45,
    fontSize: 16
  },
  pickerContainer: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 16
  },
  picker: {
    height: 45
  },
  button: {
    backgroundColor: '#00bcd4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8
  },
  errorText: {
    color: '#f44336',
    fontSize: 14,
    marginBottom: 12
  }
})

export default SearchForm
