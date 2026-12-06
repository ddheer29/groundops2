import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';

interface ProgressBarProps {
  progress: number; // 0 to 1 or 0 to 100
  height?: number;
  showLabel?: boolean;
  color?: string;
  style?: ViewStyle;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height = 8,
  showLabel = false,
  color,
  style,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  // Normalize progress to 0 - 100%
  const normalized = progress > 1 ? Math.min(100, Math.max(0, progress)) : Math.min(100, Math.max(0, progress * 100));
  const barColor = color || (normalized >= 100 ? colors.success : colors.secondary);

  return (
    <View style={style}>
      {showLabel && (
        <View style={[styles.labelRow, { marginBottom: spacing.xs }]}>
          <AppText variant="caption" color="secondary" weight="600">
            Progress
          </AppText>
          <AppText variant="caption" weight="700" style={{ color: barColor }}>
            {Math.round(normalized)}%
          </AppText>
        </View>
      )}

      <View
        style={[
          styles.track,
          {
            height,
            backgroundColor: colors.surfaceSubtle,
            borderRadius: borderRadius.round,
          },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${normalized}%`,
              backgroundColor: barColor,
              borderRadius: borderRadius.round,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});

export default ProgressBar;
