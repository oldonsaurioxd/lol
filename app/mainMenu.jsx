import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useRouter } from 'expo-router'; // Import useRouter

const MainMenuScreen = () => { // Removed navigation prop
  const router = useRouter(); // Initialize router

  return (
    <Layout>
      <Text style={styles.title}>Main Menu</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Take Out Product"
          onPress={() => router.push('/takeOutProductMenu')} // Changed to router.push
          style={styles.menuButton}
          textStyle={styles.menuButtonText}
        />
        <Button
          title="Take In Product"
          onPress={() => Alert.alert('Action', 'Take In Product selected. (Not Implemented)')}
          style={styles.menuButton}
          textStyle={styles.menuButtonText}
        />
        <Button
          title="Exchange Product"
          onPress={() => Alert.alert('Action', 'Exchange Product selected. (Not Implemented)')}
          style={styles.menuButton}
          textStyle={styles.menuButtonText}
        />
      </View>

      <Button
        title="Back to Login"
        onPress={() => router.replace('/login')} // Changed to router.replace to clear history
        type="secondary"
        style={styles.backButton}
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 450, // Max width for the main action buttons
    alignItems: 'center', // Center buttons if container is wider
  },
  menuButton: {
    backgroundColor: '#4CAF50', // Green theme
    paddingVertical: 25, // Make buttons taller
    paddingHorizontal: 20,
    marginVertical: 15, // More space between buttons
    width: '100%', // Make buttons take full width of their container
  },
  menuButtonText: {
    fontSize: 22, // Larger text for main actions
    color: '#FFFFFF',
    fontWeight: '600',
  },
  backButton: {
    marginTop: 30,
    borderColor: '#4CAF50', // Green border for secondary button
  },
});

export default MainMenuScreen;
