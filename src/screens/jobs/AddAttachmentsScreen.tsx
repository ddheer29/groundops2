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
import AttachmentCard from '../../components/cards/AttachmentCard';

export const AddAttachmentsScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, addJobAttachment, removeJobAttachment } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  const [caption, setCaption] = useState('');

  const samplePhotoUrls = [
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=400',
  ];

  const handleSimulateCapture = (type: 'camera' | 'gallery' | 'document') => {
    if (!job) return;
    const randomUrl = samplePhotoUrls[Math.floor(Math.random() * samplePhotoUrls.length)];
    const defaultCaption =
      type === 'camera'
        ? caption || 'Field Camera Capture'
        : type === 'gallery'
        ? caption || 'Diagnostic Gallery Photo'
        : caption || 'Site Technical PDF Document';

    addJobAttachment(job.id, {
      type: type === 'document' ? 'document' : 'image',
      uri: randomUrl,
      caption: defaultCaption,
      size: '2.4 MB',
    });

    setCaption('');
    Alert.alert('Attachment Added', `${defaultCaption} appended successfully.`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Job Attachments" subtitle={job?.id} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        {/* Caption Input for next attachment */}
        <AppInput
          label="Optional Attachment Title / Caption"
          placeholder="e.g. Pump seal condition before overhaul"
          value={caption}
          onChangeText={setCaption}
        />

        {/* 3 Attachment Source Options */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          ADD ATTACHMENT SOURCE
        </AppText>

        <View style={styles.sourceGrid}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => handleSimulateCapture('camera')}
            style={[
              styles.sourceCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
              },
            ]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: colors.secondary + '15', borderRadius: borderRadius.md },
              ]}
            >
              <Icon name="camera" size={24} color={colors.secondary} />
            </View>
            <AppText variant="bodySmall" weight="700" style={{ marginTop: 8 }}>
              Take Photo
            </AppText>
            <AppText variant="caption" color="secondary">
              Simulate Camera
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => handleSimulateCapture('gallery')}
            style={[
              styles.sourceCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
              },
            ]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: colors.accent + '15', borderRadius: borderRadius.md },
              ]}
            >
              <Icon name="image" size={24} color={colors.accent} />
            </View>
            <AppText variant="bodySmall" weight="700" style={{ marginTop: 8 }}>
              Photo Gallery
            </AppText>
            <AppText variant="caption" color="secondary">
              Select Device Image
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => handleSimulateCapture('document')}
            style={[
              styles.sourceCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
              },
            ]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: colors.warning + '15', borderRadius: borderRadius.md },
              ]}
            >
              <Icon name="file-text" size={24} color={colors.warning} />
            </View>
            <AppText variant="bodySmall" weight="700" style={{ marginTop: 8 }}>
              Add Document
            </AppText>
            <AppText variant="caption" color="secondary">
              Select PDF Report
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Existing Attachments List */}
        <View style={{ marginTop: spacing.xl }}>
          <AppText variant="h3" weight="700" style={{ marginBottom: spacing.sm }}>
            Attached Media & Files ({job?.attachments.length || 0})
          </AppText>

          {job && job.attachments.length > 0 ? (
            job.attachments.map(att => (
              <AttachmentCard
                key={att.id}
                attachment={att}
                onRemove={() => removeJobAttachment(job.id, att.id)}
              />
            ))
          ) : (
            <View
              style={[
                styles.emptyBox,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderRadius: borderRadius.lg,
                  padding: spacing.lg,
                },
              ]}
            >
              <AppText variant="bodySmall" color="secondary" align="center">
                No attachments uploaded yet. Tap one of the sources above to record site media.
              </AppText>
            </View>
          )}
        </View>

        <AppButton
          title="Done"
          onPress={() => navigation.goBack()}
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
  sourceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sourceCard: {
    width: '31%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AddAttachmentsScreen;
