import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';
import ScreenHeader from '../../components/common/ScreenHeader';

export const ForgotPasswordScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState('alex@groundops.demo');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError('Please enter your work email.');
      return;
    }
    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Password Recovery" showBack onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.xl,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        {!submitted ? (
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
            <View
              style={[
                styles.iconCircle,
                {
                  backgroundColor: colors.secondary + '15',
                  borderRadius: borderRadius.round,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <Icon name="lock" size={28} color={colors.secondary} />
            </View>

            <AppText variant="h3" weight="700">
              Reset Your Password
            </AppText>
            <AppText
              variant="bodySmall"
              color="secondary"
              style={{ marginTop: 4, marginBottom: spacing.lg }}
            >
              Enter the authorized work email associated with your GroundOps technician profile.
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
              label="Work Email Address"
              placeholder="technician@groundops.internal"
              value={email}
              onChangeText={t => {
                setEmail(t);
                setError(null);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail"
            />

            <AppButton
              title="Send Recovery Instructions"
              onPress={handleSubmit}
              loading={loading}
              fullWidth
              size="lg"
              style={{ marginTop: spacing.sm }}
            />
          </View>
        ) : (
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.xl,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                alignItems: 'center',
              },
            ]}
          >
            <View
              style={[
                styles.iconCircle,
                {
                  backgroundColor: colors.successLight,
                  borderRadius: borderRadius.round,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <Icon name="check-circle" size={36} color={colors.success} />
            </View>

            <AppText variant="h3" weight="700" align="center">
              Recovery Link Sent
            </AppText>
            <AppText
              variant="bodyMedium"
              color="secondary"
              align="center"
              style={{ marginTop: spacing.sm, marginBottom: spacing.xl }}
            >
              We dispatched an authorized reset token to{' '}
              <AppText variant="bodyMedium" weight="700">{email}</AppText>.
              Follow the instructions to regain access.
            </AppText>

            <AppButton
              title="Proceed to Reset Password"
              onPress={() => navigation.navigate('ResetPasswordScreen', { email })}
              fullWidth
              size="lg"
              style={{ marginBottom: spacing.sm }}
            />

            <AppButton
              title="Back to Sign In"
              onPress={() => navigation.navigate('LoginScreen')}
              variant="ghost"
              fullWidth
            />
          </View>
        )}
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
  iconCircle: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ForgotPasswordScreen;
