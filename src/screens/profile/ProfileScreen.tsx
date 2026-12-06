import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import AppAvatar from '../../components/common/AppAvatar';
import Icon, { IconName } from '../../components/common/Icon';

export const ProfileScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out of GroundOps',
      'Are you sure you want to end your current field session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.replace('AuthStack');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View
        style={[
          styles.headerBar,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.borderSubtle,
            paddingTop: Math.max(insets.top, 12),
            paddingBottom: 14,
            paddingHorizontal: spacing.lg,
          },
        ]}
      >
        <AppText variant="h2" weight="700">
          Technician Profile
        </AppText>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('SettingsScreen')}
          style={[
            styles.settingsBtn,
            {
              backgroundColor: colors.surfaceSubtle,
              borderRadius: borderRadius.md,
            },
          ]}
        >
          <Icon name="settings" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: insets.bottom + 90,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* User Profile Card */}
        <View
          style={[
            styles.profileCard,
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
          <View style={styles.avatarRow}>
            <AppAvatar
              name={user?.name || 'Alex Morgan'}
              url={user?.avatarUrl}
              size={64}
              showBadge
            />
            <View style={{ marginLeft: 14, flex: 1 }}>
              <View style={styles.idRow}>
                <AppText variant="caption" color="secondary" weight="700">
                  ID: {user?.employeeId || 'TECH-1042'}
                </AppText>
                <View style={[styles.activeTag, { backgroundColor: colors.successLight }]}>
                  <AppText variant="caption" weight="700" style={{ color: colors.success, fontSize: 10 }}>
                    ACTIVE DUTY
                  </AppText>
                </View>
              </View>

              <AppText variant="h3" weight="700" style={{ marginTop: 2 }}>
                {user?.name || 'Alex Morgan'}
              </AppText>
              <AppText variant="bodySmall" color="secondary">
                {user?.designation || 'Senior Field Technician'}
              </AppText>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderSubtle, marginVertical: spacing.md }]} />

          <View style={styles.infoCol}>
            <InfoItem icon="mail" text={user?.email || 'alex@groundops.demo'} />
            <InfoItem icon="phone" text={user?.phone || '+1 (555) 892-4130'} />
            <InfoItem icon="map-pin" text={user?.location || 'North Zone Hub, Chicago IL'} />
            <InfoItem icon="briefcase" text={user?.team || 'HVAC & Critical Infrastructure'} />
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => navigation.navigate('EditProfileScreen')}
            style={[
              styles.editBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                marginTop: spacing.md,
              },
            ]}
          >
            <Icon name="edit-3" size={16} color={colors.secondary} />
            <AppText variant="bodySmall" weight="700" style={{ color: colors.secondary, marginLeft: 6 }}>
              Edit Permitted Profile Fields
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Quick Stats Grid */}
        <View style={styles.statsGrid}>
          <ProfileStatBox number="18" label="Jobs Closed" />
          <ProfileStatBox number="98.4%" label="SLA Rating" />
          <ProfileStatBox number="5" label="Certifications" />
          <ProfileStatBox number="3.5 Yrs" label="Service" />
        </View>

        {/* Navigation Action Rows */}
        <AppText
          variant="caption"
          color="secondary"
          weight="700"
          style={{ marginTop: spacing.lg, marginBottom: spacing.xs, letterSpacing: 0.8 }}
        >
          CREDENTIALS & RESOURCES
        </AppText>

        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <MenuRow
            icon="award"
            title="Skills & Certifications"
            subtitle="EPA 608, NFPA 70E, Chiller Specialist"
            onPress={() => navigation.navigate('SkillsAndCertificationsScreen')}
          />
          <MenuRow
            icon="file-text"
            title="Technical Documents & Manuals"
            subtitle="5 files • Safety SOPs & Employment"
            onPress={() => navigation.navigate('DocumentsScreen')}
          />
          <MenuRow
            icon="activity"
            title="Activity Audit Log"
            subtitle="Complete dispatch & action history"
            onPress={() => navigation.navigate('ActivityHistoryScreen')}
          />
          <MenuRow
            icon="refresh-cw"
            title="Offline Sync Centre"
            subtitle="View queue & pending offline syncs"
            onPress={() => navigation.navigate('SyncCentreScreen')}
          />
          <MenuRow
            icon="settings"
            title="Application Settings"
            subtitle="Theme, Security, Preferences"
            onPress={() => navigation.navigate('SettingsScreen')}
            isLast
          />
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleLogout}
          style={[
            styles.logoutBtn,
            {
              backgroundColor: colors.dangerLight,
              borderRadius: borderRadius.lg,
              marginTop: spacing.xl,
              padding: spacing.md,
            },
          ]}
        >
          <Icon name="log-out" size={18} color={colors.danger} />
          <AppText
            variant="bodyMedium"
            weight="700"
            style={{ color: colors.danger, marginLeft: 8 }}
          >
            Sign Out of GroundOps
          </AppText>
        </TouchableOpacity>

        <AppText variant="caption" color="tertiary" align="center" style={{ marginTop: 14 }}>
          GroundOps Enterprise Mobile Client • Build 2.4.0
        </AppText>
      </ScrollView>
    </View>
  );
};

const InfoItem = ({ icon, text }: { icon: IconName; text: string }) => {
  const { colors } = useTheme();
  return (
    <View style={styles.infoRow}>
      <Icon name={icon} size={14} color={colors.textTertiary} />
      <AppText variant="caption" color="secondary" numberOfLines={1} style={{ marginLeft: 8, flex: 1 }}>
        {text}
      </AppText>
    </View>
  );
};

const ProfileStatBox = ({ number, label }: { number: string; label: string }) => {
  const { colors, borderRadius, spacing } = useTheme();
  return (
    <View
      style={[
        styles.statBox,
        {
          backgroundColor: colors.surface,
          borderRadius: borderRadius.lg,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
          padding: spacing.sm,
        },
      ]}
    >
      <AppText variant="h3" weight="800" style={{ color: colors.primary }}>
        {number}
      </AppText>
      <AppText variant="caption" color="secondary" style={{ fontSize: 10, marginTop: 2 }}>
        {label}
      </AppText>
    </View>
  );
};

const MenuRow = ({
  icon,
  title,
  subtitle,
  onPress,
  isLast = false,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  onPress: () => void;
  isLast?: boolean;
}) => {
  const { colors, spacing, borderRadius } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.menuRow,
        {
          padding: spacing.md,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: colors.borderSubtle,
        },
      ]}
    >
      <View
        style={[
          styles.menuIconCircle,
          { backgroundColor: colors.secondary + '15', borderRadius: borderRadius.md },
        ]}
      >
        <Icon name={icon} size={18} color={colors.secondary} />
      </View>
      <View style={{ marginLeft: 12, flex: 1 }}>
        <AppText variant="bodyMedium" weight="700">
          {title}
        </AppText>
        <AppText variant="caption" color="secondary" numberOfLines={1}>
          {subtitle}
        </AppText>
      </View>
      <Icon name="chevron-right" size={16} color={colors.textTertiary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  settingsBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  profileCard: {
    width: '100%',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  activeTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  divider: {
    height: 1,
  },
  infoCol: {},
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  statBox: {
    flex: 1,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuCard: {
    width: '100%',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconCircle: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ProfileScreen;
