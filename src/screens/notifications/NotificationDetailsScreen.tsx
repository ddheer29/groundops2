import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useNotifications } from '../../context/NotificationsContext';
import { useJobs } from '../../context/JobsContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';
import EmptyState from '../../components/common/EmptyState';

export const NotificationDetailsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { notifications } = useNotifications();
  const { getJobById } = useJobs();

  const notificationId = route.params?.notificationId;
  const item = notifications.find(n => n.id === notificationId);

  if (!item) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScreenHeader title="Notification Details" showBack />
        <EmptyState
          icon="bell"
          title="Notification Expired"
          description="This notification could not be found."
        />
      </View>
    );
  }

  const relatedJob = item.relatedJobId ? getJobById(item.relatedJobId) : undefined;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Alert Detail" subtitle={item.timestamp} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + 90,
          },
        ]}
      >
        {/* Main Alert Card */}
        <View
          style={[
            styles.card,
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
          <View style={styles.topRow}>
            <View
              style={[
                styles.typePill,
                {
                  backgroundColor:
                    item.type === 'emergency' ? colors.dangerLight : colors.secondary + '20',
                  borderRadius: borderRadius.sm,
                },
              ]}
            >
              <AppText
                variant="caption"
                weight="700"
                style={{
                  color: item.type === 'emergency' ? colors.danger : colors.secondary,
                  textTransform: 'uppercase',
                }}
              >
                {item.type.replace('_', ' ')}
              </AppText>
            </View>

            <AppText variant="caption" color="tertiary">
              {item.timestamp}
            </AppText>
          </View>

          <AppText variant="h3" weight="700" style={{ marginTop: spacing.md }}>
            {item.title}
          </AppText>

          <AppText variant="bodyMedium" color="secondary" style={{ marginTop: spacing.sm, lineHeight: 22 }}>
            {item.message}
          </AppText>
        </View>

        {/* Related Job Card if available */}
        {relatedJob && (
          <View
            style={[
              styles.jobCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.lg,
                marginTop: spacing.lg,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
              },
            ]}
          >
            <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 6 }}>
              REFERENCED WORK ORDER
            </AppText>

            <AppText variant="h4" weight="700">
              {relatedJob.title}
            </AppText>
            <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2 }}>
              ID: {relatedJob.id} • {relatedJob.equipmentName}
            </AppText>

            <View style={styles.locRow}>
              <Icon name="map-pin" size={14} color={colors.textTertiary} />
              <AppText variant="caption" color="secondary" style={{ marginLeft: 4 }}>
                {relatedJob.location}
              </AppText>
            </View>

            <AppButton
              title="Open Work Order Details"
              variant="secondary"
              size="md"
              leftIcon="briefcase"
              onPress={() => navigation.navigate('JobDetailsScreen', { jobId: relatedJob.id })}
              fullWidth
              style={{ marginTop: spacing.md }}
            />
          </View>
        )}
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
  card: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  jobCard: {
    width: '100%',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
});

export default NotificationDetailsScreen;
