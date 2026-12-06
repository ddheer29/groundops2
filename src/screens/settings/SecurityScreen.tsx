import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Switch, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const SecurityScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword) {
      Alert.alert('Required', 'Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Invalid', 'New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Mismatch', 'New passwords do not match.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 800));
    setLoading(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    Alert.alert('Success', 'Your GroundOps security credentials have been updated.');
  };

  const handleRemoteLogout = () => {
    Alert.alert(
      'Terminate All Sessions',
      'Sign out of all field tablets and web inspection consoles?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out All',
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
      <ScreenHeader title="Security & Authentication" showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        {/* Biometrics Toggle Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              padding: spacing.lg,
              marginBottom: spacing.xl,
            },
          ]}
        >
          <View style={styles.switchRow}>
            <View style={{ flex: 1, marginRight: 12 }}>
              <AppText variant="bodyMedium" weight="700">
                Biometric Login (Face ID / Fingerprint)
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                Quick authorization when returning to active job execution
              </AppText>
            </View>

            <Switch
              value={biometricsEnabled}
              onValueChange={setBiometricsEnabled}
              thumbColor={biometricsEnabled ? colors.secondary : '#94A3B8'}
              trackColor={{ false: colors.border, true: colors.secondary + '60' }}
            />
          </View>
        </View>

        {/* Change Password Card */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          CHANGE CREDENTIALS
        </AppText>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              padding: spacing.lg,
              marginBottom: spacing.xl,
            },
          ]}
        >
          <AppInput
            label="Current Password"
            placeholder="••••••••••••"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            isPassword
            leftIcon="lock"
          />

          <AppInput
            label="New Enterprise Password"
            placeholder="Minimum 8 characters"
            value={newPassword}
            onChangeText={setNewPassword}
            isPassword
            leftIcon="lock"
          />

          <AppInput
            label="Confirm New Password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            leftIcon="lock"
          />

          <AppButton
            title="Update Password"
            variant="primary"
            size="md"
            loading={loading}
            fullWidth
            onPress={handleChangePassword}
          />
        </View>

        {/* Active Sessions UI */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          ACTIVE ENTERPRISE SESSIONS
        </AppText>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              padding: spacing.lg,
            },
          ]}
        >
          <SessionItem
            device="iPhone 15 Pro • GroundOps Mobile"
            location="Chicago, IL (This Handset)"
            isCurrent
          />
          <SessionItem
            device="Panasonic Toughbook G2"
            location="Service Van Depot #4"
            lastActive="3 hours ago"
            isLast
          />
        </View>

        {/* Terminate All */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleRemoteLogout}
          style={[
            styles.terminateBtn,
            {
              backgroundColor: colors.dangerLight,
              borderRadius: borderRadius.lg,
              marginTop: spacing.xl,
              padding: spacing.md,
            },
          ]}
        >
          <Icon name="log-out" size={18} color={colors.danger} />
          <AppText variant="bodyMedium" weight="700" style={{ color: colors.danger, marginLeft: 8 }}>
            Terminate All Active Sessions
          </AppText>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const SessionItem = ({
  device,
  location,
  lastActive,
  isCurrent = false,
  isLast = false,
}: {
  device: string;
  location: string;
  lastActive?: string;
  isCurrent?: boolean;
  isLast?: boolean;
}) => {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={[
        styles.sessionRow,
        {
          paddingVertical: spacing.sm,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: colors.borderSubtle,
        },
      ]}
    >
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <AppText variant="bodySmall" weight="700">
            {device}
          </AppText>
          {isCurrent && (
            <View style={[styles.currBadge, { backgroundColor: colors.successLight }]}>
              <AppText variant="caption" weight="700" style={{ color: colors.success, fontSize: 9 }}>
                CURRENT
              </AppText>
            </View>
          )}
        </View>
        <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
          {location} {lastActive ? `• Active: ${lastActive}` : ''}
        </AppText>
      </View>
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currBadge: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  terminateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SecurityScreen;
