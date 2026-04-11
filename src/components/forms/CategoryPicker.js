import { View, StyleSheet } from 'react-native'
import { Picker } from '@react-native-picker/picker'

const CategoryPicker = props => {
  const { selectedCategory, categories, onCategoryChange } = props

  return (
    <View style={styles.pickerContainer}>
      <Picker
        selectedValue={selectedCategory}
        onValueChange={itemValue => onCategoryChange(itemValue)}
        style={styles.picker}
      >
        {categories.map(category => (
          <Picker.Item key={category.value} label={category.label} value={category.value} />
        ))}
      </Picker>
    </View>
  )
}

const styles = StyleSheet.create({
  pickerContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingHorizontal: 16
  },
  picker: {
    height: 50
  }
})

export default CategoryPicker
