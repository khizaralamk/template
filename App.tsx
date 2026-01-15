import { API_URL, API_KEY, APP_NAME } from '@env';
import StackNavigation from './src/navigation/stack/StackNavigation';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {

  console.log('API URL:', API_URL);
  console.log('API Key:', API_KEY);
  console.log('App Name:', APP_NAME);

  return (
   <SafeAreaProvider>
   <StackNavigation />
   </SafeAreaProvider>
  );
}


