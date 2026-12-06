import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';

export const LoginScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { login, savedEmail, rememberEmail: initialRemember } = useAuth();

  const [email, setEmail] = useState<string>(savedEmail || 'alex@groundops.demo');
  const [password, setPassword] = useState<string>('Demo@1234');
  const [rememberMe, setRememberMe] = useState<boolean>(initialRemember);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async () => {
    setErrorMessage(null);
    if (!email.trim()) {
      setErrorMessage('Please enter your work email.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setLoading(true);
    const result = await login(email, password, rememberMe);
    setLoading(false);

    if (result.success) {
      navigation.replace('AppStack');
    } else {
      setErrorMessage(result.error || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleFillDemo = () => {
    setEmail('alex@groundops.demo');
    setPassword('Demo@1234');
    setErrorMessage(null);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, 24) + spacing.xl,
            paddingBottom: Math.max(insets.bottom, 24) + spacing.xl,
            paddingHorizontal: spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandHeader}>
          <View
            style={[
              styles.logoBadge,
              {
                backgroundColor: colors.primary,
                borderRadius: borderRadius.xl,
              },
            ]}
          >
            <Icon name="wrench" size={32} color="#FFFFFF" strokeWidth={2.5} />
          </View>

          <AppText variant="h1" weight="800" style={{ marginTop: spacing.md }}>
            GroundOps
          </AppText>
          <AppText
            variant="caption"
            color="secondary"
            weight="600"
            style={{ letterSpacing: 1.2, marginTop: 2 }}
          >
            FIELD TECHNICIAN PORTAL
          </AppText>
        </View>

        <View
          style={[
            styles.formCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xxl,
              padding: spacing.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            },
          ]}
        >
          <AppText variant="h3" weight="700" style={{ marginBottom: 4 }}>
            Sign In
          </AppText>
          <AppText
            variant="bodySmall"
            color="secondary"
            style={{ marginBottom: spacing.lg }}
          >
            Access assigned maintenance jobs and service orders
          </AppText>

          {errorMessage && (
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
              <Icon name="alert-circle" size={18} color={colors.danger} />
              <AppText
                variant="bodySmall"
                style={{ color: colors.danger, marginLeft: spacing.sm, flex: 1 }}
              >
                {errorMessage}
              </AppText>
            </View>
          )}

          <AppInput
            label="Work Email Address"
            placeholder="technician@groundops.internal"
            value={email}
            onChangeText={t => {
              setEmail(t);
              if (errorMessage) setErrorMessage(null);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon="mail"
          />

          <AppInput
            label="Password"
            placeholder="••••••••••••"
            value={password}
            onChangeText={t => {
              setPassword(t);
              if (errorMessage) setErrorMessage(null);
            }}
            isPassword
            leftIcon="lock"
          />

          <View style={styles.optionsRow}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setRememberMe(!rememberMe)}
              style={styles.rememberMeRow}
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    borderColor: rememberMe ? colors.secondary : colors.border,
                    backgroundColor: rememberMe ? colors.secondary : 'transparent',
                    borderRadius: 4,
                  },
                ]}
              >
                {rememberMe && <Icon name="check" size={12} color="#FFFFFF" strokeWidth={3} />}
              </View>
              <AppText variant="bodySmall" color="secondary" style={{ marginLeft: 8 }}>
                Remember email
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('ForgotPasswordScreen')}
            >
              <AppText variant="bodySmall" color="brand" weight="600">
                Forgot password?
              </AppText>
            </TouchableOpacity>
          </View>

          <AppButton
            title="Sign In to GroundOps"
            onPress={handleLogin}
            loading={loading}
            fullWidth
            size="lg"
            style={{ marginTop: spacing.md }}
          />

          {/* Quick Demo Fill Pill */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleFillDemo}
            style={[
              styles.demoPill,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                marginTop: spacing.md,
              },
            ]}
          >
            <Icon name="zap" size={14} color={colors.secondary} />
            <AppText
              variant="caption"
              color="secondary"
              style={{ marginLeft: 6 }}
            >
              Autofill Demo: <AppText variant="caption" weight="700">alex@groundops.demo</AppText>
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Invitation Acceptance notice */}
        <View style={styles.inviteNoticeRow}>
          <AppText variant="bodySmall" color="secondary">
            Received an enterprise invite code?
          </AppText>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('InvitationAcceptanceScreen')}
            style={{ marginLeft: 6 }}
          >
            <AppText variant="bodySmall" color="brand" weight="700">
              Accept Invite
            </AppText>
          </TouchableOpacity>
        </View>

        <View style={styles.enterpriseDisclaimer}>
          <Icon name="shield" size={14} color={colors.textTertiary} />
          <AppText
            variant="caption"
            color="tertiary"
            align="center"
            style={{ marginLeft: 6, fontSize: 11 }}
          >
            Restricted System • Only authorized employees can sign in.
          </AppText>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoBadge: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    width: '100%',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  inviteNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  enterpriseDisclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
});

export default LoginScreen;
