import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import AppButton from './AppButton';
import Icon from './Icon';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  style?: ViewStyle;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'An unexpected error occurred while loading data.',
  onRetry,
  style,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: colors.dangerLight,
            borderRadius: borderRadius.round,
            marginBottom: spacing.lg,
          },
        ]}
      >
        <Icon name="alert-triangle" size={36} color={colors.danger} />
      </View>

      <AppText variant="h3" weight="700" align="center" style={{ marginBottom: spacing.xs }}>
        Something Went Wrong
      </AppText>

      <AppText
        variant="bodyMedium"
        color="secondary"
        align="center"
        style={{ marginBottom: spacing.xl, maxWidth: 300 }}
      >
        {message}
      </AppText>

      {onRetry && (
        <AppButton
          title="Try Again"
          onPress={onRetry}
          variant="outline"
          leftIcon="refresh-cw"
          size="md"
        />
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

export default ErrorState;
