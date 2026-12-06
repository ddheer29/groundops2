import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import AppAvatar from '../../components/common/AppAvatar';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon from '../../components/common/Icon';

export const EditProfileScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || 'Alex Morgan');
  const [phone, setPhone] = useState(user?.phone || '+1 (555) 892-4130');
  const [location, setLocation] = useState(user?.location || 'North Zone Hub, Chicago IL');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter your name.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 600));
    updateProfile({ name: name.trim(), phone: phone.trim(), location: location.trim() });
    setLoading(false);

    Alert.alert('Profile Updated', 'Your profile adjustments were saved locally.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Edit Profile" showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        {/* Avatar edit section */}
        <View style={styles.avatarSection}>
          <AppAvatar name={name} url={user?.avatarUrl} size={84} />
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => Alert.alert('Simulate Photo', 'Profile avatar selection updated.')}
            style={[
              styles.changePhotoBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: borderRadius.round,
                marginTop: spacing.sm,
              },
            ]}
          >
            <Icon name="camera" size={14} color={colors.secondary} />
            <AppText variant="caption" weight="700" style={{ color: colors.secondary, marginLeft: 4 }}>
              Change Photo
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Read-only Enterprise Fields */}
        <View
          style={[
            styles.readOnlyBox,
            {
              backgroundColor: colors.surfaceSubtle,
              borderRadius: borderRadius.lg,
              padding: spacing.md,
              marginBottom: spacing.lg,
            },
          ]}
        >
          <View style={styles.badgeRow}>
            <Icon name="lock" size={14} color={colors.textTertiary} />
            <AppText variant="caption" color="secondary" weight="700" style={{ marginLeft: 6 }}>
              MANAGED ENTERPRISE ATTRIBUTES
            </AppText>
          </View>
          <AppText variant="caption" color="secondary" style={{ marginTop: 4 }}>
            Employee ID: <AppText variant="caption" weight="700">{user?.employeeId}</AppText> • Role:{' '}
            <AppText variant="caption" weight="700">{user?.designation}</AppText>
          </AppText>
          <AppText variant="caption" color="secondary">
            Work Email: {user?.email} (Contact HR to modify)
          </AppText>
        </View>

        {/* Editable Inputs */}
        <AppInput
          label="Full Name"
          placeholder="Technician full name"
          value={name}
          onChangeText={setName}
          leftIcon="user"
        />

        <AppInput
          label="Mobile Contact Phone"
          placeholder="+1 (555) 000-0000"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          leftIcon="phone"
        />

        <AppInput
          label="Assigned Operations Hub / Depot"
          placeholder="e.g. North Zone Operations Hub"
          value={location}
          onChangeText={setLocation}
          leftIcon="map-pin"
        />

        <AppButton
          title="Save Profile Changes"
          variant="primary"
          size="lg"
          loading={loading}
          fullWidth
          onPress={handleSave}
          style={{ marginTop: spacing.lg }}
        />
      </ScrollView>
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  readOnlyBox: {
    width: '100%',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default EditProfileScreen;
