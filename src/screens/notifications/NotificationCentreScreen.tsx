import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useNotifications } from '../../context/NotificationsContext';
import AppText from '../../components/common/AppText';
import ScreenHeader from '../../components/common/ScreenHeader';
import NotificationCard from '../../components/cards/NotificationCard';
import FilterChips, { FilterOption } from '../../components/common/FilterChips';
import EmptyState from '../../components/common/EmptyState';

export const NotificationCentreScreen = () => {
  const { colors, spacing } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotifications();

  const [selectedFilter, setSelectedFilter] = useState('all');

  const filterOptions: FilterOption[] = useMemo(() => {
    return [
      { id: 'all', label: 'All Alerts', count: notifications.length },
      { id: 'unread', label: 'Unread', count: unreadCount },
      { id: 'emergency', label: 'Emergencies', count: notifications.filter(n => n.type === 'emergency').length },
      { id: 'jobs', label: 'Work Orders', count: notifications.filter(n => n.type === 'job_assigned' || n.type === 'job_updated').length },
      { id: 'system', label: 'System', count: notifications.filter(n => n.type === 'system').length },
    ];
  }, [notifications, unreadCount]);

  const filteredNotifications = useMemo(() => {
    if (selectedFilter === 'unread') {
      return notifications.filter(n => !n.isRead);
    }
    if (selectedFilter === 'emergency') {
      return notifications.filter(n => n.type === 'emergency');
    }
    if (selectedFilter === 'jobs') {
      return notifications.filter(n => n.type === 'job_assigned' || n.type === 'job_updated');
    }
    if (selectedFilter === 'system') {
      return notifications.filter(n => n.type === 'system');
    }
    return notifications;
  }, [notifications, selectedFilter]);

  const handleNotificationPress = (id: string) => {
    markAsRead(id);
    navigation.navigate('NotificationDetailsScreen', { notificationId: id });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Notification Centre"
        subtitle={`${unreadCount} unread communications`}
        showBack
        rightElement={
          unreadCount > 0 ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={markAllAsRead}
              style={{ paddingVertical: 4, paddingHorizontal: 8 }}
            >
              <AppText variant="caption" color="brand" weight="700">
                Mark All Read
              </AppText>
            </TouchableOpacity>
          ) : undefined
        }
      />

      <View style={{ marginVertical: spacing.xs }}>
        <FilterChips
          options={filterOptions}
          selectedId={selectedFilter}
          onSelect={setSelectedFilter}
        />
      </View>

      <FlatList
        data={filteredNotifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NotificationCard
            notification={item}
            onPress={() => handleNotificationPress(item.id)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.xs,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="bell"
            title="No Notifications"
            description="You're all caught up! No alerts match your current filter."
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
});

export default NotificationCentreScreen;
