import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface AppCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'elevated' | 'outlined' | 'subtle';
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  onPress,
  style,
  padding = 'md',
  variant = 'elevated',
}) => {
  const { colors, borderRadius, spacing, shadows } = useTheme();

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'sm':
        return spacing.sm;
      case 'lg':
        return spacing.xl;
      case 'md':
      default:
        return spacing.lg;
    }
  };

  const cardStyle: ViewStyle = {
    backgroundColor: variant === 'subtle' ? colors.surfaceSubtle : colors.card,
    borderRadius: borderRadius.lg,
    padding: getPadding(),
    borderColor: variant === 'outlined' ? colors.border : colors.borderSubtle,
    borderWidth: 1,
    ...(variant === 'elevated' ? shadows.sm : {}),
  };

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

export default AppCard;
