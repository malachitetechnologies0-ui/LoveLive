import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';

import type { RootStackParamList } from './src/navigation/types';
import { BasicDetailsScreen } from './src/screens/BasicDetailsScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { InterestsScreen } from './src/screens/InterestsScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { OtpScreen } from './src/screens/OtpScreen';
import { ProfileCompleteScreen } from './src/screens/ProfileCompleteScreen';
import { ProfilePhotoScreen } from './src/screens/ProfilePhotoScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { theme } from './src/theme';

enableScreens();

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: theme.colors.background,
    card: theme.colors.background,
    primary: theme.colors.purple,
    text: theme.colors.text,
    border: 'transparent',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" translucent />
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            animation: 'fade_from_bottom',
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Otp" component={OtpScreen} />
          <Stack.Screen name="ProfilePhoto" component={ProfilePhotoScreen} />
          <Stack.Screen name="BasicDetails" component={BasicDetailsScreen} />
          <Stack.Screen name="Interests" component={InterestsScreen} />
          <Stack.Screen name="ProfileComplete" component={ProfileCompleteScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
