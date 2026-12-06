import React from 'react';
import { View, StyleSheet, ScrollView, Alert, Dimensions } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockServiceReports } from '../../data/reports';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';

const { width } = Dimensions.get('window');

export const ReportPreviewScreen = () => {
  const { spacing, borderRadius, shadows } = useTheme();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const jobId = route.params?.jobId || 'JOB-2026-003';
  const report = mockServiceReports[jobId] || mockServiceReports['JOB-2026-003'];

  return (
    <View style={[styles.container, { backgroundColor: '#1E293B' }]}>
      <ScreenHeader
        title="Document Preview"
        subtitle={`${report.reportId} (Page 1 of 1)`}
        showBack
        rightIcon="download"
        onRightPress={() => Alert.alert('Export Document', 'Saved PDF to device memory.')}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingVertical: spacing.xl,
            paddingHorizontal: spacing.md,
            paddingBottom: insets.bottom + 80,
          },
        ]}
      >
        {/* PDF Page Canvas Sheet */}
        <View style={[styles.pageCanvas, { borderRadius: borderRadius.md, ...shadows.lg }]}>
          <View style={styles.pageHeader}>
            <View>
              <AppText variant="h3" weight="800" style={{ color: '#172554' }}>
                GroundOps
              </AppText>
              <AppText variant="caption" style={{ color: '#64748B', fontSize: 10 }}>
                FIELD OPERATIONS SERVICE REPORT
              </AppText>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <AppText variant="caption" weight="700" style={{ color: '#2563EB' }}>
                {report.reportId}
              </AppText>
              <AppText variant="caption" style={{ color: '#94A3B8', fontSize: 9 }}>
                Date: {report.signatureDate}
              </AppText>
            </View>
          </View>

          <View style={styles.rule} />

          {/* Section: Equipment & Client */}
          <View style={styles.grid2}>
            <View style={{ flex: 1 }}>
              <AppText variant="caption" style={styles.metaLabel}>CLIENT FACILITY</AppText>
              <AppText variant="caption" weight="700" style={{ color: '#0F172A' }}>{report.customer.name}</AppText>
              <AppText variant="caption" style={{ color: '#475569', fontSize: 10 }}>{report.customer.address}</AppText>
              <AppText variant="caption" style={{ color: '#475569', fontSize: 10 }}>Attn: {report.customer.contactPerson}</AppText>
            </View>

            <View style={{ flex: 1, marginLeft: 10 }}>
              <AppText variant="caption" style={styles.metaLabel}>EQUIPMENT SPECIFICATION</AppText>
              <AppText variant="caption" weight="700" style={{ color: '#0F172A' }}>{report.equipment.name}</AppText>
              <AppText variant="caption" style={{ color: '#475569', fontSize: 10 }}>Model: {report.equipment.model}</AppText>
              <AppText variant="caption" style={{ color: '#475569', fontSize: 10 }}>Serial: {report.equipment.serialNumber}</AppText>
            </View>
          </View>

          <View style={styles.rule} />

          {/* Diagnostic Work Description */}
          <AppText variant="caption" style={styles.metaLabel}>SCOPE OF WORK & DIAGNOSTIC OBSERVATIONS</AppText>
          <AppText variant="caption" style={styles.bodyDoc}>
            {report.workSummary}
          </AppText>

          {/* Checklist table */}
          <AppText variant="caption" style={[styles.metaLabel, { marginTop: 14 }]}>CHECKLIST EXECUTION RESULTS</AppText>
          {report.checklistSummary.items.map((item, i) => (
            <View key={i} style={styles.docItemRow}>
              <AppText variant="caption" style={{ color: '#16A34A', fontWeight: '700', width: 20 }}>✓</AppText>
              <AppText variant="caption" style={{ color: '#1E293B', flex: 1, fontSize: 10 }}>{item.title}</AppText>
              <AppText variant="caption" style={{ color: '#16A34A', fontWeight: '700', fontSize: 9 }}>VERIFIED</AppText>
            </View>
          ))}

          {/* Materials */}
          {report.materialsUsed.length > 0 && (
            <View style={{ marginTop: 12 }}>
              <AppText variant="caption" style={styles.metaLabel}>MATERIALS REPLACED</AppText>
              {report.materialsUsed.map((m, i) => (
                <View key={i} style={styles.docItemRow}>
                  <AppText variant="caption" style={{ color: '#475569', flex: 1, fontSize: 10 }}>• {m.name}</AppText>
                  <AppText variant="caption" style={{ color: '#475569', fontSize: 10 }}>Qty: {m.quantity} {m.unit}</AppText>
                </View>
              ))}
            </View>
          )}

          <View style={[styles.rule, { marginTop: 20 }]} />

          {/* Signature Block */}
          <View style={styles.grid2}>
            <View style={{ flex: 1 }}>
              <AppText variant="caption" style={styles.metaLabel}>CERTIFIED TECHNICIAN</AppText>
              <AppText variant="bodyMedium" style={styles.signFont}>Alex Morgan</AppText>
              <AppText variant="caption" style={{ color: '#94A3B8', fontSize: 9 }}>Senior Field Technician</AppText>
            </View>

            <View style={{ flex: 1, marginLeft: 10 }}>
              <AppText variant="caption" style={styles.metaLabel}>CLIENT SIGN-OFF</AppText>
              <AppText variant="bodyMedium" style={styles.signFont}>{report.representativeSignatureName}</AppText>
              <AppText variant="caption" style={{ color: '#94A3B8', fontSize: 9 }}>Authorized Signatory</AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Controls */}
      <View style={[styles.floatingBar, { paddingBottom: insets.bottom + 12 }]}>
        <AppButton
          title="Share PDF"
          leftIcon="share-2"
          variant="outline"
          size="sm"
          onPress={() => Alert.alert('Share', 'Report exported.')}
          style={{ marginRight: 8, borderColor: '#475569' }}
          textStyle={{ color: '#FFFFFF' }}
        />
        <AppButton
          title="Download PDF Document"
          leftIcon="download"
          variant="primary"
          size="sm"
          onPress={() => Alert.alert('Saved', 'File downloaded to /Documents/GroundOps_Report.pdf')}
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
    alignItems: 'center',
  },
  pageCanvas: {
    width: width - 24,
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    padding: 20,
    minHeight: 520,
  },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rule: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 10,
  },
  grid2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  bodyDoc: {
    color: '#334155',
    fontSize: 11,
    lineHeight: 16,
  },
  docItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  signFont: {
    fontStyle: 'italic',
    fontFamily: 'serif',
    color: '#0F172A',
    marginVertical: 4,
  },
  floatingBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 8,
    backgroundColor: '#0F172A',
  },
});

export default ReportPreviewScreen;
