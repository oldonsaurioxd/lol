import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TextInput } from 'react-native';
import Layout from '../components/Layout';
import Button from '../components/Button';
import NumericPad from '../components/NumericPad';
import { useRouter } from 'expo-router'; // Import useRouter

const QueryProductScreen = () => { // Removed navigation prop
  const router = useRouter(); // Initialize router
  const [manualCode, setManualCode] = useState('');
  const [showNumericPad, setShowNumericPad] = useState(false);

  const handleScanProductQR = () => {
    // Placeholder for QR scan logic for products
    Alert.alert('Product QR Scanner', 'Product QR Scanner would open here.');
    // On successful scan:
    // const productInfo = { name: "Scanned Product", id: "XYZ" }; // Include an ID or unique key
    // router.push({ pathname: '/productInfo', params: { productId: productInfo.id } });
  };

  const handleManualCodeSubmit = () => {
    if (!manualCode.trim()) {
      Alert.alert('Error', 'Please enter a product code.');
      return;
    }
    // Placeholder for fetching product info with manual code
    Alert.alert('Manual Code Search', `Searching for product code: ${manualCode}`);
    // const productInfo = { name: `Product ${manualCode}`, id: manualCode }; // Include an ID
    // router.push({ pathname: '/productInfo', params: { productId: productInfo.id } });
    setManualCode('');
    setShowNumericPad(false);
  };

  const handleNumericKeyPress = (key) => {
    setManualCode(manualCode + key);
  };

  const handleNumericBackspace = () => {
    setManualCode(manualCode.slice(0, -1));
  };


  return (
    <Layout>
      <Text style={styles.title}>Query Product</Text>

      <View style={styles.qrPlaceholder}>
        <Text style={styles.qrPlaceholderText}>[Product QR Scanner]</Text>
        <Text style={styles.instructionText}>Scan product QR code.</Text>
      </View>

      <Button title="Scan Product QR" onPress={handleScanProductQR} style={styles.actionButton} />

      <View style={styles.manualInputSection}>
        <Text style={styles.manualInputLabel}>Or Enter Code Manually:</Text>
        <TextInput
          style={styles.input}
          value={manualCode}
          placeholder="Enter product code"
          keyboardType="numeric" // Fallback
          onFocus={() => setShowNumericPad(true)}
          showSoftInputOnFocus={false} // Hide default keyboard
          onChangeText={setManualCode} // Allow direct input if needed
        />
        {showNumericPad && (
          <NumericPad
            onKeyPress={handleNumericKeyPress}
            onBackspace={handleNumericBackspace}
            onSubmit={handleManualCodeSubmit}
          />
        )}
        {!showNumericPad && (
           <Button title="Submit Code" onPress={handleManualCodeSubmit} type="secondary" style={styles.manualSubmitButton} />
        )}
      </View>


      <View style={styles.navigationButtons}>
        <Button title="Cancel" onPress={() => Alert.alert('Cancelled', 'Query cancelled by user.')} type="alternative" />
        <Button title="Back" onPress={() => router.back()} type="secondary" />
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  qrPlaceholderText: {
    fontSize: 16,
    color: '#555',
  },
  instructionText: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    textAlign: 'center',
  },
  actionButton: {
    marginBottom: 20,
  },
  manualInputSection: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
    maxWidth: 400,
  },
  manualInputLabel: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    height: 50,
    width: '100%',
    textAlign: 'center',
    marginBottom: 10,
  },
  manualSubmitButton: {
    marginTop: 10,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 30,
    maxWidth: 500,
  },
});

export default QueryProductScreen;
