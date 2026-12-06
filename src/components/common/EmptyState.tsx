import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import AppButton from './AppButton';
import Icon, { IconName } from './Icon';

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  actionTitle?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'file-text',
  title,
  description,
  actionTitle,
  onActionPress,
  style,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: colors.surfaceSubtle,
            borderRadius: borderRadius.round,
            marginBottom: spacing.lg,
          },
        ]}
      >
        <Icon name={icon} size={36} color={colors.textTertiary} />
      </View>

      <AppText variant="h3" weight="700" align="center" style={{ marginBottom: spacing.xs }}>
        {title}
      </AppText>

      {description && (
        <AppText
          variant="bodyMedium"
          color="secondary"
          align="center"
          style={{ marginBottom: spacing.xl, maxWidth: 300 }}
        >
          {description}
        </AppText>
      )}

      {actionTitle && onActionPress && (
        <AppButton title={actionTitle} onPress={onActionPress} variant="secondary" size="md" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default EmptyState;
