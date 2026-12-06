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
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const JobCompletionScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, completeJob } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  const [workSummary, setWorkSummary] = useState(
    'Successfully completed full inspection and component overhaul. Tested system under operating load with zero leakages detected.'
  );
  const [repName, setRepName] = useState(job?.contactPerson || 'Rajiv Sharma');
  const [signatureCaptured, setSignatureCaptured] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!job) return null;

  const totalChecklist = job.checklist.length;
  const completedChecklist = job.checklist.filter(c => c.completed).length;

  const handleFinish = async () => {
    if (!repName.trim()) {
      Alert.alert('Required Field', 'Please enter authorized representative name.');
      return;
    }
    if (!signatureCaptured) {
      Alert.alert('Signature Required', 'Please tap the sign box to record customer signature.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 800));
    setLoading(false);

    completeJob(job.id, {
      workSummary,
      representativeName: repName,
      customerSignature: repName,
      duration: job.actualDuration || '1 hr 45 mins',
    });

    navigation.replace('CompletionSummaryScreen', {
      jobId: job.id,
      duration: job.actualDuration || '1 hr 45 mins',
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Job Sign-off & Completion" subtitle={job.id} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        {/* Checklist & Material Summary */}
        <View
          style={[
            styles.reviewCard,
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
          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 6 }}>
            PRE-SIGN OFF VERIFICATION
          </AppText>

          <View style={styles.metricRow}>
            <View style={styles.metricItem}>
              <Icon name="check-circle" size={18} color={colors.success} />
              <AppText variant="bodySmall" weight="700" style={{ marginLeft: 6 }}>
                Checklist: {completedChecklist}/{totalChecklist} Done
              </AppText>
            </View>

            <View style={styles.metricItem}>
              <Icon name="wrench" size={18} color={colors.secondary} />
              <AppText variant="bodySmall" weight="700" style={{ marginLeft: 6 }}>
                Materials: {job.materials.length} Items Used
              </AppText>
            </View>
          </View>
        </View>

        {/* Work Summary Input */}
        <AppInput
          label="Comprehensive Work Summary"
          placeholder="Detailed record of repairs, part replacements and adjustments..."
          value={workSummary}
          onChangeText={setWorkSummary}
          multiline
          numberOfLines={4}
        />

        {/* Customer Signoff Section */}
        <View
          style={[
            styles.signCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginTop: spacing.md,
            },
          ]}
        >
          <AppText variant="h3" weight="700">
            Authorised Client Sign-off
          </AppText>
          <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2, marginBottom: spacing.md }}>
            Verify service satisfaction with site representative
          </AppText>

          <AppInput
            label="Representative Full Name"
            placeholder="e.g. Rajiv Sharma"
            value={repName}
            onChangeText={setRepName}
            leftIcon="user"
          />

          <AppText variant="caption" color="secondary" weight="600" style={{ marginBottom: 6 }}>
            Client Digital Signature
          </AppText>

          {/* Interactive Signature Area */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSignatureCaptured(!signatureCaptured)}
            style={[
              styles.signatureBox,
              {
                backgroundColor: colors.surfaceSubtle,
                borderColor: signatureCaptured ? colors.success : colors.border,
                borderRadius: borderRadius.lg,
              },
            ]}
          >
            {signatureCaptured ? (
              <View style={styles.signatureCapturedView}>
                <AppText
                  variant="h2"
                  style={{
                    fontStyle: 'italic',
                    color: colors.primaryDark,
                    letterSpacing: 2,
                    fontFamily: 'serif',
                  }}
                >
                  {repName}
                </AppText>
                <View style={styles.signBadge}>
                  <Icon name="check" size={12} color="#16A34A" />
                  <AppText variant="caption" weight="700" style={{ color: '#16A34A', marginLeft: 4 }}>
                    VERIFIED SIGNATURE CAPTURED
                  </AppText>
                </View>
              </View>
            ) : (
              <View style={styles.signPrompt}>
                <Icon name="edit-3" size={24} color={colors.textTertiary} />
                <AppText variant="bodySmall" color="secondary" style={{ marginTop: 4 }}>
                  Tap here to capture client digital sign-off
                </AppText>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Final Submit Button */}
        <AppButton
          title="Finalize & Complete Work Order"
          onPress={handleFinish}
          variant="success"
          size="lg"
          leftIcon="check-circle"
          loading={loading}
          fullWidth
          style={{ marginTop: spacing.xl }}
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
  reviewCard: {
    width: '100%',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signCard: {
    width: '100%',
  },
  signatureBox: {
    height: 120,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signPrompt: {
    alignItems: 'center',
  },
  signatureCapturedView: {
    alignItems: 'center',
  },
  signBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
});

export default JobCompletionScreen;
