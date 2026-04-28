import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/back_icon_button.dart';
import '../widgets/gradient_button.dart';
import '../widgets/logo_mark.dart';
import '../widgets/screen_shell.dart';
import 'otp_verification_screen.dart';

class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  static const routeName = '/login';

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const BackIconButton(),
          const Spacer(flex: 2),
          const Center(child: LogoMark(size: 88)),
          const SizedBox(height: 24),
          Center(
            child: Text(
              'Welcome Back!',
              style: Theme.of(context).textTheme.headlineLarge,
              textAlign: TextAlign.center,
            ),
          ),
          const SizedBox(height: 36),
          TextField(
            keyboardType: TextInputType.emailAddress,
            style: const TextStyle(
              color: AppColors.text,
              fontWeight: FontWeight.w700,
            ),
            decoration: const InputDecoration(
              hintText: 'Phone / Email',
              prefixIcon: Icon(Icons.mail_outline_rounded, color: AppColors.muted),
            ),
          ),
          const SizedBox(height: 18),
          GradientButton(
            label: 'Send OTP',
            onPressed: () {
              Navigator.of(context).pushNamed(OtpVerificationScreen.routeName);
            },
          ),
          const SizedBox(height: 22),
          const Row(
            children: [
              Expanded(child: Divider(color: AppColors.border)),
              Padding(
                padding: EdgeInsets.symmetric(horizontal: 14),
                child: Text(
                  'OR',
                  style: TextStyle(
                    color: AppColors.faint,
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              Expanded(child: Divider(color: AppColors.border)),
            ],
          ),
          const SizedBox(height: 22),
          Material(
            color: AppColors.card,
            borderRadius: BorderRadius.circular(18),
            child: InkWell(
              borderRadius: BorderRadius.circular(18),
              onTap: () {},
              child: Container(
                height: 56,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(color: AppColors.borderStrong),
                ),
                child: const Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.g_mobiledata_rounded, size: 30, color: AppColors.text),
                    SizedBox(width: 8),
                    Text(
                      'Continue with Google',
                      style: TextStyle(
                        color: AppColors.text,
                        fontSize: 15,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
          const Spacer(flex: 3),
          Center(
            child: Wrap(
              alignment: WrapAlignment.center,
              children: const [
                Text(
                  'By continuing you agree to ',
                  style: TextStyle(
                    color: AppColors.faint,
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                Text(
                  'Terms',
                  style: TextStyle(
                    color: AppColors.pink,
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                Text(
                  ' & ',
                  style: TextStyle(color: AppColors.faint, fontSize: 12),
                ),
                Text(
                  'Privacy Policy',
                  style: TextStyle(
                    color: AppColors.pink,
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
