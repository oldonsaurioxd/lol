import React from 'react';
import { Redirect } from 'expo-router';
import '../global.css';

const AppEntry = () => {
  return <Redirect href="/auth/login" />;
};

export default AppEntry;