import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../widgets/gradient_button.dart';
import '../widgets/progress_steps.dart';
import '../widgets/screen_shell.dart';
import 'interests_languages_screen.dart';

class BasicDetailsScreen extends StatefulWidget {
  const BasicDetailsScreen({super.key});

  static const routeName = '/basic-details';

  @override
  State<BasicDetailsScreen> createState() => _BasicDetailsScreenState();
}

class _BasicDetailsScreenState extends State<BasicDetailsScreen> {
  String gender = 'Female';

  @override
  Widget build(BuildContext context) {
    return ScreenShell(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const ProgressSteps(currentStep: 2),
          const SizedBox(height: 34),
          Text(
            'Basic Details',
            style: Theme.of(context).textTheme.headlineLarge,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 42),
          const TextField(
            style: TextStyle(color: AppColors.text, fontWeight: FontWeight.w700),
            decoration: InputDecoration(
              hintText: 'Name',
              prefixIcon: Icon(Icons.person_outline_rounded, color: AppColors.muted),
            ),
          ),
          const SizedBox(height: 16),
          const TextField(
            keyboardType: TextInputType.number,
            style: TextStyle(color: AppColors.text, fontWeight: FontWeight.w700),
            decoration: InputDecoration(
              hintText: 'Age',
              prefixIcon: Icon(Icons.calendar_today_outlined, color: AppColors.muted),
            ),
          ),
          const SizedBox(height: 16),
          DropdownButtonFormField<String>(
            value: gender,
            dropdownColor: AppColors.backgroundSoft,
            iconEnabledColor: AppColors.muted,
            style: const TextStyle(
              color: AppColors.text,
              fontSize: 15,
              fontWeight: FontWeight.w800,
            ),
            decoration: const InputDecoration(
              labelText: 'Gender',
              labelStyle: TextStyle(color: AppColors.faint),
            ),
            items: const [
              DropdownMenuItem(value: 'Female', child: Text('Female')),
              DropdownMenuItem(value: 'Male', child: Text('Male')),
              DropdownMenuItem(value: 'Non-binary', child: Text('Non-binary')),
            ],
            onChanged: (value) {
              if (value != null) {
                setState(() => gender = value);
              }
            },
          ),
          const SizedBox(height: 46),
          GradientButton(
            label: 'Next',
            onPressed: () {
              Navigator.of(context).pushNamed(InterestsLanguagesScreen.routeName);
            },
          ),
        ],
      ),
    );
  }
}
