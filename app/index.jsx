import React from 'react';
import { Redirect } from 'expo-router';
import '../global.css';

const AppEntry = () => {
  // Redirect to the login page by default
  // Expo Router will look for a file like app/login.jsx or app/login/index.jsx
  return <Redirect href="/login" />;
};

export default AppEntry;