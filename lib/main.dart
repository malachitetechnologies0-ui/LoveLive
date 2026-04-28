import 'package:flutter/material.dart';

import 'screens/add_photo_screen.dart';
import 'screens/basic_details_screen.dart';
import 'screens/complete_profile_screen.dart';
import 'screens/home_screen.dart';
import 'screens/interests_languages_screen.dart';
import 'screens/login_screen.dart';
import 'screens/otp_verification_screen.dart';
import 'screens/splash_screen.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const LoveLiveApp());
}

class LoveLiveApp extends StatelessWidget {
  const LoveLiveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'LoveLive',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.darkTheme,
      initialRoute: SplashScreen.routeName,
      routes: {
        SplashScreen.routeName: (_) => const SplashScreen(),
        LoginScreen.routeName: (_) => const LoginScreen(),
        OtpVerificationScreen.routeName: (_) => const OtpVerificationScreen(),
        AddPhotoScreen.routeName: (_) => const AddPhotoScreen(),
        BasicDetailsScreen.routeName: (_) => const BasicDetailsScreen(),
        InterestsLanguagesScreen.routeName: (_) => const InterestsLanguagesScreen(),
        CompleteProfileScreen.routeName: (_) => const CompleteProfileScreen(),
        HomeScreen.routeName: (_) => const HomeScreen(),
      },
    );
  }
}
