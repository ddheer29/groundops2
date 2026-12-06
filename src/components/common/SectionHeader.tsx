import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import Icon from './Icon';

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onActionPress?: () => void;
  badge?: string | number;
  style?: ViewStyle;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionText,
  onActionPress,
  badge,
  style,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.titleRow}>
        <AppText variant="h3" weight="700">
          {title}
        </AppText>
        {badge !== undefined && (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.round,
                marginLeft: spacing.sm,
              },
            ]}
          >
            <AppText
              variant="caption"
              weight="700"
              style={{ color: colors.secondary, fontSize: 11 }}
            >
              {badge}
            </AppText>
          </View>
        )}
      </View>

      {actionText && onActionPress && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onActionPress}
          style={styles.actionBtn}
        >
          <AppText
            variant="caption"
            weight="600"
            style={{ color: colors.secondary, marginRight: 2 }}
          >
            {actionText}
          </AppText>
          <Icon name="chevron-right" size={14} color={colors.secondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SectionHeader;
