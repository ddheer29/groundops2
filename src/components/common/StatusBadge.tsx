import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import { JobStatus } from '../../types/job';
import { AssetStatus } from '../../types/asset';

interface StatusBadgeProps {
  status: JobStatus | AssetStatus | string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  style,
}) => {
  const { colors, borderRadius } = useTheme();

  const getStatusConfig = () => {
    switch (status) {
      // Job Statuses
      case 'assigned':
        return {
          label: 'Assigned',
          bg: colors.infoLight,
          text: colors.info,
          border: colors.info,
        };
      case 'accepted':
        return {
          label: 'Accepted',
          bg: colors.secondary + '20',
          text: colors.secondary,
          border: colors.secondary,
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          bg: colors.warningLight,
          text: colors.warning,
          border: colors.warning,
        };
      case 'on_hold':
        return {
          label: 'On Hold',
          bg: colors.surfaceSubtle,
          text: colors.textSecondary,
          border: colors.textSecondary,
        };
      case 'completed':
        return {
          label: 'Completed',
          bg: colors.successLight,
          text: colors.success,
          border: colors.success,
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          bg: colors.dangerLight,
          text: colors.danger,
          border: colors.danger,
        };

      // Asset Statuses
      case 'operational':
        return {
          label: 'Operational',
          bg: colors.successLight,
          text: colors.success,
          border: colors.success,
        };
      case 'under_maintenance':
        return {
          label: 'Under Maintenance',
          bg: colors.warningLight,
          text: colors.warning,
          border: colors.warning,
        };
      case 'faulty':
        return {
          label: 'Faulty',
          bg: colors.dangerLight,
          text: colors.danger,
          border: colors.danger,
        };
      case 'retired':
        return {
          label: 'Retired',
          bg: colors.surfaceSubtle,
          text: colors.textTertiary,
          border: colors.textTertiary,
        };

      default:
        return {
          label: status,
          bg: colors.surfaceSubtle,
          text: colors.textSecondary,
          border: colors.border,
        };
    }
  };

  const config = getStatusConfig();
  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.bg,
          borderRadius: borderRadius.round,
          paddingVertical: isSm ? 2 : 4,
          paddingHorizontal: isSm ? 8 : 10,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.dot,
          {
            backgroundColor: config.text,
            width: isSm ? 5 : 6,
            height: isSm ? 5 : 6,
          },
        ]}
      />
      <AppText
        variant="badge"
        style={{
          color: config.text,
          fontSize: isSm ? 10 : 11,
          fontWeight: '700',
        }}
      >
        {config.label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dot: {
    borderRadius: 99,
    marginRight: 5,
  },
});

export default StatusBadge;
