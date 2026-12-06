import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import Icon, { IconName } from '../common/Icon';
import { NotificationItem } from '../../types/notification';

interface NotificationCardProps {
  notification: NotificationItem;
  onPress: () => void;
  style?: ViewStyle;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onPress,
  style,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  const getIconAndColor = (): { icon: IconName; color: string; bg: string } => {
    switch (notification.type) {
      case 'emergency':
        return { icon: 'alert-triangle', color: colors.danger, bg: colors.dangerLight };
      case 'job_assigned':
        return { icon: 'briefcase', color: colors.secondary, bg: colors.secondary + '20' };
      case 'schedule_change':
        return { icon: 'calendar', color: colors.warning, bg: colors.warningLight };
      case 'job_updated':
        return { icon: 'check-circle', color: colors.success, bg: colors.successLight };
      case 'system':
      default:
        return { icon: 'bell', color: colors.info, bg: colors.infoLight };
    }
  };

  const { icon, color, bg } = getIconAndColor();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: notification.isRead ? colors.surface : colors.surfaceSubtle,
          borderColor: colors.borderSubtle,
          borderRadius: borderRadius.lg,
          padding: spacing.md,
          marginBottom: spacing.sm,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: bg,
            borderRadius: borderRadius.md,
          },
        ]}
      >
        <Icon name={icon} size={20} color={color} />
      </View>

      <View style={styles.contentCol}>
        <View style={styles.titleRow}>
          <AppText
            variant="bodyMedium"
            weight={notification.isRead ? '600' : '700'}
            numberOfLines={1}
            style={{ flex: 1 }}
          >
            {notification.title}
          </AppText>

          {!notification.isRead && (
            <View
              style={[
                styles.unreadDot,
                { backgroundColor: colors.danger },
              ]}
            />
          )}
        </View>

        <AppText
          variant="bodySmall"
          color="secondary"
          numberOfLines={2}
          style={{ marginTop: 2, marginBottom: 4 }}
        >
          {notification.message}
        </AppText>

        <AppText variant="caption" color="tertiary" style={{ fontSize: 11 }}>
          {notification.timestamp}
        </AppText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contentCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 6,
  },
});

export default NotificationCard;
