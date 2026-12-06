import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import StatusBadge from '../common/StatusBadge';
import PriorityBadge from '../common/PriorityBadge';
import Icon from '../common/Icon';
import { Job } from '../../types/job';

interface JobCardProps {
  job: Job;
  onPress: () => void;
  style?: ViewStyle;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onPress, style }) => {
  const { colors, borderRadius, spacing, shadows } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: borderRadius.xl,
          padding: spacing.lg,
          marginBottom: spacing.md,
          ...shadows.sm,
        },
        style,
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.idContainer}>
          <AppText
            variant="caption"
            weight="700"
            style={{ color: colors.secondary }}
          >
            {job.id}
          </AppText>
          <View
            style={[
              styles.dividerDot,
              { backgroundColor: colors.textTertiary },
            ]}
          />
          <PriorityBadge priority={job.priority} size="sm" />
        </View>

        <StatusBadge status={job.status} size="sm" />
      </View>

      <AppText
        variant="h4"
        weight="700"
        style={{ marginTop: spacing.sm, marginBottom: spacing.xs }}
        numberOfLines={2}
      >
        {job.title}
      </AppText>

      <View style={styles.equipmentRow}>
        <Icon name="wrench" size={14} color={colors.textSecondary} />
        <AppText
          variant="bodySmall"
          color="secondary"
          weight="500"
          numberOfLines={1}
          style={{ marginLeft: 6, flex: 1 }}
        >
          {job.equipmentName}
        </AppText>
      </View>

      <View
        style={[
          styles.footerDivider,
          { backgroundColor: colors.borderSubtle, marginVertical: spacing.sm },
        ]}
      />

      <View style={styles.footerRow}>
        <View style={styles.metaItem}>
          <Icon name="clock" size={14} color={colors.textTertiary} />
          <AppText
            variant="caption"
            color="secondary"
            style={{ marginLeft: 4 }}
          >
            {job.scheduledTime}
          </AppText>
        </View>

        <View style={[styles.metaItem, { flex: 1, marginLeft: spacing.md }]}>
          <Icon name="map-pin" size={14} color={colors.textTertiary} />
          <AppText
            variant="caption"
            color="secondary"
            numberOfLines={1}
            style={{ marginLeft: 4, flex: 1 }}
          >
            {job.location}
          </AppText>
        </View>

        <Icon name="chevron-right" size={16} color={colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dividerDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
  },
  equipmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  footerDivider: {
    height: 1,
    width: '100%',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default JobCard;
