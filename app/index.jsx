import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import '../global.css';
import { Link } from 'expo-router'; // Import Link for navigation

const Home = () => {
  return (
    <View>
      <Text className="text-3xl font-bold underline text-center mt-10">
        Hello world!    
        </Text> 
        // create button to go to /login
        <Link href="/login" className="mt-5 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full text-center">
        Go to Login
        </Link>

    </View>
  )
}

export default Home

const styles = StyleSheet.create({})