import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockSchedules } from '../../data/schedules';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import PriorityBadge from '../../components/common/PriorityBadge';
import Icon from '../../components/common/Icon';
import EmptyState from '../../components/common/EmptyState';

export const ScheduleDetailsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const scheduleId = route.params?.scheduleId || 'SCH-01';
  const item = mockSchedules.find(s => s.id === scheduleId);

  if (!item) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScreenHeader title="Schedule Details" showBack />
        <EmptyState
          icon="calendar"
          title="Schedule Not Found"
          description={`Appointment ${scheduleId} could not be located.`}
          actionTitle="Back to Calendar"
          onActionPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Appointment Details" subtitle={item.id} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + 90,
          },
        ]}
      >
        {/* Main Appointment Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              ...shadows.sm,
            },
          ]}
        >
          <View style={styles.badgeRow}>
            <PriorityBadge priority={item.priority} size="md" />
            <AppText variant="caption" color="secondary" weight="700">
              {item.date}
            </AppText>
          </View>

          <AppText variant="h3" weight="700" style={{ marginTop: spacing.sm }}>
            {item.title}
          </AppText>

          <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.md }]} />

          {/* Time & Logistics */}
          <DetailRow icon="clock" label="Target Arrival" value={`${item.time} (Est: ${item.estimatedDuration})`} />
          <DetailRow icon="navigation" label="Transit Distance" value={`${item.distanceKm} km (~${item.travelTimeMins} mins)`} />
          <DetailRow icon="briefcase" label="Linked Job Order" value={item.jobId} />
          <DetailRow icon="map-pin" label="Facility Address" value={item.address} />
        </View>

        {/* Route Preview Mini Card */}
        <View
          style={[
            styles.routeCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginTop: spacing.md,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <View style={styles.routeHeader}>
            <Icon name="map" size={20} color={colors.secondary} />
            <AppText variant="h4" weight="700" style={{ marginLeft: 8 }}>
              Navigation Route
            </AppText>
          </View>

          <AppText variant="bodySmall" color="secondary" style={{ marginTop: 6, marginBottom: spacing.md }}>
            Calculated fastest route from North Zone Tech Hub via NH-48.
          </AppText>

          <AppButton
            title="Open Interactive Route Map"
            variant="outline"
            size="md"
            leftIcon="navigation"
            fullWidth
            onPress={() => navigation.navigate('JobRouteScreen', { scheduleId: item.id })}
          />
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.borderSubtle,
            paddingBottom: Math.max(insets.bottom, 14),
            paddingHorizontal: spacing.lg,
            paddingTop: 12,
            ...shadows.md,
          },
        ]}
      >
        <AppButton
          title="View Job Details"
          variant="primary"
          size="lg"
          leftIcon="briefcase"
          fullWidth
          onPress={() => navigation.navigate('JobDetailsScreen', { jobId: item.jobId })}
        />
      </View>
    </View>
  );
};

const DetailRow = ({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.detailRow}>
      <Icon name={icon} size={16} color={colors.secondary} />
      <View style={{ marginLeft: 10, flex: 1 }}>
        <AppText variant="caption" color="secondary">
          {label}
        </AppText>
        <AppText variant="bodySmall" weight="600" style={{ marginTop: 1 }}>
          {value}
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  card: {
    width: '100%',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  divider: {
    height: 1,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 6,
  },
  routeCard: {
    width: '100%',
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
  },
});

export default ScheduleDetailsScreen;
