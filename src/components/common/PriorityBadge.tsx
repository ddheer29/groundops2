import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import { Priority } from '../../types/job';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  size = 'md',
  style,
}) => {
  const { colors, borderRadius } = useTheme();

  const getPriorityConfig = () => {
    switch (priority) {
      case 'critical':
        return {
          label: 'CRITICAL',
          bg: colors.dangerLight,
          color: colors.danger,
        };
      case 'high':
        return {
          label: 'HIGH',
          bg: colors.warningLight,
          color: colors.warning,
        };
      case 'medium':
        return {
          label: 'MEDIUM',
          bg: colors.infoLight,
          color: colors.info,
        };
      case 'low':
      default:
        return {
          label: 'LOW',
          bg: colors.surfaceSubtle,
          color: colors.textSecondary,
        };
    }
  };

  const config = getPriorityConfig();
  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.bg,
          borderRadius: borderRadius.sm,
          paddingVertical: isSm ? 2 : 3,
          paddingHorizontal: isSm ? 6 : 8,
        },
        style,
      ]}
    >
      <AppText
        variant="badge"
        style={{
          color: config.color,
          fontSize: isSm ? 10 : 11,
          fontWeight: '700',
          letterSpacing: 0.5,
        }}
      >
        {config.label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PriorityBadge;
