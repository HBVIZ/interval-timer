import React, { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { StatusBar } from 'expo-status-bar';
import { store, persistor } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';
import { lightTheme, darkTheme } from './src/constants/theme';
import AudioService from './src/services/AudioService';
import NotificationService from './src/services/NotificationService';

export default function App() {
  const colorScheme = useColorScheme();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        await AudioService.initialize();
        await NotificationService.initialize();
        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize services:', error);
        setIsReady(true); // Continue even if services fail
      }
    };

    initialize();

    return () => {
      AudioService.cleanup();
    };
  }, []);

  if (!isReady) {
    return null; // Could show a splash screen here
  }

  // Get theme from Redux store settings (this is simplified)
  // In a real app, you'd read from the persisted store
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <PaperProvider theme={theme}>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
          <AppNavigator />
        </PaperProvider>
      </PersistGate>
    </ReduxProvider>
  );
}
