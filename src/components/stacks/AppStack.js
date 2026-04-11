import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MoviesIndexScreen from '../screens/MoviesIndexScreen'
import SearchIndexScreen from '../screens/SearchIndexScreen'
import TVIndexScreen from '../screens/TVIndexScreen'
import ShowScreen from '../screens/ShowScreen'
import LoginScreen from '../screens/LoginScreen'
import RegisterScreen from '../screens/RegisterScreen'

const Tab = createMaterialTopTabNavigator()
const Stack = createNativeStackNavigator()

const Header = ({ onLogout }) => (
  <View style={styles.header}>
    <View style={styles.headerSpacer} />
    <Text style={styles.headerText}>Movies App</Text>
    <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
      <Text style={styles.logoutText}>Sign Out</Text>
    </TouchableOpacity>
  </View>
)

const MoviesStack = () => (
  <Stack.Navigator>
    <Stack.Screen name='MoviesIndex' component={MoviesIndexScreen} options={{ headerShown: false }} />
    <Stack.Screen name='Show' component={ShowScreen} options={({ route }) => ({ title: route.params.title, headerBackTitle: 'Back to List' })} />
  </Stack.Navigator>
)

const SearchStack = () => (
  <Stack.Navigator>
    <Stack.Screen name='SearchIndex' component={SearchIndexScreen} options={{ headerShown: false }} />
    <Stack.Screen name='Show' component={ShowScreen} options={({ route }) => ({ title: route.params.title, headerBackTitle: 'Back to Search' })} />
  </Stack.Navigator>
)

const TVStack = () => (
  <Stack.Navigator>
    <Stack.Screen name='TVIndex' component={TVIndexScreen} options={{ headerShown: false }} />
    <Stack.Screen name='Show' component={ShowScreen} options={({ route }) => ({ title: route.params.title, headerBackTitle: 'Back to List' })} />
  </Stack.Navigator>
)

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: '#00bcd4',
      tabBarInactiveTintColor: 'gray',
      tabBarLabelStyle: { fontSize: 14, fontWeight: '600', textTransform: 'none' },
      tabBarStyle: { backgroundColor: '#fff' },
      tabBarIndicatorStyle: { backgroundColor: '#00bcd4', height: 3 }
    }}
  >
    <Tab.Screen name='Movies' component={MoviesStack} />
    <Tab.Screen name='Search Results' component={SearchStack} />
    <Tab.Screen name='TV Shows' component={TVStack} />
  </Tab.Navigator>
)

const AuthStack = ({ onLoginSuccess }) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name='Login'>
      {props => <LoginScreen {...props} onLoginSuccess={onLoginSuccess} />}
    </Stack.Screen>
    <Stack.Screen name='Register' component={RegisterScreen} />
  </Stack.Navigator>
)

const AppStack = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(null)

  useEffect(() => {
    setIsLoggedIn(false)
  }, [])

  if (isLoggedIn === null) return null

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <View style={styles.container}>
          <Header onLogout={handleLogout} />
          <TabNavigator />
        </View>
      ) : (
        <AuthStack onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#2c3e50',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerSpacer: { width: 70 },
  headerText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  logoutBtn: {
    backgroundColor: '#00bcd4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    width: 70,
    alignItems: 'center'
  },
  logoutText: { color: '#fff', fontSize: 13, fontWeight: '600' }
})

export default AppStack