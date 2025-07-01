import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useRouter } from 'expo-router'; // Import useRouter
// For actual QR scanning, you'd use a library like 'expo-camera' or 'react-native-camera'
// and 'expo-barcode-scanner' or a similar barcode scanning utility.
// This is a placeholder for the UI.

const LoginQRScreen = () => { // Removed navigation prop
  const router = useRouter(); // Initialize router

  const handleScanQRCode = () => {
    // Placeholder for QR scan logic
    Alert.alert('QR Scanner', 'QR Scanner would open here.');
    // On successful scan and login:
    // router.push('/mainMenu');
  };

  return (
    <Layout>
      <Text style={styles.title}>Sign In with QR Code</Text>
      <View style={styles.qrPlaceholder}>
        <Text style={styles.qrPlaceholderText}>
          [QR Code Scanner Area]
        </Text>
        <Text style={styles.instructionText}>
          Position your QR code within the frame.
        </Text>
      </View>

      <Button title="Scan QR Code" onPress={handleScanQRCode} style={styles.scanButton} />

      <Button
        title="Sign In with Username"
        onPress={() => router.push('/login')} // Changed to router.push
        type="secondary"
      />

      <View style={styles.alternativeActionsContainer}>
        <Button title="Turn Off" onPress={() => Alert.alert('System', 'Turn Off pressed.')} type="alternative" style={styles.alternativeButton} />
        <Button title="Synchronize" onPress={() => Alert.alert('System', 'Synchronize pressed.')} type="alternative" style={styles.alternativeButton} />
        <Button title="Query Product" onPress={() => router.push('/queryProduct')} type="alternative" style={styles.alternativeButton} />
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  qrPlaceholder: {
    width: 250,
    height: 250,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#4CAF50', // Green theme border
  },
  qrPlaceholderText: {
    fontSize: 18,
    color: '#555',
  },
  instructionText: {
    fontSize: 14,
    color: '#777',
    marginTop: 10,
    textAlign: 'center',
  },
  scanButton: {
    marginTop: 10,
    marginBottom: 10,
  },
  alternativeActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    maxWidth: 600,
    flexWrap: 'wrap',
  },
  alternativeButton: {
    marginHorizontal: 5,
    flexGrow: 1,
    minWidth: 150,
  },
});

export default LoginQRScreen;
