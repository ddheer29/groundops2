import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';

export const CompletionSummaryScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById } = useJobs();

  const jobId = route.params?.jobId || 'JOB-2026-002';
  const duration = route.params?.duration || '1 hr 45 mins';
  const job = getJobById(jobId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.xl,
            paddingBottom: insets.bottom + spacing.xl,
            paddingHorizontal: spacing.lg,
          },
        ]}
      >
        <View style={styles.successHeader}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: colors.successLight,
                borderRadius: borderRadius.round,
              },
            ]}
          >
            <Icon name="check-circle" size={48} color={colors.success} strokeWidth={2.5} />
          </View>

          <AppText variant="h1" weight="800" align="center" style={{ marginTop: spacing.md }}>
            Job Completed!
          </AppText>
          <AppText variant="bodySmall" color="secondary" align="center" style={{ marginTop: 4 }}>
            Work order has been successfully closed and signed off.
          </AppText>
        </View>

        {/* Summary Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginTop: spacing.xl,
              ...shadows.sm,
            },
          ]}
        >
          <View style={styles.rowItem}>
            <AppText variant="caption" color="secondary">
              Work Order ID:
            </AppText>
            <AppText variant="bodySmall" weight="700" style={{ color: colors.secondary }}>
              {jobId}
            </AppText>
          </View>

          <View style={styles.rowItem}>
            <AppText variant="caption" color="secondary">
              Total Duration:
            </AppText>
            <AppText variant="bodySmall" weight="700">
              {duration}
            </AppText>
          </View>

          <View style={styles.rowItem}>
            <AppText variant="caption" color="secondary">
              Equipment Serviced:
            </AppText>
            <AppText variant="bodySmall" weight="700">
              {job?.equipmentName || 'Pump P-101'}
            </AppText>
          </View>

          <View style={styles.rowItem}>
            <AppText variant="caption" color="secondary">
              Sign-off Representative:
            </AppText>
            <AppText variant="bodySmall" weight="700">
              {job?.representativeName || 'Rajiv Sharma'}
            </AppText>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.md }]} />

          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 4 }}>
            WORK SUMMARY
          </AppText>
          <AppText variant="bodySmall" color="primary" style={{ lineHeight: 20 }}>
            {job?.completionNotes || 'All preventive maintenance checks, fluid replenishments, and electrical tests verified.'}
          </AppText>
        </View>

        {/* Action Buttons */}
        <View style={{ marginTop: spacing.xl }}>
          <AppButton
            title="View Official Service Report"
            variant="primary"
            size="lg"
            leftIcon="file-text"
            fullWidth
            onPress={() => navigation.navigate('ServiceReportScreen', { jobId })}
            style={{ marginBottom: spacing.sm }}
          />

          <AppButton
            title="Return to Dashboard"
            variant="ghost"
            size="md"
            fullWidth
            onPress={() => navigation.navigate('Home')}
          />
        </View>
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
    justifyContent: 'center',
  },
  successHeader: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
  },
  rowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  divider: {
    height: 1,
  },
});

export default CompletionSummaryScreen;
