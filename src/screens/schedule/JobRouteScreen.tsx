import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockSchedules } from '../../data/schedules';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

export const JobRouteScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const scheduleId = route.params?.scheduleId || 'SCH-04';
  const item = mockSchedules.find(s => s.id === scheduleId) || mockSchedules[0];

  const [isNavigating, setIsNavigating] = useState(false);

  const handleOpenExternalMaps = () => {
    setIsNavigating(true);
    Alert.alert(
      'External GPS Launch',
      `Simulating turn-by-turn routing to ${item.address} via Google Maps / Apple Maps.`,
      [{ text: 'Dismiss', onPress: () => setIsNavigating(false) }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Driving Route Preview"
        subtitle={`${item.distanceKm} km • ~${item.travelTimeMins} mins`}
        showBack
      />

      <View style={styles.mapContainer}>
        {/* Stylized Vector Map Canvas */}
        <Svg width={width} height="100%" viewBox="0 0 400 450">
          {/* Map Land Background */}
          <Rect x="0" y="0" width="400" height="450" fill="#E2E8F0" />

          {/* Grid Blocks (Roads & Parks) */}
          <Rect x="20" y="20" width="100" height="80" rx="8" fill="#CBD5E1" />
          <Rect x="140" y="20" width="240" height="120" rx="8" fill="#CBD5E1" />
          <Rect x="20" y="120" width="100" height="140" rx="8" fill="#DCFCE7" /> {/* Park */}
          <Rect x="20" y="280" width="160" height="140" rx="8" fill="#CBD5E1" />
          <Rect x="200" y="160" width="180" height="120" rx="8" fill="#CBD5E1" />
          <Rect x="200" y="300" width="180" height="120" rx="8" fill="#CBD5E1" />

          {/* Main Highway Line */}
          <Line x1="130" y1="0" x2="130" y2="450" stroke="#FFFFFF" strokeWidth="18" />
          <Line x1="130" y1="0" x2="130" y2="450" stroke="#FBBF24" strokeWidth="2" strokeDasharray="8,6" />

          {/* Secondary Avenue */}
          <Line x1="0" y1="150" x2="400" y2="150" stroke="#FFFFFF" strokeWidth="14" />
          <Line x1="0" y1="270" x2="400" y2="270" stroke="#FFFFFF" strokeWidth="12" />

          {/* Route Polyline (GPS Track from Technician to Destination) */}
          <Path
            d="M 60 70 L 130 70 L 130 270 L 290 270 L 290 350"
            stroke="#2563EB"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Waypoint circles */}
          <Circle cx="130" cy="70" r="4" fill="#2563EB" />
          <Circle cx="130" cy="270" r="4" fill="#2563EB" />
          <Circle cx="290" cy="270" r="4" fill="#2563EB" />

          {/* Technician Current Location Marker */}
          <Circle cx="60" cy="70" r="16" fill="rgba(37, 99, 235, 0.25)" />
          <Circle cx="60" cy="70" r="8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />

          {/* Destination Marker */}
          <Circle cx="290" cy="350" r="16" fill="rgba(220, 38, 38, 0.25)" />
          <Circle cx="290" cy="350" r="8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>

        {/* Floating Route Summary Overlay */}
        <View
          style={[
            styles.routeBadge,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.md,
              ...shadows.md,
            },
          ]}
        >
          <View style={styles.badgeLeft}>
            <Icon name="navigation" size={20} color={colors.secondary} />
            <View style={{ marginLeft: 8 }}>
              <AppText variant="caption" color="secondary" weight="600">
                RECOMMENDED ROUTE
              </AppText>
              <AppText variant="h4" weight="800">
                {item.travelTimeMins} MINS ({item.distanceKm} KM)
              </AppText>
            </View>
          </View>

          <View style={styles.trafficTag}>
            <View style={styles.trafficDot} />
            <AppText variant="caption" weight="700" style={{ color: colors.success }}>
              FASTEST
            </AppText>
          </View>
        </View>
      </View>

      {/* Bottom Destination Sheet */}
      <View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.surface,
            borderTopLeftRadius: borderRadius.xxl,
            borderTopRightRadius: borderRadius.xxl,
            padding: spacing.xl,
            paddingBottom: insets.bottom + 16,
            ...shadows.lg,
          },
        ]}
      >
        <View style={styles.destinationHeader}>
          <View style={styles.markerCircle}>
            <Icon name="map-pin" size={20} color="#FFFFFF" />
          </View>
          <View style={{ marginLeft: 12, flex: 1 }}>
            <AppText variant="h3" weight="700">
              {item.title}
            </AppText>
            <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
              {item.address}
            </AppText>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.md }]} />

        <View style={styles.actionRow}>
          <AppButton
            title="Call Site"
            variant="outline"
            size="md"
            leftIcon="phone"
            onPress={() => Alert.alert('Contacting Site', 'Calling facility security desk...')}
            style={{ flex: 1, marginRight: spacing.sm }}
          />

          <AppButton
            title={isNavigating ? 'Navigating...' : 'Start Navigation'}
            variant="primary"
            size="md"
            leftIcon="navigation"
            onPress={handleOpenExternalMaps}
            style={{ flex: 2 }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  routeBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  badgeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trafficTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trafficDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
    marginRight: 4,
  },
  sheet: {
    width: '100%',
  },
  destinationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  markerCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default JobRouteScreen;
