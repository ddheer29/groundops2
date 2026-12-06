import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { currentTechnician } from '../../data/technicians';
import { SkillCertification } from '../../types/user';
import AppText from '../../components/common/AppText';
import AppModal from '../../components/common/AppModal';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const SkillsAndCertificationsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedCert, setSelectedCert] = useState<SkillCertification | null>(null);

  const skills = currentTechnician.skills;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Skills & Certifications"
        subtitle={`${skills.length} verified technical licenses`}
        showBack
      />

      <FlatList
        data={skills}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setSelectedCert(item)}
            style={[
              styles.certCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.lg,
                marginBottom: spacing.md,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                ...shadows.sm,
              },
            ]}
          >
            <View style={styles.topRow}>
              <View
                style={[
                  styles.levelBadge,
                  {
                    backgroundColor: colors.secondary + '20',
                    borderRadius: borderRadius.sm,
                  },
                ]}
              >
                <AppText variant="caption" weight="700" style={{ color: colors.secondary }}>
                  {item.level.toUpperCase()}
                </AppText>
              </View>

              <AppText variant="caption" color="secondary">
                Expires: {item.expiryDate}
              </AppText>
            </View>

            <AppText variant="h4" weight="700" style={{ marginTop: spacing.xs, marginBottom: 2 }}>
              {item.name}
            </AppText>

            <AppText variant="caption" color="secondary">
              Authority: {item.issuingAuthority}
            </AppText>

            <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.sm }]} />

            <View style={styles.footerRow}>
              <AppText variant="caption" color="tertiary">
                Lic: {item.certificateNumber}
              </AppText>
              <View style={styles.viewRow}>
                <AppText variant="caption" color="brand" weight="700">
                  View Credential
                </AppText>
                <Icon name="chevron-right" size={14} color={colors.secondary} />
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <AppModal
          visible={!!selectedCert}
          title="Verified Credential"
          onClose={() => setSelectedCert(null)}
        >
          <View style={styles.modalBody}>
            <View
              style={[
                styles.certFrame,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderRadius: borderRadius.lg,
                  borderColor: colors.secondary,
                },
              ]}
            >
              <Icon name="award" size={44} color={colors.secondary} />
              <AppText variant="h3" weight="800" align="center" style={{ marginTop: 10 }}>
                {selectedCert.name}
              </AppText>
              <AppText variant="caption" color="secondary" align="center" style={{ marginTop: 2 }}>
                Issued by {selectedCert.issuingAuthority}
              </AppText>

              <View style={[styles.certLine, { backgroundColor: colors.border, marginVertical: 12 }]} />

              <AppText variant="caption" color="secondary">
                License #: <AppText variant="caption" weight="700">{selectedCert.certificateNumber}</AppText>
              </AppText>
              <AppText variant="caption" color="secondary">
                Status: Validated & In Good Standing
              </AppText>
              <AppText variant="caption" color="secondary">
                Validity: {selectedCert.issueDate} – {selectedCert.expiryDate}
              </AppText>
            </View>

            <AppButton
              title="Download Certificate Copy"
              leftIcon="download"
              variant="outline"
              size="md"
              fullWidth
              onPress={() => Alert.alert('Downloaded', 'Credential PDF saved to downloads.')}
              style={{ marginTop: spacing.md }}
            />
          </View>
        </AppModal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
  certCard: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  divider: {
    height: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalBody: {
    alignItems: 'center',
  },
  certFrame: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  certLine: {
    width: '100%',
    height: 1,
  },
});

export default SkillsAndCertificationsScreen;
