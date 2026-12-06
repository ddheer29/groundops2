import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockSchedules } from '../../data/schedules';
import AppText from '../../components/common/AppText';
import DateSelector from '../../components/common/DateSelector';
import PriorityBadge from '../../components/common/PriorityBadge';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

type ViewMode = 'day' | 'week' | 'month';

export const CalendarScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [selectedDate, setSelectedDate] = useState<string>('2026-11-08');

  // Dates for selector
  const calendarDates = [
    { dateString: '2026-11-06', dayName: 'Fri', dayNumber: '06' },
    { dateString: '2026-11-07', dayName: 'Sat', dayNumber: '07' },
    { dateString: '2026-11-08', dayName: 'Sun', dayNumber: '08', isToday: true },
    { dateString: '2026-11-09', dayName: 'Mon', dayNumber: '09' },
    { dateString: '2026-11-10', dayName: 'Tue', dayNumber: '10' },
    { dateString: '2026-11-11', dayName: 'Wed', dayNumber: '11' },
    { dateString: '2026-11-12', dayName: 'Thu', dayNumber: '12' },
    { dateString: '2026-11-13', dayName: 'Fri', dayNumber: '13' },
    { dateString: '2026-11-14', dayName: 'Sat', dayNumber: '14' },
  ];

  const scheduledForDate = useMemo(() => {
    if (viewMode === 'month') {
      return mockSchedules;
    }
    if (viewMode === 'week') {
      return mockSchedules.slice(0, 7);
    }
    return mockSchedules.filter(s => s.date === selectedDate);
  }, [viewMode, selectedDate]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.headerBar,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.borderSubtle,
            paddingTop: Math.max(insets.top, 12),
            paddingBottom: 12,
            paddingHorizontal: spacing.lg,
          },
        ]}
      >
        <View>
          <AppText variant="h2" weight="700">
            Dispatch Schedule
          </AppText>
          <AppText variant="caption" color="secondary">
            November 2026 • North Zone Operations
          </AppText>
        </View>

        {/* View Mode Toggle */}
        <View
          style={[
            styles.modePill,
            {
              backgroundColor: colors.surfaceSubtle,
              borderRadius: borderRadius.lg,
            },
          ]}
        >
          {(['day', 'week', 'month'] as ViewMode[]).map(mode => {
            const isSelected = mode === viewMode;
            return (
              <TouchableOpacity
                key={mode}
                activeOpacity={0.7}
                onPress={() => setViewMode(mode)}
                style={[
                  styles.modeBtn,
                  {
                    backgroundColor: isSelected ? colors.primary : 'transparent',
                    borderRadius: borderRadius.md,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  weight={isSelected ? '700' : '600'}
                  style={{
                    color: isSelected ? colors.textInverse : colors.textSecondary,
                    textTransform: 'capitalize',
                  }}
                >
                  {mode}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Date Carousel */}
      <View style={{ marginVertical: spacing.xs }}>
        <DateSelector
          dates={calendarDates}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.lg,
            paddingBottom: insets.bottom + 90,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionTitleRow}>
          <AppText variant="h4" weight="700">
            {viewMode === 'day'
              ? `Visits for ${selectedDate}`
              : viewMode === 'week'
              ? 'This Week Schedule'
              : 'All Monthly Dispatches'}
          </AppText>
          <AppText variant="caption" color="secondary">
            {scheduledForDate.length} appointments
          </AppText>
        </View>

        {scheduledForDate.length > 0 ? (
          scheduledForDate.map(item => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.75}
              onPress={() => navigation.navigate('ScheduleDetailsScreen', { scheduleId: item.id })}
              style={[
                styles.scheduleCard,
                {
                  backgroundColor: colors.surface,
                  borderRadius: borderRadius.xl,
                  padding: spacing.md,
                  borderColor: colors.borderSubtle,
                  borderWidth: 1,
                  marginBottom: spacing.md,
                  ...shadows.sm,
                },
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.timeTag}>
                  <Icon name="clock" size={14} color={colors.secondary} />
                  <AppText variant="bodySmall" weight="700" style={{ color: colors.secondary, marginLeft: 4 }}>
                    {item.time} ({item.estimatedDuration})
                  </AppText>
                </View>

                <PriorityBadge priority={item.priority} size="sm" />
              </View>

              <AppText variant="bodyLarge" weight="700" style={{ marginTop: spacing.xs, marginBottom: 2 }}>
                {item.title}
              </AppText>

              <View style={styles.locRow}>
                <Icon name="map-pin" size={14} color={colors.textTertiary} />
                <AppText variant="caption" color="secondary" numberOfLines={1} style={{ marginLeft: 4, flex: 1 }}>
                  {item.address}
                </AppText>
              </View>

              <View style={[styles.cardDivider, { backgroundColor: colors.borderSubtle }]} />

              <View style={styles.cardFooter}>
                <View style={styles.routeStat}>
                  <Icon name="navigation" size={12} color={colors.textSecondary} />
                  <AppText variant="caption" color="secondary" style={{ marginLeft: 4 }}>
                    {item.distanceKm} km • ~{item.travelTimeMins} mins drive
                  </AppText>
                </View>

                <View style={styles.viewLink}>
                  <AppText variant="caption" color="brand" weight="700">
                    Details
                  </AppText>
                  <Icon name="chevron-right" size={14} color={colors.secondary} />
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <EmptyState
            icon="calendar"
            title="No Scheduled Visits"
            description="You have no maintenance dispatches assigned on this date."
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  modePill: {
    flexDirection: 'row',
    padding: 3,
  },
  modeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 8,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  scheduleCard: {
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  cardDivider: {
    height: 1,
    marginVertical: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  routeStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default CalendarScreen;
