import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import ProgressBar from '../../components/common/ProgressBar';
import ChecklistItem from '../../components/cards/ChecklistItem';
import TimelineItem from '../../components/cards/TimelineItem';
import Icon from '../../components/common/Icon';
import EmptyState from '../../components/common/EmptyState';

type DetailTab = 'overview' | 'equipment' | 'checklist' | 'activity';

export const JobDetailsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, acceptJob, rejectJob, startJob, pauseJob, resumeJob, toggleChecklistItem } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  if (!job) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScreenHeader title="Job Details" showBack />
        <EmptyState
          icon="alert-circle"
          title="Job Not Found"
          description={`Work order ${jobId} does not exist or has been archived.`}
          actionTitle="Back to Jobs"
          onActionPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  // Checklist calculations
  const totalChecklist = job.checklist.length;
  const completedChecklist = job.checklist.filter(c => c.completed).length;
  const pendingChecklist = totalChecklist - completedChecklist;
  const progressPercent = totalChecklist > 0 ? (completedChecklist / totalChecklist) * 100 : 0;

  const handleAccept = () => {
    acceptJob(job.id);
  };

  const handleReject = () => {
    Alert.alert(
      'Decline Work Order',
      'Are you sure you want to decline this job? Operations dispatch will be notified.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline Job',
          style: 'destructive',
          onPress: () => {
            rejectJob(job.id, 'Declined by technician schedule conflict');
          },
        },
      ]
    );
  };

  const handleStart = () => {
    startJob(job.id);
    navigation.navigate('JobExecutionScreen', { jobId: job.id });
  };

  const handleContinue = () => {
    navigation.navigate('JobExecutionScreen', { jobId: job.id });
  };

  const handlePause = () => {
    pauseJob(job.id, 'Technician paused work');
  };

  const handleResume = () => {
    resumeJob(job.id);
    navigation.navigate('JobExecutionScreen', { jobId: job.id });
  };

  const handleCompleteFlow = () => {
    navigation.navigate('JobCompletionScreen', { jobId: job.id });
  };

  const handleNavigateMap = () => {
    // Find matching schedule or fallback
    navigation.navigate('JobRouteScreen', { scheduleId: 'SCH-03' });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={job.id}
        subtitle={job.equipmentName}
        showBack
        rightIcon="share-2"
        onRightPress={() => {
          Alert.alert('Job Shared', `Job details for ${job.id} shared with central team.`);
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: insets.bottom + 90,
          },
        ]}
      >
        {/* Top Summary Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              ...shadows.sm,
            },
          ]}
        >
          <View style={styles.badgeRow}>
            <PriorityBadge priority={job.priority} size="md" />
            <StatusBadge status={job.status} size="md" />
          </View>

          <AppText variant="h3" weight="700" style={{ marginTop: spacing.sm }}>
            {job.title}
          </AppText>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Icon name="calendar" size={14} color={colors.textTertiary} />
              <AppText variant="caption" color="secondary" style={{ marginLeft: 4 }}>
                {job.scheduledDate} • {job.scheduledTime}
              </AppText>
            </View>

            <View style={[styles.metaItem, { marginLeft: spacing.md }]}>
              <Icon name="clock" size={14} color={colors.textTertiary} />
              <AppText variant="caption" color="secondary" style={{ marginLeft: 4 }}>
                Est: {job.estimatedDuration}
              </AppText>
            </View>
          </View>
        </View>

        {/* 4 Tabs Selector */}
        <View
          style={[
            styles.tabsContainer,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.lg,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginVertical: spacing.md,
            },
          ]}
        >
          <TabButton
            title="Overview"
            isActive={activeTab === 'overview'}
            onPress={() => setActiveTab('overview')}
          />
          <TabButton
            title="Equipment"
            isActive={activeTab === 'equipment'}
            onPress={() => setActiveTab('equipment')}
          />
          <TabButton
            title={`Checklist (${completedChecklist}/${totalChecklist})`}
            isActive={activeTab === 'checklist'}
            onPress={() => setActiveTab('checklist')}
          />
          <TabButton
            title="Activity"
            isActive={activeTab === 'activity'}
            onPress={() => setActiveTab('activity')}
          />
        </View>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <View>
            <View
              style={[
                styles.sectionCard,
                {
                  backgroundColor: colors.surface,
                  borderRadius: borderRadius.xl,
                  padding: spacing.lg,
                  marginBottom: spacing.md,
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                },
              ]}
            >
              <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 6 }}>
                JOB DESCRIPTION
              </AppText>
              <AppText variant="bodyMedium" style={{ lineHeight: 22 }}>
                {job.description}
              </AppText>

              {job.specialInstructions && (
                <View
                  style={[
                    styles.specialBox,
                    {
                      backgroundColor: colors.warningLight,
                      borderRadius: borderRadius.md,
                      padding: spacing.md,
                      marginTop: spacing.md,
                    },
                  ]}
                >
                  <Icon name="alert-circle" size={16} color={colors.warning} />
                  <View style={{ marginLeft: 8, flex: 1 }}>
                    <AppText variant="caption" weight="700" style={{ color: colors.warning }}>
                      SPECIAL ACCESS INSTRUCTIONS
                    </AppText>
                    <AppText variant="bodySmall" style={{ color: colors.textPrimary, marginTop: 2 }}>
                      {job.specialInstructions}
                    </AppText>
                  </View>
                </View>
              )}
            </View>

            <View
              style={[
                styles.sectionCard,
                {
                  backgroundColor: colors.surface,
                  borderRadius: borderRadius.xl,
                  padding: spacing.lg,
                  marginBottom: spacing.md,
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                },
              ]}
            >
              <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 8 }}>
                SITE LOCATION & CONTACT
              </AppText>

              <View style={styles.siteRow}>
                <Icon name="map-pin" size={18} color={colors.secondary} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <AppText variant="bodyMedium" weight="600">
                    {job.location}
                  </AppText>
                  <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2 }}>
                    {job.address}
                  </AppText>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={handleNavigateMap}
                  style={[
                    styles.navBtn,
                    {
                      backgroundColor: colors.secondary + '15',
                      borderRadius: borderRadius.md,
                    },
                  ]}
                >
                  <Icon name="navigation" size={16} color={colors.secondary} />
                  <AppText variant="caption" weight="700" style={{ color: colors.secondary, marginLeft: 4 }}>
                    Route
                  </AppText>
                </TouchableOpacity>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.md }]} />

              <View style={styles.contactRow}>
                <Icon name="user" size={18} color={colors.textSecondary} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <AppText variant="bodyMedium" weight="600">
                    {job.contactPerson}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    {job.contactPhone}
                  </AppText>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => Alert.alert('Dial Contact', `Calling ${job.contactPhone}...`)}
                  style={[
                    styles.phoneBtn,
                    {
                      backgroundColor: colors.successLight,
                      borderRadius: borderRadius.round,
                    },
                  ]}
                >
                  <Icon name="phone" size={16} color={colors.success} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Tab 2: Equipment */}
        {activeTab === 'equipment' && (
          <View
            style={[
              styles.sectionCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.lg,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <View style={styles.eqHeader}>
              <View
                style={[
                  styles.eqIconCircle,
                  {
                    backgroundColor: colors.secondary + '15',
                    borderRadius: borderRadius.lg,
                  },
                ]}
              >
                <Icon name="wrench" size={24} color={colors.secondary} />
              </View>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <AppText variant="caption" color="secondary" weight="700">
                  ASSET IDENTIFIER: {job.equipmentId}
                </AppText>
                <AppText variant="h3" weight="700">
                  {job.equipmentName}
                </AppText>
              </View>
            </View>

            <View style={{ marginTop: spacing.md }}>
              <SpecRow label="Equipment Model" value={job.equipmentModel} />
              <SpecRow label="Serial Number" value={job.equipmentSerial} />
              <SpecRow label="Primary Location" value={job.location} />
            </View>

            <AppButton
              title="View Equipment Profile & History"
              onPress={() => navigation.navigate('AssetDetailsScreen', { assetId: job.equipmentId })}
              variant="outline"
              size="md"
              leftIcon="external-link"
              fullWidth
              style={{ marginTop: spacing.lg }}
            />
          </View>
        )}

        {/* Tab 3: Checklist */}
        {activeTab === 'checklist' && (
          <View>
            <View
              style={[
                styles.checklistStatsCard,
                {
                  backgroundColor: colors.surface,
                  borderRadius: borderRadius.xl,
                  padding: spacing.lg,
                  marginBottom: spacing.md,
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                },
              ]}
            >
              <View style={styles.checklistStatsRow}>
                <View>
                  <AppText variant="h3" weight="700">
                    Task Progress
                  </AppText>
                  <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                    {completedChecklist} of {totalChecklist} completed ({pendingChecklist} remaining)
                  </AppText>
                </View>
                <AppText variant="h2" weight="800" style={{ color: colors.secondary }}>
                  {Math.round(progressPercent)}%
                </AppText>
              </View>
              <ProgressBar progress={progressPercent} height={8} style={{ marginTop: spacing.md }} />
            </View>

            {job.checklist.map(item => (
              <ChecklistItem
                key={item.id}
                item={item}
                onToggle={() => toggleChecklistItem(job.id, item.id)}
                onAddNote={() => navigation.navigate('AddNotesScreen', { jobId: job.id })}
              />
            ))}

            <AppButton
              title="Open Execution View"
              onPress={() => navigation.navigate('JobChecklistScreen', { jobId: job.id })}
              variant="secondary"
              size="md"
              fullWidth
              style={{ marginTop: spacing.sm }}
            />
          </View>
        )}

        {/* Tab 4: Activity */}
        {activeTab === 'activity' && (
          <View>
            {job.activities.map((act, index) => (
              <TimelineItem
                key={act.id}
                title={act.type.replace('_', ' ').toUpperCase()}
                description={act.description}
                timestamp={act.timestamp}
                technicianName={act.technicianName}
                isLast={index === job.activities.length - 1}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Contextual Action Bar at Bottom */}
      <View
        style={[
          styles.bottomActionBar,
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
        {job.status === 'assigned' && (
          <View style={styles.actionRow}>
            <AppButton
              title="Decline"
              variant="outline"
              size="md"
              onPress={handleReject}
              style={{ flex: 1, marginRight: spacing.sm }}
            />
            <AppButton
              title="Accept Work Order"
              variant="primary"
              size="md"
              leftIcon="check"
              onPress={handleAccept}
              style={{ flex: 2 }}
            />
          </View>
        )}

        {job.status === 'accepted' && (
          <View style={styles.actionRow}>
            <AppButton
              title="Navigate Site"
              variant="outline"
              size="md"
              leftIcon="navigation"
              onPress={handleNavigateMap}
              style={{ flex: 1, marginRight: spacing.sm }}
            />
            <AppButton
              title="Start Maintenance"
              variant="primary"
              size="md"
              leftIcon="play"
              onPress={handleStart}
              style={{ flex: 2 }}
            />
          </View>
        )}

        {job.status === 'in_progress' && (
          <View style={styles.actionRow}>
            <AppButton
              title="Pause"
              variant="outline"
              size="md"
              leftIcon="pause"
              onPress={handlePause}
              style={{ flex: 1, marginRight: spacing.sm }}
            />
            <AppButton
              title="Continue Work"
              variant="secondary"
              size="md"
              onPress={handleContinue}
              style={{ flex: 1.5, marginRight: spacing.sm }}
            />
            <AppButton
              title="Complete"
              variant="success"
              size="md"
              leftIcon="check-circle"
              onPress={handleCompleteFlow}
              style={{ flex: 1.5 }}
            />
          </View>
        )}

        {job.status === 'on_hold' && (
          <View style={styles.actionRow}>
            <AppButton
              title="Resume Work Order"
              variant="primary"
              size="lg"
              leftIcon="play"
              fullWidth
              onPress={handleResume}
            />
          </View>
        )}

        {job.status === 'completed' && (
          <View style={styles.actionRow}>
            <AppButton
              title="View Official Service Report"
              variant="primary"
              size="lg"
              leftIcon="file-text"
              fullWidth
              onPress={() => navigation.navigate('ServiceReportScreen', { jobId: job.id })}
            />
          </View>
        )}

        {job.status === 'cancelled' && (
          <View style={styles.cancelledBanner}>
            <Icon name="alert-triangle" size={16} color={colors.danger} />
            <AppText variant="bodySmall" style={{ color: colors.danger, marginLeft: 8, fontWeight: '600' }}>
              This work order has been cancelled.
            </AppText>
          </View>
        )}
      </View>
    </View>
  );
};

const TabButton = ({
  title,
  isActive,
  onPress,
}: {
  title: string;
  isActive: boolean;
  onPress: () => void;
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.tabBtn,
        {
          backgroundColor: isActive ? colors.primary : 'transparent',
          borderRadius: borderRadius.md,
          paddingVertical: spacing.xs,
          paddingHorizontal: spacing.sm,
        },
      ]}
    >
      <AppText
        variant="caption"
        weight={isActive ? '700' : '600'}
        style={{
          color: isActive ? colors.textInverse : colors.textSecondary,
        }}
        numberOfLines={1}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

const SpecRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <View style={styles.specRow}>
      <AppText variant="caption" color="secondary">
        {label}
      </AppText>
      <AppText variant="bodySmall" weight="600">
        {value}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    padding: 4,
    justifyContent: 'space-between',
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionCard: {
    width: '100%',
  },
  specialBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  siteRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  divider: {
    height: 1,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eqIconCircle: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  checklistStatsCard: {
    width: '100%',
  },
  checklistStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cancelledBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
});

export default JobDetailsScreen;
