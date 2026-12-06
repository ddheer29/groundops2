import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import Icon, { IconName } from '../common/Icon';

interface TimelineItemProps {
  title: string;
  description: string;
  timestamp: string;
  technicianName?: string;
  badge?: string;
  isLast?: boolean;
  icon?: IconName;
  style?: ViewStyle;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  title,
  description,
  timestamp,
  technicianName,
  badge,
  isLast = false,
  icon = 'check-circle',
  style,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.lineCol}>
        <View
          style={[
            styles.dot,
            {
              backgroundColor: colors.secondary + '20',
              borderColor: colors.secondary,
            },
          ]}
        >
          <Icon name={icon} size={12} color={colors.secondary} />
        </View>
        {!isLast && (
          <View
            style={[
              styles.verticalLine,
              { backgroundColor: colors.border },
            ]}
          />
        )}
      </View>

      <View
        style={[
          styles.contentCard,
          {
            backgroundColor: colors.surface,
            borderRadius: borderRadius.md,
            borderColor: colors.borderSubtle,
            padding: spacing.md,
            marginBottom: spacing.md,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <AppText variant="bodyMedium" weight="700" style={{ flex: 1 }}>
            {title}
          </AppText>
          <AppText variant="caption" color="tertiary">
            {timestamp}
          </AppText>
        </View>

        <AppText
          variant="bodySmall"
          color="secondary"
          style={{ marginTop: 2, marginBottom: 4 }}
        >
          {description}
        </AppText>

        <View style={styles.footerRow}>
          {technicianName && (
            <AppText variant="caption" color="secondary" style={{ fontSize: 11 }}>
              By: {technicianName}
            </AppText>
          )}

          {badge && (
            <View
              style={[
                styles.badge,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderRadius: borderRadius.xs,
                },
              ]}
            >
              <AppText variant="caption" style={{ fontSize: 10, fontWeight: '700' }}>
                {badge}
              </AppText>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  lineCol: {
    width: 28,
    alignItems: 'center',
    marginRight: 10,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  verticalLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  contentCard: {
    flex: 1,
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});

export default TimelineItem;
