import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native'; // Added Platform
import Logo from './Logo';

const Layout = ({ children, showLogo = true }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#4CAF50" />
      <View style={styles.container}>
        {/*{showLogo && <Logo />}*/}
        <View style={styles.content}>
          {children}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#4CAF50', // Background for the entire app
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, // Handle Android status bar
  },
  content: {
    flex: 1,
    justifyContent: 'center', // Center content vertically by default
    alignItems: 'center', // Center content horizontally by default
    backgroundColor: '#4CAF50', // White background for the content area
  },
});

export default Layout;
