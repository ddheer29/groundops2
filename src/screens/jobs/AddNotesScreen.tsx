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

type NoteCategory = 'general' | 'technical_issue' | 'repair_performed' | 'additional_observation';

const categories: { id: NoteCategory; label: string; icon: any }[] = [
  { id: 'general', label: 'General', icon: 'file-text' },
  { id: 'technical_issue', label: 'Technical Issue', icon: 'alert-triangle' },
  { id: 'repair_performed', label: 'Repair Performed', icon: 'wrench' },
  { id: 'additional_observation', label: 'Additional Observation', icon: 'eye' },
];

export const AddNotesScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, addJobNote } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  const [category, setCategory] = useState<NoteCategory>('general');
  const [noteText, setNoteText] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);

  const handleSave = () => {
    if (!noteText.trim()) {
      Alert.alert('Empty Note', 'Please enter some text before saving.');
      return;
    }

    if (job) {
      addJobNote(job.id, {
        category,
        text: noteText.trim(),
        author: 'Alex Morgan',
        attachmentUri: hasPhoto
          ? 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400'
          : undefined,
      });
    }

    Alert.alert('Note Saved', 'Your field note has been appended to the work order.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Add Field Note" subtitle={job?.id} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        {/* Category Picker */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          SELECT NOTE CATEGORY
        </AppText>

        <View style={styles.catGrid}>
          {categories.map(cat => {
            const isSelected = cat.id === category;
            return (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.7}
                onPress={() => setCategory(cat.id)}
                style={[
                  styles.catBtn,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.surface,
                    borderColor: isSelected ? colors.primary : colors.border,
                    borderRadius: borderRadius.lg,
                    padding: spacing.md,
                  },
                ]}
              >
                <Icon
                  name={cat.icon}
                  size={18}
                  color={isSelected ? colors.textInverse : colors.textPrimary}
                />
                <AppText
                  variant="bodySmall"
                  weight={isSelected ? '700' : '500'}
                  style={{
                    color: isSelected ? colors.textInverse : colors.textPrimary,
                    marginTop: 6,
                  }}
                >
                  {cat.label}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Note Text Input */}
        <View style={{ marginTop: spacing.lg }}>
          <AppInput
            label="Detailed Note Description"
            placeholder="Type observations, measurements, or fault conditions encountered..."
            value={noteText}
            onChangeText={setNoteText}
            multiline
            numberOfLines={5}
          />
        </View>

        {/* Optional Attachment Simulator */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => setHasPhoto(!hasPhoto)}
          style={[
            styles.photoToggle,
            {
              backgroundColor: colors.surface,
              borderColor: hasPhoto ? colors.secondary : colors.border,
              borderRadius: borderRadius.lg,
              padding: spacing.md,
            },
          ]}
        >
          <Icon
            name={hasPhoto ? 'check-circle' : 'camera'}
            size={20}
            color={hasPhoto ? colors.secondary : colors.textSecondary}
          />
          <View style={{ marginLeft: 10, flex: 1 }}>
            <AppText variant="bodySmall" weight="600">
              {hasPhoto ? 'Inspection Photo Attached' : 'Attach Photo to Note'}
            </AppText>
            <AppText variant="caption" color="secondary">
              {hasPhoto ? 'IMG_20261108_1145.jpg attached' : 'Tap to simulate photo attachment'}
            </AppText>
          </View>
        </TouchableOpacity>

        {/* Save Button */}
        <AppButton
          title="Save Note to Work Order"
          onPress={handleSave}
          variant="primary"
          size="lg"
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
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  catBtn: {
    width: '48.5%',
    borderWidth: 1,
    marginBottom: 10,
  },
  photoToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginTop: 8,
  },
});

export default AddNotesScreen;
