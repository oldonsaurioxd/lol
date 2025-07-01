import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useRouter, useLocalSearchParams } from 'expo-router'; // Import hooks

// Mock data - in a real app, this would come from a data source based on params
const mockProducts = {
  "XYZ": {
    name: 'Sample Product Alpha (XYZ)',
    storageRooms: [
      { id: 'sr1', name: 'Storage Room A', quantity: 150 },
      { id: 'sr2', name: 'Storage Room B', quantity: 80 },
      { id: 'sr3', name: 'Cold Storage 1', quantity: 200 },
    ],
    scannedContainerAmount: 25,
  },
  "123": {
    name: 'Product Manual (123)',
    storageRooms: [
      { id: 'sr4', name: 'Warehouse 3', quantity: 500 },
    ],
    scannedContainerAmount: 50,
  }
};

const ProductInfoScreen = () => { // Removed route and navigation props
  const router = useRouter(); // Initialize router
  const params = useLocalSearchParams(); // Get route params
  const { productId } = params;

  // Fetch product data based on productId, or use a default/fallback
  const product = mockProducts[productId] || {
    name: 'Product Not Found',
    storageRooms: [],
    scannedContainerAmount: 0,
  };

  const renderStorageItem = ({ item }) => (
    <View style={styles.storageItem}>
      <Text style={styles.storageName}>{item.name}:</Text>
      <Text style={styles.storageQuantity}>{item.quantity} units</Text>
    </View>
  );

  return (
    <Layout showLogo={true}>
      <Text style={styles.pageTitle}>Product Information</Text>

      <View style={styles.infoCard}>
        <Text style={styles.productName}>{product.name}</Text>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Quantity in Scanned Container:</Text>
          <Text style={styles.containerAmount}>{product.scannedContainerAmount} units</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Availability in Storage Rooms:</Text>
          <FlatList
            data={product.storageRooms}
            renderItem={renderStorageItem}
            keyExtractor={item => item.id}
            style={styles.storageList}
          />
        </View>
      </View>

      <Button
        title="Back"
        onPress={() => router.back()} // Changed to router.back
        style={styles.backButton}
        type="secondary"
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  pageTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 20,
    width: '100%',
    maxWidth: 500,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  productName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50', // Green theme for product name
    marginBottom: 15,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 10,
  },
  detailSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },
  containerAmount: {
    fontSize: 18,
    color: '#2E7D32', // Darker green for emphasis
    fontWeight: 'bold',
    paddingLeft: 10,
  },
  storageList: {
    maxHeight: 200, // Limit height if list is too long
  },
  storageItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  storageName: {
    fontSize: 16,
    color: '#555',
  },
  storageQuantity: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  backButton: {
    marginTop: 20,
    alignSelf: 'center', // Center the back button
  },
});

export default ProductInfoScreen;
