import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

const NumericPad = ({ onKeyPress, onBackspace, onSubmit }) => {
  const buttons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    'Backspace', '0', 'Submit'
  ];

  const handlePress = (item) => {
    if (item === 'Backspace') {
      onBackspace();
    } else if (item === 'Submit') {
      onSubmit();
    } else {
      onKeyPress(item);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.button}
      onPress={() => handlePress(item)}
    >
      <Text style={styles.buttonText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={buttons}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        numColumns={3}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    backgroundColor: '#f0f0f0', // Light background for the pad
    borderRadius: 10,
    padding: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    margin: 5,
    height: 70, // Large buttons
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
});

export default NumericPad;
