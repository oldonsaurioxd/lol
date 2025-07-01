import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router'; // Import useRouter
import Layout from '../components/Layout';
import Button from '../components/Button';
import NumericPad from '../components/NumericPad';

// Mock data for usernames
const mockUsers = [
  { id: '1', name: 'User Alpha' },
  { id: '2', name: 'User Beta' },
  { id: '3', name: 'User Gamma' },
];

const LoginScreen = () => { // Removed navigation prop
  const router = useRouter(); // Initialize router
  const [selectedUser, setSelectedUser] = useState(mockUsers[0]?.id);
  const [password, setPassword] = useState('');
  const [showNumericPad, setShowNumericPad] = useState(false);

  const handlePasswordChange = (value) => {
    setPassword(value);
  };

  const handleNumericKeyPress = (key) => {
    setPassword(password + key);
  };

  const handleNumericBackspace = () => {
    setPassword(password.slice(0, -1));
  };

  const handleNumericSubmit = () => {
    // Potentially validate password length or format here
    setShowNumericPad(false);
    handleSubmit(); // Or just hide pad and let user click submit
  };

  const handleSubmit = () => {
    // Basic validation
    if (!selectedUser) {
      Alert.alert('Error', 'Please select a username.');
      return;
    }
    if (!password) {
      Alert.alert('Error', 'Please enter your password.');
      return;
    }
    // Mock login logic
    console.log('Login attempt:', { username: mockUsers.find(u => u.id === selectedUser)?.name, password });
    Alert.alert('Login Success', `Welcome ${mockUsers.find(u => u.id === selectedUser)?.name}!`);
    // Navigate to Main Menu on successful login
    router.push('/mainMenu'); // Changed to router.push
  };

  return (
    <Layout>
      <Text style={styles.title}>Login</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Username</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedUser}
            onValueChange={(itemValue) => setSelectedUser(itemValue)}
            style={styles.picker}
          >
            {mockUsers.map(user => (
              <Picker.Item key={user.id} label={user.name} value={user.id} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password (Numeric)</Text>
        <TextInput
          style={styles.input}
          value={password}
          placeholder="Enter numeric password"
          secureTextEntry
          keyboardType="numeric" // Fallback for devices, though we use custom pad
          onFocus={() => setShowNumericPad(true)} // Show custom pad on focus
          showSoftInputOnFocus={false} // Hide default keyboard
          onChangeText={handlePasswordChange} // Allows direct input if needed, or can be disabled
        />
      </View>

      {showNumericPad && (
        <NumericPad
          onKeyPress={handleNumericKeyPress}
          onBackspace={handleNumericBackspace}
          onSubmit={handleNumericSubmit}
        />
      )}

      <Button title="Sign In" onPress={handleSubmit} style={styles.signInButton} />

      <Button
        title="Sign In with QR Code"
        onPress={() => router.push('/loginQR')} // Changed to router.push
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
  inputContainer: {
    width: '100%',
    marginBottom: 20,
    maxWidth: 400, // Max width for input fields
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  picker: {
    height: 50,
    width: '100%',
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
  },
  signInButton: {
    marginTop: 20,
  },
  alternativeActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    maxWidth: 600, // Max width for alternative buttons container
    flexWrap: 'wrap', // Allow buttons to wrap on smaller screens if necessary
  },
  alternativeButton: {
    marginHorizontal: 5, // Add some space between alternative buttons
    flexGrow: 1, // Allow buttons to grow and fill space
    minWidth: 150, // Ensure alternative buttons are also reasonably large
  },
});

export default LoginScreen;
