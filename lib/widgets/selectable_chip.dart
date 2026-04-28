import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class SelectableChip extends StatelessWidget {
  const SelectableChip({
    super.key,
    required this.label,
    required this.selected,
    required this.onTap,
  });

  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final content = Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (selected) ...[
          const Icon(Icons.check_rounded, size: 15, color: AppColors.text),
          const SizedBox(width: 7),
        ],
        Text(
          label,
          style: TextStyle(
            color: selected ? AppColors.text : Colors.white.withOpacity(0.72),
            fontSize: 14,
            fontWeight: selected ? FontWeight.w800 : FontWeight.w700,
            letterSpacing: 0,
          ),
        ),
      ],
    );

    return Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 220),
          constraints: const BoxConstraints(minHeight: 46),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          decoration: BoxDecoration(
            gradient: selected
                ? const LinearGradient(colors: AppColors.pinkPurpleGradient)
                : null,
            color: selected ? null : AppColors.card,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: selected ? Colors.transparent : AppColors.border,
            ),
          ),
          child: content,
        ),
      ),
    );
  }
}
