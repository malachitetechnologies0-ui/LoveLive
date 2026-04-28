import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/gradient_button.dart';
import '../widgets/progress_steps.dart';
import '../widgets/screen_shell.dart';
import '../widgets/selectable_chip.dart';
import 'complete_profile_screen.dart';

class InterestsLanguagesScreen extends StatefulWidget {
  const InterestsLanguagesScreen({super.key});

  static const routeName = '/interests';

  @override
  State<InterestsLanguagesScreen> createState() => _InterestsLanguagesScreenState();
}

class _InterestsLanguagesScreenState extends State<InterestsLanguagesScreen> {
  final interests = ['Music', 'Travel', 'Fitness', 'Gaming', 'Movies', 'Cooking', 'Dance', 'Art'];
  final languages = ['English', 'Hindi', 'Punjabi', 'Tamil', 'Bengali', 'Urdu'];
  final selectedInterests = <String>{'Music', 'Travel'};
  final selectedLanguages = <String>{'English', 'Hindi'};

  void toggle(Set<String> set, String value) {
    setState(() {
      if (!set.remove(value)) {
        set.add(value);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      scrollable: true,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(height: 34),
          const ProgressSteps(currentStep: 3),
          const SizedBox(height: 34),
          Center(
            child: Text(
              'Interests & Languages',
              style: Theme.of(context).textTheme.headlineLarge,
              textAlign: TextAlign.center,
            ),
          ),
          const SizedBox(height: 38),
          const Text(
            'Interests',
            style: TextStyle(
              color: AppColors.text,
              fontSize: 14,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 12,
            runSpacing: 12,
            children: interests.map((interest) {
              return SelectableChip(
                label: interest,
                selected: selectedInterests.contains(interest),
                onTap: () => toggle(selectedInterests, interest),
              );
            }).toList(),
          ),
          const SizedBox(height: 32),
          const Text(
            'Languages',
            style: TextStyle(
              color: AppColors.text,
              fontSize: 14,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 12,
            runSpacing: 12,
            children: languages.map((language) {
              return SelectableChip(
                label: language,
                selected: selectedLanguages.contains(language),
                onTap: () => toggle(selectedLanguages, language),
              );
            }).toList(),
          ),
          const SizedBox(height: 42),
          GradientButton(
            label: 'Next',
            onPressed: () {
              Navigator.of(context).pushNamed(CompleteProfileScreen.routeName);
            },
          ),
        ],
      ),
    );
  }
}
