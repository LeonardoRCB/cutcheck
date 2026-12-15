import { NativeBaseProvider, StatusBar } from 'native-base';
import { useFonts, Roboto_400Regular, Roboto_700Bold } from '@expo-google-fonts/roboto';

import { THEME } from './src/styles/theme';
import { AppProvider } from './src/contexts/AppContext';
import { Routes } from './src/routes';
import { Preload } from './src/screens/Preload';

export default function App() {
  const [fontsLoaded] = useFonts({ Roboto_400Regular, Roboto_700Bold });

  return (
    <NativeBaseProvider theme={THEME}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <AppProvider>
        {fontsLoaded ? <Routes /> : <Preload />}
      </AppProvider>
    </NativeBaseProvider>
  );
}
