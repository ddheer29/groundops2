import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockAssets } from '../../data/assets';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Icon from '../../components/common/Icon';
import EmptyState from '../../components/common/EmptyState';

export const AssetDetailsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const assetId = route.params?.assetId || 'EQ-HVAC-101';
  const asset = mockAssets.find(a => a.id === assetId);

  if (!asset) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScreenHeader title="Equipment Details" showBack />
        <EmptyState
          icon="layers"
          title="Equipment Not Found"
          description={`Asset with ID ${assetId} does not exist.`}
          actionTitle="Back to Assets"
          onActionPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={asset.name}
        subtitle={asset.id}
        showBack
        rightIcon="qr-code"
        onRightPress={() => navigation.navigate('QRScannerScreen')}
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
        {/* Hero Image Card */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              overflow: 'hidden',
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              ...shadows.sm,
            },
          ]}
        >
          {asset.imageUrl ? (
            <Image source={{ uri: asset.imageUrl }} style={styles.heroImage} />
          ) : (
            <View
              style={[
                styles.heroPlaceholder,
                { backgroundColor: colors.surfaceSubtle },
              ]}
            >
              <Icon name="wrench" size={48} color={colors.secondary} />
            </View>
          )}

          <View style={[styles.heroInfo, { padding: spacing.lg }]}>
            <View style={styles.topBadgeRow}>
              <AppText variant="caption" color="secondary" weight="700">
                {asset.category.toUpperCase()} • {asset.brand}
              </AppText>
              <StatusBadge status={asset.status} size="md" />
            </View>

            <AppText variant="h3" weight="700" style={{ marginTop: 4 }}>
              {asset.name}
            </AppText>

            <View style={styles.locationRow}>
              <Icon name="map-pin" size={16} color={colors.textSecondary} />
              <AppText
                variant="bodySmall"
                color="secondary"
                style={{ marginLeft: 6, flex: 1 }}
              >
                {asset.location}
              </AppText>
            </View>
          </View>
        </View>

        {/* Core Maintenance & Lifecycle Details */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginTop: spacing.md,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.sm }}>
            EQUIPMENT LIFECYCLE & MAINTENANCE
          </AppText>

          <DataRow label="Asset ID" value={asset.id} />
          <DataRow label="Manufacturer Brand" value={asset.brand} />
          <DataRow label="Model Number" value={asset.model} />
          <DataRow label="Serial Number (S/N)" value={asset.serialNumber} />
          <DataRow label="Installation Date" value={asset.installationDate} />
          <DataRow label="Warranty Expiry" value={asset.warrantyExpiry} />
          <DataRow label="Last Maintenance Date" value={asset.lastMaintenance} />
          <DataRow label="Next Scheduled Service" value={asset.nextMaintenance} highlight />
          <DataRow label="Digital QR Identifier" value={asset.qrCode} />
        </View>

        {/* Engineering Specifications */}
        {asset.specification && (
          <View
            style={[
              styles.sectionCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.lg,
                marginTop: spacing.md,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
              },
            ]}
          >
            <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.sm }}>
              TECHNICAL ENGINEERING SPECIFICATIONS
            </AppText>

            {Object.entries(asset.specification).map(([k, v]) => (
              <DataRow key={k} label={k} value={v} />
            ))}
          </View>
        )}

        {/* Maintenance History Preview */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginTop: spacing.md,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <View style={styles.historyHeader}>
            <AppText variant="h4" weight="700">
              Service Logs ({asset.history.length})
            </AppText>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('MaintenanceHistoryScreen', { assetId: asset.id })}
            >
              <AppText variant="caption" color="brand" weight="700">
                View Full Log
              </AppText>
            </TouchableOpacity>
          </View>

          {asset.history.map(item => (
            <View key={item.id} style={styles.historyItem}>
              <View style={styles.histTop}>
                <AppText variant="caption" color="brand" weight="700">
                  {item.date} • {item.type}
                </AppText>
                <AppText variant="caption" color="secondary">
                  Tech: {item.technicianName}
                </AppText>
              </View>
              <AppText variant="bodySmall" style={{ marginTop: 2 }}>
                {item.summary}
              </AppText>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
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
          title="Maintenance History"
          variant="outline"
          size="md"
          leftIcon="clock"
          onPress={() => navigation.navigate('MaintenanceHistoryScreen', { assetId: asset.id })}
          style={{ flex: 1, marginRight: spacing.sm }}
        />
        <AppButton
          title="Report Issue"
          variant="danger"
          size="md"
          leftIcon="alert-triangle"
          onPress={() =>
            navigation.navigate('ReportIssueScreen', {
              assetId: asset.id,
              equipmentName: asset.name,
            })
          }
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
};

const DataRow = ({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.dataRow}>
      <AppText variant="caption" color="secondary" style={{ flex: 1 }}>
        {label}
      </AppText>
      <AppText
        variant="bodySmall"
        weight={highlight ? '700' : '600'}
        style={{
          color: highlight ? colors.warning : colors.textPrimary,
          flex: 1.2,
          textAlign: 'right',
        }}
      >
        {value}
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
  heroCard: {
    width: '100%',
  },
  heroImage: {
    width: '100%',
    height: 180,
  },
  heroPlaceholder: {
    width: '100%',
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {},
  topBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  sectionCard: {
    width: '100%',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  histTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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

export default AssetDetailsScreen;
