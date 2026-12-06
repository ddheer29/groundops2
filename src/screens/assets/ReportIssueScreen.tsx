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
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';
import { Priority } from '../../types/job';

const issueCategories = [
  'Mechanical Wear',
  'Electrical Short',
  'Refrigerant Leak',
  'Sensor Fault',
  'Abnormal Vibration',
  'Safety Hazard',
];

const severities: Priority[] = ['low', 'medium', 'high', 'critical'];

export const ReportIssueScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const assetId = route.params?.assetId || 'EQ-HVAC-101';
  const equipmentName = route.params?.equipmentName || 'Rooftop HVAC Unit A-102';

  const [selectedCategory, setSelectedCategory] = useState(issueCategories[0]);
  const [selectedSeverity, setSelectedSeverity] = useState<Priority>('high');
  const [description, setDescription] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!description.trim()) {
      Alert.alert('Missing Description', 'Please detail the breakdown or defect symptoms observed.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 800));
    setLoading(false);

    Alert.alert(
      'Issue Logged Successfully',
      `Incident ticket #INC-2026-${Math.floor(1000 + Math.random() * 9000)} dispatched to Maintenance Supervisor.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Report Equipment Issue"
        subtitle={`${assetId} • ${equipmentName}`}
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
        {/* Severity Selector */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          BREAKDOWN SEVERITY LEVEL
        </AppText>

        <View style={styles.sevRow}>
          {severities.map(sev => {
            const isSelected = sev === selectedSeverity;
            return (
              <TouchableOpacity
                key={sev}
                activeOpacity={0.7}
                onPress={() => setSelectedSeverity(sev)}
                style={[
                  styles.sevBtn,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.surface,
                    borderColor: isSelected ? colors.primary : colors.border,
                    borderRadius: borderRadius.md,
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.sm,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  weight="700"
                  style={{
                    color: isSelected ? colors.textInverse : colors.textPrimary,
                    textTransform: 'uppercase',
                  }}
                >
                  {sev}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Issue Category Chips */}
        <AppText
          variant="caption"
          color="secondary"
          weight="700"
          style={{ marginTop: spacing.md, marginBottom: spacing.xs }}
        >
          ISSUE CLASSIFICATION
        </AppText>

        <View style={styles.catWrap}>
          {issueCategories.map(cat => {
            const isSelected = cat === selectedCategory;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.7}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: isSelected ? colors.secondary : colors.surface,
                    borderColor: isSelected ? colors.secondary : colors.border,
                    borderRadius: borderRadius.round,
                    paddingVertical: 6,
                    paddingHorizontal: 12,
                    marginRight: 8,
                    marginBottom: 8,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  weight={isSelected ? '700' : '500'}
                  style={{ color: isSelected ? colors.textInverse : colors.textPrimary }}
                >
                  {cat}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Description Input */}
        <View style={{ marginTop: spacing.md }}>
          <AppInput
            label="Defect Description & Field Observations"
            placeholder="Describe unusual noises, temperature alarms, sensor error codes, or leaking components..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
          />
        </View>

        {/* Photo Attachment Simulation */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => setHasPhoto(!hasPhoto)}
          style={[
            styles.photoCard,
            {
              backgroundColor: colors.surface,
              borderColor: hasPhoto ? colors.secondary : colors.border,
              borderRadius: borderRadius.lg,
              padding: spacing.md,
              marginTop: spacing.sm,
            },
          ]}
        >
          <Icon
            name={hasPhoto ? 'check-circle' : 'camera'}
            size={22}
            color={hasPhoto ? colors.success : colors.textSecondary}
          />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <AppText variant="bodySmall" weight="600">
              {hasPhoto ? 'Site Evidence Photo Attached' : 'Capture Breakdown Evidence Photo'}
            </AppText>
            <AppText variant="caption" color="secondary">
              {hasPhoto ? 'HAZARD_EVIDENCE_01.jpg (Tap to toggle)' : 'Simulate camera capture of equipment fault'}
            </AppText>
          </View>
        </TouchableOpacity>

        {/* Submit Incident Report */}
        <AppButton
          title="Dispatch Incident Report"
          variant="danger"
          size="lg"
          leftIcon="alert-triangle"
          loading={loading}
          onPress={handleSubmit}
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
  sevRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sevBtn: {
    flex: 1,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  catWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  catChip: {
    borderWidth: 1,
  },
  photoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
});

export default ReportIssueScreen;
