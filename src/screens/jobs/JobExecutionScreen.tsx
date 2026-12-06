import React, { useState, useEffect } from 'react';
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
import ProgressBar from '../../components/common/ProgressBar';
import Icon, { IconName } from '../../components/common/Icon';
import ChecklistItem from '../../components/cards/ChecklistItem';

export const JobExecutionScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, pauseJob, toggleChecklistItem } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  // Active Elapsed Timer Simulation
  const [secondsElapsed, setSecondsElapsed] = useState(4520); // starts around 1h 15m for demo realism
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval: any = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!job) {
    return null;
  }

  const completedCount = job.checklist.filter(c => c.completed).length;
  const totalCount = job.checklist.length;
  const percent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const handlePause = () => {
    setIsRunning(false);
    pauseJob(job.id, 'Technician paused work');
    Alert.alert('Work Paused', 'Elapsed timer paused. You can resume at any time.');
  };

  const handleComplete = () => {
    navigation.navigate('JobCompletionScreen', { jobId: job.id });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Live Job Execution"
        subtitle={`${job.id} • ${job.equipmentName}`}
        showBack
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + 90,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Timer & Status Banner */}
        <View
          style={[
            styles.timerCard,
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
          <View style={styles.timerTop}>
            <View style={styles.liveIndicator}>
              <View style={[styles.pulseDot, { backgroundColor: colors.success }]} />
              <AppText variant="caption" weight="700" style={{ color: colors.success }}>
                ACTIVE EXECUTION
              </AppText>
            </View>

            <AppText variant="caption" color="secondary">
              Started: {job.startedAt || '11:15 AM'}
            </AppText>
          </View>

          <View style={styles.timerCenter}>
            <AppText
              variant="h1"
              weight="800"
              style={{
                fontSize: 42,
                color: colors.primary,
                letterSpacing: 2,
                fontVariant: ['tabular-nums'],
              }}
            >
              {formatTimer(secondsElapsed)}
            </AppText>
            <AppText variant="caption" color="secondary">
              Target Duration: {job.estimatedDuration}
            </AppText>
          </View>

          <ProgressBar progress={percent} height={8} showLabel style={{ marginTop: spacing.md }} />
        </View>

        {/* 4 Execution Quick Actions */}
        <AppText
          variant="caption"
          color="secondary"
          weight="700"
          style={{ marginTop: spacing.lg, marginBottom: spacing.sm, letterSpacing: 0.8 }}
        >
          WORK RECORDING TOOLS
        </AppText>

        <View style={styles.toolsGrid}>
          <ToolCard
            title="Add Notes"
            subtitle={`${job.notes.length} Logged`}
            icon="edit-3"
            color="#2563EB"
            onPress={() => navigation.navigate('AddNotesScreen', { jobId: job.id })}
          />
          <ToolCard
            title="Add Materials"
            subtitle={`${job.materials.length} Parts`}
            icon="wrench"
            color="#0D9488"
            onPress={() => navigation.navigate('AddMaterialsScreen', { jobId: job.id })}
          />
          <ToolCard
            title="Attachments"
            subtitle={`${job.attachments.length} Photos`}
            icon="camera"
            color="#D97706"
            onPress={() => navigation.navigate('AddAttachmentsScreen', { jobId: job.id })}
          />
          <ToolCard
            title="Report Issue"
            subtitle="Flag Hazard"
            icon="alert-triangle"
            color="#DC2626"
            onPress={() =>
              navigation.navigate('ReportIssueScreen', {
                assetId: job.equipmentId,
                equipmentName: job.equipmentName,
              })
            }
          />
        </View>

        {/* Active Checklist Section */}
        <View style={{ marginTop: spacing.lg }}>
          <View style={styles.sectionHeaderRow}>
            <AppText variant="h3" weight="700">
              Work Checklist
            </AppText>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('JobChecklistScreen', { jobId: job.id })}
            >
              <AppText variant="caption" color="brand" weight="700">
                Full View
              </AppText>
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: spacing.sm }}>
            {job.checklist.map(item => (
              <ChecklistItem
                key={item.id}
                item={item}
                onToggle={() => toggleChecklistItem(job.id, item.id)}
                onAddNote={() => navigation.navigate('AddNotesScreen', { jobId: job.id })}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Completion Bar */}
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
          title={isRunning ? 'Pause Work' : 'Resume Work'}
          variant="outline"
          size="md"
          leftIcon={isRunning ? 'pause' : 'play'}
          onPress={isRunning ? handlePause : () => setIsRunning(true)}
          style={{ flex: 1, marginRight: spacing.sm }}
        />
        <AppButton
          title="Complete Job"
          variant="success"
          size="md"
          leftIcon="check-circle"
          onPress={handleComplete}
          style={{ flex: 2 }}
        />
      </View>
    </View>
  );
};

const ToolCard = ({
  title,
  subtitle,
  icon,
  color,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: IconName;
  color: string;
  onPress: () => void;
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.toolCard,
        {
          backgroundColor: colors.surface,
          borderRadius: borderRadius.lg,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
          padding: spacing.md,
        },
      ]}
    >
      <View
        style={[
          styles.toolIconCircle,
          {
            backgroundColor: color + '15',
            borderRadius: borderRadius.md,
          },
        ]}
      >
        <Icon name={icon} size={22} color={color} />
      </View>
      <AppText variant="bodySmall" weight="700" style={{ marginTop: spacing.xs }}>
        {title}
      </AppText>
      <AppText variant="caption" color="secondary">
        {subtitle}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  timerCard: {
    width: '100%',
  },
  timerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  timerCenter: {
    alignItems: 'center',
    marginVertical: 14,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolCard: {
    width: '48.5%',
    marginBottom: 10,
  },
  toolIconCircle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
  },
});

export default JobExecutionScreen;
