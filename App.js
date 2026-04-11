import { createTheme, ThemeProvider } from '@rneui/themed'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppStack from './src/components/stacks/AppStack'

const theme = createTheme({
  lightColors: {
    primary: '#00bcd4'
  },
  darkColors: {
    primary: '#00bcd4'
  },
  components: {
    Button: {
      raised: true
    }
  }
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <SafeAreaProvider>
        <AppStack />
        <StatusBar style='auto' />
      </SafeAreaProvider>
    </ThemeProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  }
})
