import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Otp: undefined;
  ProfilePhoto: undefined;
  BasicDetails: undefined;
  Interests: undefined;
  ProfileComplete: undefined;
  Home: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
