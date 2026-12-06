import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';
import ScreenHeader from '../../components/common/ScreenHeader';

export const ResetPasswordScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const email = route.params?.email || 'alex@groundops.demo';
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = async () => {
    setError(null);
    if (!newPassword) {
      setError('Please enter your new password.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 800));
    setLoading(false);

    navigation.navigate('LoginScreen');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Reset Password" showBack onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.xl,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              padding: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <AppText variant="h3" weight="700">
            Set New Credentials
          </AppText>
          <AppText
            variant="bodySmall"
            color="secondary"
            style={{ marginTop: 4, marginBottom: spacing.lg }}
          >
            Configuring new password for <AppText variant="bodySmall" weight="700">{email}</AppText>
          </AppText>

          {error && (
            <View
              style={[
                styles.errorBox,
                {
                  backgroundColor: colors.dangerLight,
                  borderRadius: borderRadius.md,
                  padding: spacing.md,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <Icon name="alert-circle" size={16} color={colors.danger} />
              <AppText
                variant="bodySmall"
                style={{ color: colors.danger, marginLeft: spacing.xs, flex: 1 }}
              >
                {error}
              </AppText>
            </View>
          )}

          <AppInput
            label="New Password"
            placeholder="At least 8 characters"
            value={newPassword}
            onChangeText={t => {
              setNewPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon="lock"
          />

          <AppInput
            label="Confirm New Password"
            placeholder="Re-type password"
            value={confirmPassword}
            onChangeText={t => {
              setConfirmPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon="lock"
          />

          <AppButton
            title="Update Password & Sign In"
            onPress={handleReset}
            loading={loading}
            fullWidth
            size="lg"
            style={{ marginTop: spacing.md }}
          />
        </View>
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
  card: {
    width: '100%',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ResetPasswordScreen;
