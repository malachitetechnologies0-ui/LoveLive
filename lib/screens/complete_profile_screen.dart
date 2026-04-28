import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/gradient_button.dart';
import '../widgets/progress_steps.dart';
import '../widgets/screen_shell.dart';
import 'home_screen.dart';

class CompleteProfileScreen extends StatefulWidget {
  const CompleteProfileScreen({super.key});

  static const routeName = '/complete-profile';

  @override
  State<CompleteProfileScreen> createState() => _CompleteProfileScreenState();
}

class _CompleteProfileScreenState extends State<CompleteProfileScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController controller;
  late final Animation<double> scale;
  late final Animation<double> ring;

  @override
  void initState() {
    super.initState();
    controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1200),
    )..repeat(reverse: true);
    scale = Tween(begin: 0.92, end: 1.0).animate(
      CurvedAnimation(parent: controller, curve: Curves.easeInOut),
    );
    ring = Tween(begin: 0.35, end: 1.0).animate(
      CurvedAnimation(parent: controller, curve: Curves.easeInOut),
    );
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const ProgressSteps(currentStep: 4),
          const SizedBox(height: 54),
          AnimatedBuilder(
            animation: controller,
            builder: (context, _) {
              return SizedBox(
                width: 150,
                height: 132,
                child: Stack(
                  alignment: Alignment.center,
                  children: [
                    Opacity(
                      opacity: ring.value,
                      child: Transform.scale(
                        scale: 1 + ring.value * 0.16,
                        child: Container(
                          width: 132,
                          height: 132,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: AppColors.green.withOpacity(0.16),
                          ),
                        ),
                      ),
                    ),
                    Transform.scale(
                      scale: scale.value,
                      child: Container(
                        width: 104,
                        height: 104,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          gradient: const LinearGradient(colors: AppColors.greenGradient),
                          boxShadow: [
                            BoxShadow(
                              color: AppColors.green.withOpacity(0.54),
                              blurRadius: 26,
                            ),
                          ],
                        ),
                        child: const Icon(
                          Icons.check_rounded,
                          size: 54,
                          color: AppColors.background,
                        ),
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
          const SizedBox(height: 34),
          Text(
            'Profile Ready',
            style: Theme.of(context).textTheme.headlineLarge,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 10),
          Text(
            "You're all set to explore amazing people!",
            style: Theme.of(context).textTheme.bodyMedium,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 54),
          GradientButton(
            label: 'Get Started',
            onPressed: () {
              Navigator.of(context).pushNamedAndRemoveUntil(
                HomeScreen.routeName,
                (route) => false,
              );
            },
          ),
        ],
      ),
    );
  }
}
