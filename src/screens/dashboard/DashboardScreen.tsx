import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobsContext';
import { useNotifications } from '../../context/NotificationsContext';
import { mockActivities } from '../../data/activities';
import AppText from '../../components/common/AppText';
import AppAvatar from '../../components/common/AppAvatar';
import Icon, { IconName } from '../../components/common/Icon';
import StatCard from '../../components/cards/StatCard';
import JobCard from '../../components/cards/JobCard';
import SectionHeader from '../../components/common/SectionHeader';
import TimelineItem from '../../components/cards/TimelineItem';

export const DashboardScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { jobs, stats } = useJobs();
  const { unreadCount } = useNotifications();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  // Priority jobs (critical or high that are not completed)
  const priorityJobs = jobs.filter(
    j => (j.priority === 'critical' || j.priority === 'high') && j.status !== 'completed'
  );

  // Upcoming scheduled jobs for today/tomorrow
  const upcomingJobs = jobs
    .filter(j => j.status === 'assigned' || j.status === 'accepted')
    .slice(0, 3);

  // Recent activities (top 3)
  const recentActivities = mockActivities.slice(0, 3);

  const handleStatPress = (filterStatus?: string) => {
    navigation.navigate('Jobs', { filterStatus });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header Bar */}
      <View
        style={[
          styles.headerBar,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.borderSubtle,
            paddingTop: Math.max(insets.top, 12),
            paddingBottom: 14,
            paddingHorizontal: spacing.xl,
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileRow}
        >
          <AppAvatar
            name={user?.name || 'Alex Morgan'}
            url={user?.avatarUrl}
            size={46}
            showBadge
          />
          <View style={{ marginLeft: 12 }}>
            <AppText variant="caption" color="secondary" weight="600">
              ID: {user?.employeeId || 'TECH-1042'}
            </AppText>
            <AppText variant="h3" weight="700" numberOfLines={1}>
              {user?.name || 'Alex Morgan'}
            </AppText>
            <AppText variant="caption" color="tertiary" numberOfLines={1}>
              {user?.designation || 'Senior Field Technician'}
            </AppText>
          </View>
        </TouchableOpacity>

        <View style={styles.headerRightActions}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('NotificationCentreScreen')}
            style={[
              styles.iconBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
              },
            ]}
          >
            <Icon name="bell" size={20} color={colors.textPrimary} />
            {unreadCount > 0 && (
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
                  {unreadCount}
                </AppText>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.lg,
            paddingBottom: insets.bottom + 90, // safe bottom spacing for floating tab bar
          },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.secondary}
            colors={[colors.secondary]}
          />
        }
      >
        {/* Today's Job Statistics */}
        <View style={{ marginBottom: spacing.xl }}>
          <SectionHeader
            title="Today's Jobs"
            badge="08 Nov"
            actionText="View All"
            onActionPress={() => navigation.navigate('Jobs')}
          />

          <View style={styles.statsGrid}>
            <StatCard
              title="Total"
              count={stats.total}
              icon="briefcase"
              color={colors.primary}
              onPress={() => handleStatPress('all')}
              style={{ marginRight: spacing.sm }}
            />
            <StatCard
              title="Completed"
              count={stats.completed}
              icon="check-circle"
              color={colors.success}
              onPress={() => handleStatPress('completed')}
              style={{ marginRight: spacing.sm }}
            />
            <StatCard
              title="In Progress"
              count={stats.inProgress}
              icon="clock"
              color={colors.warning}
              onPress={() => handleStatPress('in_progress')}
              style={{ marginRight: spacing.sm }}
            />
            <StatCard
              title="Pending"
              count={stats.pending}
              icon="alert-circle"
              color={colors.info}
              onPress={() => handleStatPress('assigned')}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ marginBottom: spacing.xl }}>
          <AppText
            variant="caption"
            color="secondary"
            weight="700"
            style={{ marginBottom: spacing.sm, letterSpacing: 0.8 }}
          >
            QUICK ACTIONS
          </AppText>

          <View style={styles.quickActionsRow}>
            <QuickActionButton
              title="Scan QR"
              icon="qr-code"
              color="#2563EB"
              onPress={() => navigation.navigate('QRScannerScreen')}
            />
            <QuickActionButton
              title="View Jobs"
              icon="briefcase"
              color="#0D9488"
              onPress={() => navigation.navigate('Jobs')}
            />
            <QuickActionButton
              title="Schedule"
              icon="calendar"
              color="#D97706"
              onPress={() => navigation.navigate('Schedule')}
            />
            <QuickActionButton
              title="Sync Centre"
              icon="refresh-cw"
              color="#7C3AED"
              onPress={() => navigation.navigate('SyncCentreScreen')}
            />
          </View>
        </View>

        {/* Priority Jobs */}
        {priorityJobs.length > 0 && (
          <View style={{ marginBottom: spacing.xl }}>
            <SectionHeader
              title="Priority Jobs"
              badge={priorityJobs.length}
              actionText="View"
              onActionPress={() => navigation.navigate('Jobs')}
            />
            {priorityJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onPress={() => navigation.navigate('JobDetailsScreen', { jobId: job.id })}
              />
            ))}
          </View>
        )}

        {/* Upcoming Scheduled Work */}
        <View style={{ marginBottom: spacing.xl }}>
          <SectionHeader
            title="Upcoming Maintenance"
            actionText="Calendar"
            onActionPress={() => navigation.navigate('Schedule')}
          />
          {upcomingJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onPress={() => navigation.navigate('JobDetailsScreen', { jobId: job.id })}
            />
          ))}
        </View>

        {/* Weekly Performance Overview */}
        <View
          style={[
            styles.performanceCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginBottom: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              ...shadows.sm,
            },
          ]}
        >
          <View style={styles.perfHeader}>
            <View>
              <AppText variant="h4" weight="700">
                Weekly Technician Performance
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                18 Completed • 98.4% SLA Compliance
              </AppText>
            </View>
            <View
              style={[
                styles.slaBadge,
                {
                  backgroundColor: colors.successLight,
                  borderRadius: borderRadius.sm,
                },
              ]}
            >
              <AppText
                variant="caption"
                weight="700"
                style={{ color: colors.success }}
              >
                OPTIMAL
              </AppText>
            </View>
          </View>

          {/* Simple Metric Bars */}
          <View style={{ marginTop: spacing.md }}>
            <MetricBar label="Preventive Maintenance" value="12/12 Completed" percent={100} color={colors.success} />
            <MetricBar label="Emergency Response SLA" value="2.1 hr Avg (Target < 3h)" percent={85} color={colors.secondary} />
            <MetricBar label="Customer First-Time Fix" value="94.2% Rating" percent={94} color={colors.accent} />
          </View>
        </View>

        {/* Recent Activity Timeline */}
        <View style={{ marginBottom: spacing.md }}>
          <SectionHeader
            title="Recent Activity"
            actionText="View History"
            onActionPress={() => navigation.navigate('ActivityHistoryScreen')}
          />
          {recentActivities.map((act, index) => (
            <TimelineItem
              key={act.id}
              title={act.title}
              description={act.description}
              timestamp={act.timestamp}
              badge={act.badge}
              isLast={index === recentActivities.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

interface QuickActionProps {
  title: string;
  icon: IconName;
  color: string;
  onPress: () => void;
}

const QuickActionButton: React.FC<QuickActionProps> = ({ title, icon, color, onPress }) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.quickBtn,
        {
          backgroundColor: colors.surface,
          borderRadius: borderRadius.lg,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
        },
      ]}
    >
      <View
        style={[
          styles.quickIconCircle,
          {
            backgroundColor: color + '15',
            borderRadius: borderRadius.md,
          },
        ]}
      >
        <Icon name={icon} size={22} color={color} />
      </View>
      <AppText
        variant="caption"
        weight="600"
        align="center"
        style={{ marginTop: spacing.xs }}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

const MetricBar = ({
  label,
  value,
  percent,
  color,
}: {
  label: string;
  value: string;
  percent: number;
  color: string;
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <View style={{ marginBottom: spacing.sm }}>
      <View style={styles.metricLabelRow}>
        <AppText variant="caption" color="secondary" weight="500">
          {label}
        </AppText>
        <AppText variant="caption" weight="700">
          {value}
        </AppText>
      </View>
      <View
        style={[
          styles.metricTrack,
          {
            backgroundColor: colors.surfaceSubtle,
            borderRadius: borderRadius.round,
          },
        ]}
      >
        <View
          style={[
            styles.metricFill,
            {
              width: `${percent}%`,
              backgroundColor: color,
              borderRadius: borderRadius.round,
            },
          ]}
        />
      </View>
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
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  scrollContent: {
    flexGrow: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickBtn: {
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 12,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickIconCircle: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  performanceCard: {},
  perfHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slaBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  metricLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  metricTrack: {
    height: 6,
    width: '100%',
    overflow: 'hidden',
  },
  metricFill: {
    height: '100%',
  },
});

export default DashboardScreen;
