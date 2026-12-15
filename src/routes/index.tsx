import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useTheme } from 'native-base';

import { useApp } from '../contexts/AppContext';
import { AuthRoutes } from './auth.routes';
import { ClientRoutes } from './client.routes';
import { BarberRoutes } from './barber.routes';

export function Routes() {
  const { colors } = useTheme();
  const { user } = useApp();

  const theme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: colors.gray[700] },
  };

  return (
    <NavigationContainer theme={theme}>
      {!user && <AuthRoutes />}
      {user?.role === 'client' && <ClientRoutes />}
      {user?.role === 'barber' && <BarberRoutes />}
    </NavigationContainer>
  );
}
