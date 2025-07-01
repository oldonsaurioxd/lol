import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const Logo = ({ style }) => {
  return (
    <View style={[styles.container, style]}>
      <Image
        source={require('../../assets/ailow.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  logo: {
    width: 150,
    height: 150,
  },
});

export default Logo;
