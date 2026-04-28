import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class ProgressSteps extends StatelessWidget {
  const ProgressSteps({super.key, required this.currentStep});

  final int currentStep;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: List.generate(4, (index) {
        final step = index + 1;
        final isActive = step <= currentStep;
        final isLast = step == 4;

        return Row(
          children: [
            AnimatedContainer(
              duration: const Duration(milliseconds: 260),
              width: 18,
              height: 18,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: isActive
                    ? const LinearGradient(colors: AppColors.primaryGradient)
                    : null,
                color: isActive ? null : Colors.white.withOpacity(0.14),
                border: Border.all(
                  color: isActive ? Colors.transparent : AppColors.border,
                ),
              ),
            ),
            if (!isLast)
              AnimatedContainer(
                duration: const Duration(milliseconds: 260),
                width: 42,
                height: 3,
                margin: const EdgeInsets.symmetric(horizontal: 8),
                color: step < currentStep
                    ? AppColors.purple
                    : Colors.white.withOpacity(0.12),
              ),
          ],
        );
      }),
    );
  }
}
