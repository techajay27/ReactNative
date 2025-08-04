import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const _layout = () => {
  return (
<Tabs>
  
  <Tabs.Screen
    name="index"
    options={{
      title: 'Home',
      headerShown: false,
      tabBarIcon: ({ focused }) =>(
        <ImageBackground
          source={require('../../assets/images/icon.png')}
          style={{ width: 24, height: 24 }}
          imageStyle={{ tintColor: focused ? '#000' : '#888' }}
        >
          <Text style={{ color: focused ? '#000' : '#888' }}>Home</Text>
        </ImageBackground>
      )
    }}
    />

     <Tabs.Screen
    name="search"
    options={{
      title: 'Search',
      headerShown: false
    }}
    />

     <Tabs.Screen
    name="saved"
    options={{
      title: 'Saved',
      headerShown: false
    }}
    />
     <Tabs.Screen
    name="profile"
    options={{
      title: 'Profile',
      headerShown: false
    }}
    />
</Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})