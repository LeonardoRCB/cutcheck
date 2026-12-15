import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '../@types/navigation';
import { ClientHome } from '../screens/client/ClientHome';
import { Checkins } from '../screens/client/Checkins';
import { BarbershopServices } from '../screens/client/BarbershopServices';
import { Schedule } from '../screens/client/Schedule';
import { CheckinConfirmation } from '../screens/client/CheckinConfirmation';
import { CheckinDetails } from '../screens/shared/CheckinDetails';
import { Profile } from '../screens/shared/Profile';
import { Notifications } from '../screens/shared/Notifications';
import { Settings } from '../screens/shared/Settings';

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

export function ClientRoutes() {
  return (
    <Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Screen name="clientHome" component={ClientHome} />
      <Screen name="checkins" component={Checkins} />
      <Screen name="barbershop" component={BarbershopServices} />
      <Screen name="schedule" component={Schedule} />
      <Screen name="checkinConfirmation" component={CheckinConfirmation} />
      <Screen name="checkinDetails" component={CheckinDetails} />
      <Screen name="profile" component={Profile} />
      <Screen name="notifications" component={Notifications} />
      <Screen name="settings" component={Settings} />
    </Navigator>
  );
}
