import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '../@types/navigation';
import { BarberHome } from '../screens/barber/BarberHome';
import { BarberServices } from '../screens/barber/BarberServices';
import { OpeningHours } from '../screens/barber/OpeningHours';
import { CheckinDetails } from '../screens/shared/CheckinDetails';
import { Profile } from '../screens/shared/Profile';
import { Notifications } from '../screens/shared/Notifications';
import { Settings } from '../screens/shared/Settings';

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

export function BarberRoutes() {
  return (
    <Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Screen name="barberHome" component={BarberHome} />
      <Screen name="checkinDetails" component={CheckinDetails} />
      <Screen name="barberServices" component={BarberServices} />
      <Screen name="openingHours" component={OpeningHours} />
      <Screen name="profile" component={Profile} />
      <Screen name="notifications" component={Notifications} />
      <Screen name="settings" component={Settings} />
    </Navigator>
  );
}
