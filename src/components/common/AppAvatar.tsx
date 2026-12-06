import React from 'react';
import { View, Image } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';

interface AppAvatarProps {
  name: string;
  url?: string;
  size?: number;
  showBadge?: boolean;
  badgeColor?: string;
}

export const AppAvatar: React.FC<AppAvatarProps> = ({
  name,
  url,
  size = 44,
  showBadge = false,
  badgeColor,
}) => {
  const { colors, borderRadius } = useTheme();

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  return (
    <View style={{ width: size, height: size, position: 'relative' }}>
      {url ? (
        <Image
          source={{ uri: url }}
          style={{
            width: size,
            height: size,
            borderRadius: borderRadius.round,
            backgroundColor: colors.surfaceSubtle,
          }}
        />
      ) : (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: borderRadius.round,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AppText
            variant={size < 36 ? 'caption' : 'h4'}
            color="inverse"
            weight="700"
          >
            {getInitials(name)}
          </AppText>
        </View>
      )}

      {showBadge && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: size * 0.3,
            height: size * 0.3,
            borderRadius: borderRadius.round,
            backgroundColor: badgeColor || colors.success,
            borderWidth: 2,
            borderColor: colors.surface,
          }}
        />
      )}
    </View>
  );
};

export default AppAvatar;
