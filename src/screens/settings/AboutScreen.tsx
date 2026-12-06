import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../../components/common/AppText';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const AboutScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="About GroundOps" showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        {/* Brand Banner */}
        <View style={styles.brandCenter}>
          <View
            style={[
              styles.logoCircle,
              {
                backgroundColor: colors.primary,
                borderRadius: borderRadius.xxl,
              },
            ]}
          >
            <Icon name="wrench" size={40} color="#FFFFFF" strokeWidth={2.5} />
          </View>

          <AppText variant="h1" weight="800" style={{ marginTop: spacing.md }}>
            GroundOps
          </AppText>
          <AppText variant="caption" color="secondary" weight="700" style={{ letterSpacing: 1.2 }}>
            FIELD OPERATIONS PLATFORM
          </AppText>
          <AppText variant="caption" color="tertiary" style={{ marginTop: 4 }}>
            Version 2.4.0 (Build 2026.11-PROD)
          </AppText>
        </View>

        {/* Legal & Policy Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginTop: spacing.xl,
            },
          ]}
        >
          <PolicyRow
            title="Enterprise Terms of Service"
            onPress={() => Alert.alert('Enterprise Agreement', 'GroundOps Internal Maintenance Agreement v4.1.')}
          />
          <PolicyRow
            title="Employee Privacy & Telemetry Policy"
            onPress={() => Alert.alert('Privacy Policy', 'GroundOps internal device telemetry and work logs policy.')}
          />
          <PolicyRow
            title="OSHA & Environmental Compliance"
            onPress={() => Alert.alert('Compliance', 'EPA 608 and OSHA General Industry Standards certified.')}
            isLast
          />
        </View>

        {/* Technical Support Section */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              padding: spacing.lg,
              marginTop: spacing.lg,
            },
          ]}
        >
          <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: 6 }}>
            INTERNAL OPERATIONS HELPDESK
          </AppText>
          <AppText variant="bodyMedium" weight="700">
            Dispatch Support Hub
          </AppText>
          <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2 }}>
            Telephone: +1 (800) 555-GOPS-HQ (24/7 Priority Emergency)
          </AppText>
          <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2 }}>
            Email: operations-helpdesk@groundops.internal
          </AppText>
        </View>

        <AppText variant="caption" color="tertiary" align="center" style={{ marginTop: spacing.xl }}>
          © 2026 GroundOps Inc. All rights reserved. For internal company use only.
        </AppText>
      </ScrollView>
    </View>
  );
};

const PolicyRow = ({
  title,
  onPress,
  isLast = false,
}: {
  title: string;
  onPress: () => void;
  isLast?: boolean;
}) => {
  const { colors, spacing } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.policyRow,
        {
          padding: spacing.md,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: colors.borderSubtle,
        },
      ]}
    >
      <AppText variant="bodySmall" weight="600" style={{ flex: 1 }}>
        {title}
      </AppText>
      <Icon name="chevron-right" size={16} color={colors.textTertiary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  brandCenter: {
    alignItems: 'center',
    marginVertical: 14,
  },
  logoCircle: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
  },
  policyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default AboutScreen;
