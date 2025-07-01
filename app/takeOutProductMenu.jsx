import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useRouter } from 'expo-router'; // Import useRouter

const TakeOutProductMenuScreen = () => { // Removed navigation prop
  const router = useRouter(); // Initialize router

  return (
    <Layout>
      <Text style={styles.title}>Take Out Product</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Work On Order"
          onPress={() => Alert.alert('Action', 'Work On Order selected. (Not Implemented)')}
          style={styles.menuButton}
          textStyle={styles.menuButtonText}
        />
        <Button
          title="Work Without Order"
          onPress={() => Alert.alert('Action', 'Work Without Order selected. (Not Implemented)')}
          style={styles.menuButton}
          textStyle={styles.menuButtonText}
        />
      </View>

      <Button
        title="Back to Main Menu"
        onPress={() => router.back()} // Changed to router.back() or router.push('/mainMenu')
        type="secondary"
        style={styles.backButton}
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 400, // Max width for the main action buttons
    alignItems: 'center',
  },
  menuButton: {
    backgroundColor: '#4CAF50', // Green theme
    paddingVertical: 20, // Make buttons taller
    paddingHorizontal: 20,
    marginVertical: 12, // Space between buttons
    width: '100%',
  },
  menuButtonText: {
    fontSize: 20, // Slightly smaller than main menu, but still large
    color: '#FFFFFF',
    fontWeight: '600',
  },
  backButton: {
    marginTop: 30,
    borderColor: '#4CAF50',
  },
});

export default TakeOutProductMenuScreen;
