import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockAssets } from '../../data/assets';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';
import EmptyState from '../../components/common/EmptyState';

export const MaintenanceHistoryScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const assetId = route.params?.assetId || 'EQ-HVAC-101';
  const asset = mockAssets.find(a => a.id === assetId);

  const history = asset?.history || [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Maintenance History"
        subtitle={`${asset?.name || assetId}`}
        showBack
      />

      <FlatList
        data={history}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        renderItem={({ item }) => (
          <View
            style={[
              styles.recordCard,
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
              <View style={styles.typeBadge}>
                <AppText variant="caption" weight="700" style={{ color: colors.secondary }}>
                  {item.type.toUpperCase()} SERVICE
                </AppText>
              </View>
              <AppText variant="caption" color="secondary">
                {item.date}
              </AppText>
            </View>

            <AppText variant="bodyMedium" weight="600" style={{ marginTop: 6, marginBottom: 4 }}>
              {item.summary}
            </AppText>

            <View style={styles.metaRow}>
              <View style={styles.techRow}>
                <Icon name="user" size={14} color={colors.textTertiary} />
                <AppText variant="caption" color="secondary" style={{ marginLeft: 4 }}>
                  Tech: {item.technicianName}
                </AppText>
              </View>

              {item.cost && (
                <AppText variant="caption" weight="700" style={{ color: colors.textPrimary }}>
                  Billed: ${item.cost}
                </AppText>
              )}
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.sm }]} />

            <AppButton
              title="View Associated Service Report"
              variant="outline"
              size="sm"
              leftIcon="file-text"
              onPress={() => navigation.navigate('ServiceReportScreen', { jobId: item.jobId })}
              fullWidth
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="clock"
            title="No Past Maintenance Records"
            description="No previous service events recorded for this equipment tag."
          />
        }
      />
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
  recordCard: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    paddingVertical: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  techRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    height: 1,
  },
});

export default MaintenanceHistoryScreen;
