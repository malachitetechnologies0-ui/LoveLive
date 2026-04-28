import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/gradient_button.dart';
import '../widgets/progress_steps.dart';
import '../widgets/screen_shell.dart';
import 'basic_details_screen.dart';

class AddPhotoScreen extends StatelessWidget {
  const AddPhotoScreen({super.key});

  static const routeName = '/add-photo';

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const ProgressSteps(currentStep: 1),
          const SizedBox(height: 34),
          Text(
            'Add Photo',
            style: Theme.of(context).textTheme.headlineLarge,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 10),
          Text(
            'Add a clear photo of yourself',
            style: Theme.of(context).textTheme.bodyMedium,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 42),
          CustomPaint(
            painter: _DashedBorderPainter(),
            child: Container(
              width: double.infinity,
              height: 226,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.045),
                borderRadius: BorderRadius.circular(26),
              ),
              child: Container(
                width: 68,
                height: 68,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: AppColors.pink.withOpacity(0.16),
                  border: Border.all(
                    color: AppColors.pink.withOpacity(0.44),
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: AppColors.pink.withOpacity(0.36),
                      blurRadius: 18,
                    ),
                  ],
                ),
                child: const Icon(Icons.add_rounded, size: 34, color: AppColors.text),
              ),
            ),
          ),
          const SizedBox(height: 46),
          GradientButton(
            label: 'Next',
            onPressed: () {
              Navigator.of(context).pushNamed(BasicDetailsScreen.routeName);
            },
          ),
        ],
      ),
    );
  }
}

class _DashedBorderPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.white.withOpacity(0.28)
      ..strokeWidth = 1.5
      ..style = PaintingStyle.stroke;
    final path = Path()
      ..addRRect(
        RRect.fromRectAndRadius(
          Offset.zero & size,
          const Radius.circular(26),
        ),
      );
    for (final metric in path.computeMetrics()) {
      var distance = 0.0;
      const dash = 8.0;
      const gap = 7.0;
      while (distance < metric.length) {
        canvas.drawPath(metric.extractPath(distance, distance + dash), paint);
        distance += dash + gap;
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
