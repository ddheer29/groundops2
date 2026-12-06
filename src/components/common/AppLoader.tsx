import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';

interface AppLoaderProps {
  label?: string;
  size?: 'small' | 'large';
  color?: string;
}

export const AppLoader: React.FC<AppLoaderProps> = ({
  label,
  size = 'large',
  color,
}) => {
  const { colors, spacing } = useTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color || colors.secondary} />
      {label && (
        <AppText
          variant="bodyMedium"
          color="secondary"
          style={{ marginTop: spacing.md }}
        >
          {label}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AppLoader;
