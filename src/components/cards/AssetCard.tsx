import React from 'react';
import { TouchableOpacity, View, Image, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import StatusBadge from '../common/StatusBadge';
import Icon from '../common/Icon';
import { Asset } from '../../types/asset';

interface AssetCardProps {
  asset: Asset;
  onPress: () => void;
  style?: ViewStyle;
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset, onPress, style }) => {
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
          padding: spacing.md,
          marginBottom: spacing.md,
          ...shadows.sm,
        },
        style,
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.imageWrapper,
            {
              borderRadius: borderRadius.lg,
              backgroundColor: colors.surfaceSubtle,
            },
          ]}
        >
          {asset.imageUrl ? (
            <Image
              source={{ uri: asset.imageUrl }}
              style={[styles.image, { borderRadius: borderRadius.lg }]}
            />
          ) : (
            <Icon name="wrench" size={24} color={colors.secondary} />
          )}
        </View>

        <View style={styles.infoCol}>
          <View style={styles.badgeRow}>
            <AppText
              variant="caption"
              weight="700"
              style={{ color: colors.secondary }}
            >
              {asset.id}
            </AppText>
            <StatusBadge status={asset.status} size="sm" />
          </View>

          <AppText
            variant="h4"
            weight="700"
            numberOfLines={1}
            style={{ marginTop: 2, marginBottom: 2 }}
          >
            {asset.name}
          </AppText>

          <AppText variant="caption" color="secondary" numberOfLines={1}>
            SN: {asset.serialNumber} • {asset.brand}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.divider,
          { backgroundColor: colors.borderSubtle, marginVertical: spacing.sm },
        ]}
      />

      <View style={styles.bottomRow}>
        <View style={styles.locRow}>
          <Icon name="map-pin" size={14} color={colors.textTertiary} />
          <AppText
            variant="caption"
            color="secondary"
            numberOfLines={1}
            style={{ marginLeft: 4, flex: 1 }}
          >
            {asset.location}
          </AppText>
        </View>

        <View style={styles.nextDate}>
          <Icon name="calendar" size={12} color={colors.textTertiary} />
          <AppText
            variant="caption"
            color="tertiary"
            style={{ marginLeft: 4, fontSize: 10 }}
          >
            Next: {asset.nextMaintenance}
          </AppText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
  },
  imageWrapper: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoCol: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  divider: {
    height: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  nextDate: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default AssetCard;
