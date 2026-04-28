import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class ScreenShell extends StatelessWidget {
  const ScreenShell({
    super.key,
    required this.child,
    this.scrollable = false,
    this.centered = false,
    this.bottomNavigationBar,
    this.padding = const EdgeInsets.symmetric(horizontal: 24),
  });

  final Widget child;
  final bool scrollable;
  final bool centered;
  final Widget? bottomNavigationBar;
  final EdgeInsetsGeometry padding;

  @override
  Widget build(BuildContext context) {
    final media = MediaQuery.of(context);
    final content = Padding(
      padding: padding,
      child: centered ? Center(child: child) : child,
    );

    return Scaffold(
      resizeToAvoidBottomInset: true,
      bottomNavigationBar: bottomNavigationBar,
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: AppColors.backgroundGradient,
          ),
        ),
        child: SafeArea(
          child: scrollable
              ? SingleChildScrollView(
                  physics: const BouncingScrollPhysics(),
                  padding: EdgeInsets.only(
                    top: 18,
                    bottom: media.padding.bottom + 28,
                  ),
                  child: content,
                )
              : Padding(
                  padding: EdgeInsets.only(
                    top: 18,
                    bottom: media.padding.bottom + 18,
                  ),
                  child: content,
                ),
        ),
      ),
    );
  }
}
