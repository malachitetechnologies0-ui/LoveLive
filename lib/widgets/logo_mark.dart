import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class LogoMark extends StatelessWidget {
  const LogoMark({super.key, this.size = 96});

  final double size;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.08),
        borderRadius: BorderRadius.circular(size * 0.32),
        border: Border.all(color: Colors.white.withOpacity(0.22)),
        boxShadow: [
          BoxShadow(
            color: AppColors.pink.withOpacity(0.32),
            blurRadius: 28,
            offset: const Offset(0, 16),
          ),
        ],
      ),
      child: Center(
        child: ShaderMask(
          shaderCallback: (bounds) => const LinearGradient(
            colors: AppColors.pinkPurpleGradient,
          ).createShader(bounds),
          child: Icon(
            Icons.favorite_rounded,
            size: size * 0.54,
            color: AppColors.text,
          ),
        ),
      ),
    );
  }
}
