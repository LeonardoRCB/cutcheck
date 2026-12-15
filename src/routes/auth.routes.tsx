import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '../@types/navigation';
import { SignIn } from '../screens/auth/SignIn';
import { SignUp } from '../screens/auth/SignUp';
import { SignUpBarbershop } from '../screens/auth/SignUpBarbershop';

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

export function AuthRoutes() {
  return (
    <Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Screen name="signIn" component={SignIn} />
      <Screen name="signUp" component={SignUp} />
      <Screen name="signUpBarbershop" component={SignUpBarbershop} />
    </Navigator>
  );
}
