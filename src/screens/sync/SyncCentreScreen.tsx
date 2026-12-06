import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useSync } from '../../context/SyncContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const SyncCentreScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const insets = useSafeAreaInsets();
  const {
    lastSyncTime,
    pendingCount,
    failedCount,
    successCount,
    isSyncing,
    syncLogs,
    syncNow,
  } = useSync();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Sync Centre"
        subtitle={`Last synchronized: ${lastSyncTime}`}
        showBack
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
        {/* Status Metrics Row */}
        <View style={styles.metricsRow}>
          <SyncMetricBox
            label="Pending"
            count={pendingCount}
            color={pendingCount > 0 ? colors.warning : colors.textSecondary}
            bgColor={pendingCount > 0 ? colors.warningLight : colors.surfaceSubtle}
          />
          <SyncMetricBox
            label="Successful"
            count={successCount}
            color={colors.success}
            bgColor={colors.successLight}
          />
          <SyncMetricBox
            label="Failed"
            count={failedCount}
            color={colors.danger}
            bgColor={colors.dangerLight}
          />
        </View>

        {/* Sync Action Card */}
        <View
          style={[
            styles.syncCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginTop: spacing.md,
              ...shadows.sm,
            },
          ]}
        >
          <View style={styles.cardTop}>
            <View
              style={[
                styles.iconWrap,
                { backgroundColor: colors.secondary + '15', borderRadius: borderRadius.md },
              ]}
            >
              <Icon name="refresh-cw" size={24} color={colors.secondary} />
            </View>

            <View style={{ marginLeft: 12, flex: 1 }}>
              <AppText variant="h3" weight="700">
                {isSyncing ? 'Synchronizing Operations...' : 'Data Synchronization'}
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                Uploads checklists, customer signoffs, and high-res media to cloud headquarters.
              </AppText>
            </View>
          </View>

          <AppButton
            title={isSyncing ? 'Synchronizing Queue...' : 'Sync Now'}
            variant="primary"
            size="lg"
            leftIcon="refresh-cw"
            loading={isSyncing}
            fullWidth
            onPress={syncNow}
            style={{ marginTop: spacing.lg }}
          />
        </View>

        {/* Sync Logs */}
        <View style={{ marginTop: spacing.xl }}>
          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.sm, letterSpacing: 0.8 }}>
            RECENT SYNC ACTIVITY LOG
          </AppText>

          <View
            style={[
              styles.logsCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
              },
            ]}
          >
            {syncLogs.map((log, index) => {
              const isLast = index === syncLogs.length - 1;
              return (
                <View
                  key={log.id}
                  style={[
                    styles.logRow,
                    {
                      padding: spacing.md,
                      borderBottomWidth: isLast ? 0 : 1,
                      borderBottomColor: colors.borderSubtle,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.logIcon,
                      {
                        backgroundColor:
                          log.status === 'synced'
                            ? colors.successLight
                            : log.status === 'pending'
                            ? colors.warningLight
                            : colors.dangerLight,
                        borderRadius: borderRadius.sm,
                      },
                    ]}
                  >
                    <Icon
                      name={log.status === 'synced' ? 'check' : 'clock'}
                      size={14}
                      color={
                        log.status === 'synced'
                          ? colors.success
                          : log.status === 'pending'
                          ? colors.warning
                          : colors.danger
                      }
                    />
                  </View>

                  <View style={{ marginLeft: 10, flex: 1 }}>
                    <AppText variant="bodySmall" weight="600" numberOfLines={1}>
                      {log.title}
                    </AppText>
                    <AppText variant="caption" color="tertiary" style={{ marginTop: 2 }}>
                      {log.timestamp} • Type: {log.type.toUpperCase()}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.statusPill,
                      {
                        backgroundColor:
                          log.status === 'synced'
                            ? colors.successLight
                            : log.status === 'pending'
                            ? colors.warningLight
                            : colors.dangerLight,
                        borderRadius: borderRadius.round,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="700"
                      style={{
                        fontSize: 10,
                        color:
                          log.status === 'synced'
                            ? colors.success
                            : log.status === 'pending'
                            ? colors.warning
                            : colors.danger,
                        textTransform: 'uppercase',
                      }}
                    >
                      {log.status}
                    </AppText>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const SyncMetricBox = ({
  label,
  count,
  color,
  bgColor: _bgColor,
}: {
  label: string;
  count: number;
  color: string;
  bgColor: string;
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <View
      style={[
        styles.metricBox,
        {
          backgroundColor: colors.surface,
          borderRadius: borderRadius.lg,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
          padding: spacing.md,
        },
      ]}
    >
      <View style={[styles.metricDot, { backgroundColor: color }]} />
      <AppText variant="h2" weight="800" style={{ color, marginTop: 4 }}>
        {count}
      </AppText>
      <AppText variant="caption" color="secondary" weight="600" style={{ marginTop: 2 }}>
        {label}
      </AppText>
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricBox: {
    flex: 1,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  syncCard: {
    width: '100%',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logsCard: {
    width: '100%',
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logIcon: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 6,
  },
});

export default SyncCentreScreen;
