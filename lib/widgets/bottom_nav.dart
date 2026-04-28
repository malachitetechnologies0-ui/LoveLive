import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class LoveLiveBottomNav extends StatelessWidget {
  const LoveLiveBottomNav({super.key});

  static const _items = [
    _NavItem('Home', Icons.home_rounded, true),
    _NavItem('Live', Icons.radio_button_checked_rounded, false),
    _NavItem('Chat', Icons.chat_bubble_outline_rounded, false),
    _NavItem('Notifications', Icons.notifications_none_rounded, false),
    _NavItem('Profile', Icons.person_outline_rounded, false),
  ];

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      minimum: const EdgeInsets.fromLTRB(16, 0, 16, 12),
      child: Container(
        height: 76,
        padding: const EdgeInsets.symmetric(horizontal: 10),
        decoration: BoxDecoration(
          color: const Color(0xEF080A1A),
          borderRadius: BorderRadius.circular(26),
          border: Border.all(color: AppColors.border),
          boxShadow: [
            BoxShadow(
              color: AppColors.purple.withOpacity(0.22),
              blurRadius: 24,
              offset: const Offset(0, 12),
            ),
          ],
        ),
        child: Row(
          children: _items.map((item) {
            return Expanded(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  AnimatedContainer(
                    duration: const Duration(milliseconds: 220),
                    width: 42,
                    height: 36,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(16),
                      gradient: item.active
                          ? const LinearGradient(colors: AppColors.pinkPurpleGradient)
                          : null,
                    ),
                    child: Icon(
                      item.icon,
                      size: 20,
                      color: item.active ? AppColors.text : AppColors.muted,
                    ),
                  ),
                  const SizedBox(height: 5),
                  FittedBox(
                    fit: BoxFit.scaleDown,
                    child: Text(
                      item.label,
                      maxLines: 1,
                      style: TextStyle(
                        color: item.active ? AppColors.text : AppColors.faint,
                        fontSize: 9,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0,
                      ),
                    ),
                  ),
                ],
              ),
            );
          }).toList(),
        ),
      ),
    );
  }
}

class _NavItem {
  const _NavItem(this.label, this.icon, this.active);

  final String label;
  final IconData icon;
  final bool active;
}
