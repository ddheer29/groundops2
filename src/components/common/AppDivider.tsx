import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface AppDividerProps {
  style?: ViewStyle;
  vertical?: boolean;
}

export const AppDivider: React.FC<AppDividerProps> = ({ style, vertical = false }) => {
  const { colors, spacing } = useTheme();

  if (vertical) {
    return (
      <View
        style={[
          {
            width: 1,
            backgroundColor: colors.border,
            marginHorizontal: spacing.sm,
            alignSelf: 'stretch',
          },
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: colors.border,
          marginVertical: spacing.md,
          width: '100%',
        },
        style,
      ]}
    />
  );
};

export default AppDivider;
