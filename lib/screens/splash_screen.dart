import 'dart:async';

import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/logo_mark.dart';
import '../widgets/screen_shell.dart';
import 'login_screen.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  static const routeName = '/';

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with TickerProviderStateMixin {
  late final AnimationController _logoController;
  late final AnimationController _textController;
  late final Animation<double> _logoScale;
  late final Animation<double> _glowOpacity;
  late final Animation<double> _textOpacity;
  late final Animation<Offset> _textOffset;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _logoController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1800),
    )..repeat(reverse: true);
    _textController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 2500),
    )..forward();

    _logoScale = TweenSequence<double>([
      TweenSequenceItem(tween: Tween(begin: 0.82, end: 1.08), weight: 38),
      TweenSequenceItem(tween: Tween(begin: 1.08, end: 1.0), weight: 22),
      TweenSequenceItem(tween: Tween(begin: 1.0, end: 1.045), weight: 40),
    ]).animate(CurvedAnimation(parent: _logoController, curve: Curves.easeInOut));

    _glowOpacity = Tween(begin: 0.28, end: 0.82).animate(
      CurvedAnimation(parent: _logoController, curve: Curves.easeInOut),
    );
    _textOpacity = TweenSequence<double>([
      TweenSequenceItem(tween: Tween(begin: 0, end: 1), weight: 38),
      TweenSequenceItem(tween: ConstantTween(1), weight: 34),
      TweenSequenceItem(tween: Tween(begin: 1, end: 0), weight: 28),
    ]).animate(CurvedAnimation(parent: _textController, curve: Curves.easeInOut));
    _textOffset = Tween(begin: const Offset(0, 0.18), end: Offset.zero).animate(
      CurvedAnimation(parent: _textController, curve: Curves.easeOutCubic),
    );

    _timer = Timer(const Duration(milliseconds: 3450), () {
      if (mounted) {
        Navigator.of(context).pushReplacementNamed(LoginScreen.routeName);
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _logoController.dispose();
    _textController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      centered: true,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          SizedBox(
            width: 176,
            height: 176,
            child: AnimatedBuilder(
              animation: _logoController,
              builder: (context, _) {
                return Stack(
                  alignment: Alignment.center,
                  children: [
                    Opacity(
                      opacity: _glowOpacity.value,
                      child: Container(
                        width: 164,
                        height: 164,
                        decoration: BoxDecoration(
                          color: AppColors.purple.withOpacity(0.18),
                          shape: BoxShape.circle,
                          boxShadow: [
                            BoxShadow(
                              color: AppColors.pink.withOpacity(0.30),
                              blurRadius: 42,
                              spreadRadius: 8,
                            ),
                          ],
                        ),
                      ),
                    ),
                    Transform.scale(
                      scale: _logoScale.value,
                      child: const LogoMark(size: 116),
                    ),
                  ],
                );
              },
            ),
          ),
          FadeTransition(
            opacity: _textOpacity,
            child: SlideTransition(
              position: _textOffset,
              child: const Column(
                children: [
                  SizedBox(height: 28),
                  Text(
                    'LoveLive',
                    style: TextStyle(
                      color: AppColors.text,
                      fontSize: 38,
                      fontWeight: FontWeight.w900,
                      letterSpacing: 0,
                    ),
                  ),
                  SizedBox(height: 8),
                  Text(
                    'Connect. Live. Love.',
                    style: TextStyle(
                      color: AppColors.muted,
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 0,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
