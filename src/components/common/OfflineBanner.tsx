import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import Icon from './Icon';

interface OfflineBannerProps {
  onSyncPress?: () => void;
  pendingChanges?: number;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({
  onSyncPress,
  pendingChanges = 2,
}) => {
  const { spacing } = useTheme();

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: '#334155',
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.xs,
        },
      ]}
    >
      <View style={styles.leftRow}>
        <Icon name="refresh-cw" size={14} color="#38BDF8" />
        <AppText
          variant="caption"
          style={{ color: '#F8FAFC', marginLeft: spacing.xs, fontWeight: '600' }}
        >
          Offline Mode: {pendingChanges} records pending sync
        </AppText>
      </View>

      {onSyncPress && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onSyncPress}
          style={styles.syncBtn}
        >
          <AppText
            variant="caption"
            weight="700"
            style={{ color: '#38BDF8' }}
          >
            Sync Now
          </AppText>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  syncBtn: {
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
});

export default OfflineBanner;
