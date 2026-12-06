import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import Icon, { IconName } from '../common/Icon';

interface StatCardProps {
  title: string;
  count: number;
  icon: IconName;
  color?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  count,
  icon,
  color,
  onPress,
  style,
}) => {
  const { colors, borderRadius, spacing, shadows } = useTheme();
  const accentColor = color || colors.secondary;

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: borderRadius.xl,
          padding: spacing.md,
          ...shadows.sm,
        },
        style,
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: accentColor + '15',
              borderRadius: borderRadius.md,
            },
          ]}
        >
          <Icon name={icon} size={20} color={accentColor} />
        </View>

        <AppText
          variant="h2"
          weight="700"
          style={{ color: colors.textPrimary }}
        >
          {count}
        </AppText>
      </View>

      <AppText
        variant="caption"
        color="secondary"
        weight="600"
        style={{ marginTop: spacing.xs }}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 70,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StatCard;
