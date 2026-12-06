import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import ProgressBar from '../../components/common/ProgressBar';
import ChecklistItem from '../../components/cards/ChecklistItem';

export const JobChecklistScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, toggleChecklistItem } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  if (!job) return null;

  const total = job.checklist.length;
  const completed = job.checklist.filter(c => c.completed).length;
  const percent = total > 0 ? (completed / total) * 100 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Job Checklist"
        subtitle={`${completed} of ${total} Completed`}
        showBack
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginBottom: spacing.lg,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <View style={styles.topRow}>
            <View>
              <AppText variant="h3" weight="700">
                Inspection & Tasks
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                Mandatory items must be verified before sign-off
              </AppText>
            </View>
            <AppText variant="h2" weight="800" style={{ color: colors.secondary }}>
              {Math.round(percent)}%
            </AppText>
          </View>
          <ProgressBar progress={percent} height={8} style={{ marginTop: spacing.md }} />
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
          title="Return to Execution"
          onPress={() => navigation.goBack()}
          variant="secondary"
          size="lg"
          fullWidth
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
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
  summaryCard: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default JobChecklistScreen;
