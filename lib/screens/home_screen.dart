import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/bottom_nav.dart';
import '../widgets/glass_card.dart';
import '../widgets/logo_mark.dart';
import '../widgets/screen_shell.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  static const routeName = '/home';

  static const users = [
    _UserCardData('Ananya', 'Hindi / English', true, 'https://i.pravatar.cc/240?img=47'),
    _UserCardData('Priya', 'Punjabi / Hindi', true, 'https://i.pravatar.cc/240?img=32'),
    _UserCardData('Meera', 'Tamil / English', false, 'https://i.pravatar.cc/240?img=44'),
    _UserCardData('Sana', 'Urdu / Hindi', true, 'https://i.pravatar.cc/240?img=49'),
    _UserCardData('Ishita', 'Bengali / English', false, 'https://i.pravatar.cc/240?img=25'),
  ];

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      scrollable: true,
      bottomNavigationBar: const LoveLiveBottomNav(),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Discover',
                    style: TextStyle(
                      color: AppColors.muted,
                      fontSize: 13,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  SizedBox(height: 2),
                  Text(
                    'LoveLive',
                    style: TextStyle(
                      color: AppColors.text,
                      fontSize: 30,
                      fontWeight: FontWeight.w900,
                    ),
                  ),
                ],
              ),
              const LogoMark(size: 54),
            ],
          ),
          const SizedBox(height: 26),
          ...users.map(
            (user) => Padding(
              padding: const EdgeInsets.only(bottom: 15),
              child: _UserCard(user: user),
            ),
          ),
          const SizedBox(height: 112),
        ],
      ),
    );
  }
}

class _UserCard extends StatelessWidget {
  const _UserCard({required this.user});

  final _UserCardData user;

  @override
  Widget build(BuildContext context) {
    return GlassCard(
      padding: const EdgeInsets.all(14),
      child: Stack(
        children: [
          Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(22),
                child: Image.network(
                  user.image,
                  width: 84,
                  height: 84,
                  fit: BoxFit.cover,
                  errorBuilder: (_, __, ___) => Container(
                    width: 84,
                    height: 84,
                    color: AppColors.cardStrong,
                    child: const Icon(Icons.person_rounded, color: AppColors.muted),
                  ),
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      user.name,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: AppColors.text,
                        fontSize: 20,
                        fontWeight: FontWeight.w900,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        const Icon(
                          Icons.language_rounded,
                          size: 14,
                          color: AppColors.muted,
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            user.language,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              color: AppColors.muted,
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 20),
            ],
          ),
          Positioned(
            top: 2,
            right: 2,
            child: Container(
              width: 14,
              height: 14,
              decoration: BoxDecoration(
                color: user.online ? AppColors.green : AppColors.orange,
                shape: BoxShape.circle,
                border: Border.all(color: AppColors.background, width: 2),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _UserCardData {
  const _UserCardData(this.name, this.language, this.online, this.image);

  final String name;
  final String language;
  final bool online;
  final String image;
}
