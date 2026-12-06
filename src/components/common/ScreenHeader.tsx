import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightBadgeCount?: number;
  rightElement?: React.ReactNode;
  style?: ViewStyle;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightIcon,
  onRightPress,
  rightBadgeCount,
  rightElement,
  style,
}) => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: 12,
          paddingHorizontal: spacing.lg,
        },
        style,
      ]}
    >
      <View style={styles.leftRow}>
        {showBack && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleBack}
            style={[
              styles.backButton,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                marginRight: spacing.md,
              },
            ]}
          >
            <Icon name="arrow-left" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        )}

        <View style={styles.titleContainer}>
          <AppText variant="h3" weight="700" numberOfLines={1}>
            {title}
          </AppText>
          {subtitle && (
            <AppText
              variant="caption"
              color="secondary"
              numberOfLines={1}
              style={{ marginTop: 2 }}
            >
              {subtitle}
            </AppText>
          )}
        </View>
      </View>

      <View style={styles.rightContainer}>
        {rightElement ? (
          rightElement
        ) : rightIcon ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onRightPress}
            style={[
              styles.iconBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
              },
            ]}
          >
            <Icon name={rightIcon} size={20} color={colors.textPrimary} />
            {typeof rightBadgeCount === 'number' && rightBadgeCount > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: colors.danger,
                    borderRadius: borderRadius.round,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  color="inverse"
                  style={{ fontSize: 10, fontWeight: '700' }}
                >
                  {rightBadgeCount > 9 ? '9+' : rightBadgeCount}
                </AppText>
              </View>
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    zIndex: 10,
  },
  leftRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
});

export default ScreenHeader;
