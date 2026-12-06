import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockServiceReports } from '../../data/reports';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const ServiceReportScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const jobId = route.params?.jobId || 'JOB-2026-003';
  const report = mockServiceReports[jobId] || mockServiceReports['JOB-2026-003'];

  const handleDownload = () => {
    Alert.alert('Download Complete', `PDF report for ${jobId} saved to device downloads.`);
  };

  const handleShare = () => {
    Alert.alert('Share Report', `Report link copied to clipboard.`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Field Service Report"
        subtitle={report.reportId}
        showBack
        rightIcon="external-link"
        onRightPress={() => navigation.navigate('ReportPreviewScreen', { jobId })}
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
        {/* Document Sheet */}
        <View
          style={[
            styles.documentCard,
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
          {/* Header & Logo */}
          <View style={styles.docHeader}>
            <View>
              <AppText variant="h2" weight="800" style={{ color: colors.primary }}>
                GroundOps
              </AppText>
              <AppText variant="caption" color="secondary" weight="600">
                FIELD OPERATIONS MANAGEMENT
              </AppText>
            </View>

            <View style={styles.reportTag}>
              <AppText variant="caption" weight="700" style={{ color: colors.secondary }}>
                {report.reportId}
              </AppText>
              <AppText variant="caption" color="tertiary" style={{ fontSize: 10 }}>
                {report.generatedDate}
              </AppText>
            </View>
          </View>

          <View style={[styles.docDivider, { backgroundColor: colors.borderSubtle }]} />

          {/* Company & Technician 2-Col Box */}
          <View style={styles.twoColRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                SERVICE PROVIDER
              </AppText>
              <AppText variant="bodySmall" weight="700" style={{ marginTop: 2 }}>
                {report.company.name}
              </AppText>
              <AppText variant="caption" color="secondary">
                {report.company.phone} • {report.company.license}
              </AppText>
            </View>

            <View style={{ flex: 1, marginLeft: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                FIELD TECHNICIAN
              </AppText>
              <AppText variant="bodySmall" weight="700" style={{ marginTop: 2 }}>
                {report.technician.name}
              </AppText>
              <AppText variant="caption" color="secondary">
                ID: {report.technician.id} • {report.technician.designation}
              </AppText>
            </View>
          </View>

          <View style={[styles.docDivider, { backgroundColor: colors.borderSubtle }]} />

          {/* Customer & Equipment */}
          <View style={styles.twoColRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                CUSTOMER FACILITY
              </AppText>
              <AppText variant="bodySmall" weight="700" style={{ marginTop: 2 }}>
                {report.customer.name}
              </AppText>
              <AppText variant="caption" color="secondary">
                {report.customer.contactPerson} ({report.customer.phone})
              </AppText>
            </View>

            <View style={{ flex: 1, marginLeft: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                EQUIPMENT IDENTIFIER
              </AppText>
              <AppText variant="bodySmall" weight="700" style={{ marginTop: 2 }}>
                {report.equipment.name}
              </AppText>
              <AppText variant="caption" color="secondary">
                Model: {report.equipment.model} • SN: {report.equipment.serialNumber}
              </AppText>
            </View>
          </View>

          <View style={[styles.docDivider, { backgroundColor: colors.borderSubtle }]} />

          {/* Work Summary */}
          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 4 }}>
            DIAGNOSTIC & WORK PERFORMED
          </AppText>
          <AppText variant="bodySmall" style={{ lineHeight: 21 }}>
            {report.workSummary}
          </AppText>

          {/* Checklist Verified */}
          <AppText variant="caption" color="secondary" weight="700" style={{ marginTop: spacing.lg, marginBottom: 6 }}>
            CHECKLIST COMPLETION ({report.checklistSummary.completed}/{report.checklistSummary.total})
          </AppText>
          {report.checklistSummary.items.map((item, idx) => (
            <View key={idx} style={styles.checkItemRow}>
              <Icon name="check-circle" size={14} color={colors.success} />
              <AppText variant="caption" weight="600" style={{ marginLeft: 6, flex: 1 }}>
                {item.title}
              </AppText>
            </View>
          ))}

          {/* Materials Used */}
          {report.materialsUsed.length > 0 && (
            <View style={{ marginTop: spacing.lg }}>
              <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 6 }}>
                CONSUMABLES & SPARE PARTS
              </AppText>
              {report.materialsUsed.map((m, idx) => (
                <View key={idx} style={styles.matRow}>
                  <AppText variant="caption" weight="600">
                    • {m.name}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    {m.quantity} {m.unit}
                  </AppText>
                </View>
              ))}
            </View>
          )}

          {/* Signatures */}
          <View style={[styles.docDivider, { backgroundColor: colors.borderSubtle, marginTop: spacing.xl }]} />

          <View style={styles.twoColRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                TECHNICIAN SIGNATURE
              </AppText>
              <AppText variant="h3" style={styles.signatureScript}>
                Alex Morgan
              </AppText>
              <AppText variant="caption" color="tertiary">
                Digital ID: SEC-SIG-1042
              </AppText>
            </View>

            <View style={{ flex: 1, marginLeft: 8 }}>
              <AppText variant="caption" color="secondary" weight="700">
                CLIENT REPRESENTATIVE
              </AppText>
              <AppText variant="h3" style={styles.signatureScript}>
                {report.representativeSignatureName}
              </AppText>
              <AppText variant="caption" color="tertiary">
                Signed: {report.signatureDate}
              </AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Floating Bar */}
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
          title="Share"
          variant="outline"
          size="md"
          leftIcon="share-2"
          onPress={handleShare}
          style={{ flex: 1, marginRight: spacing.sm }}
        />
        <AppButton
          title="Download PDF"
          variant="primary"
          size="md"
          leftIcon="download"
          onPress={handleDownload}
          style={{ flex: 1.5, marginRight: spacing.sm }}
        />
        <AppButton
          title="Full Preview"
          variant="secondary"
          size="md"
          onPress={() => navigation.navigate('ReportPreviewScreen', { jobId })}
          style={{ flex: 1.5 }}
        />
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
  documentCard: {
    width: '100%',
  },
  docHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportTag: {
    alignItems: 'flex-end',
  },
  docDivider: {
    height: 1,
    marginVertical: 14,
  },
  twoColRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  checkItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  matRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  signatureScript: {
    fontStyle: 'italic',
    marginVertical: 6,
    fontFamily: 'serif',
    color: '#0F172A',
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

export default ServiceReportScreen;
