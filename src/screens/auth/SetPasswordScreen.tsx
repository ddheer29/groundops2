import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';
import ScreenHeader from '../../components/common/ScreenHeader';

export const SetPasswordScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { setPassword } = useAuth();

  const email = route.params?.email || 'alex@groundops.demo';
  const [password, setLocalPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password strength calculation
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const passedCount = [hasMinLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  const strengthLabel =
    passedCount === 0
      ? 'Enter Password'
      : passedCount <= 2
      ? 'Weak'
      : passedCount === 3
      ? 'Good'
      : 'Strong Enterprise Password';

  const strengthColor =
    passedCount <= 2 ? colors.danger : passedCount === 3 ? colors.warning : colors.success;

  const handleActivate = async () => {
    setError(null);
    if (!password) {
      setError('Please enter your new password.');
      return;
    }
    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify.');
      return;
    }

    setLoading(true);
    await setPassword(password);
    setLoading(false);

    navigation.replace('AppStack');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Set Account Password" showBack onBack={() => navigation.goBack()} />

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
            Create Master Credentials
          </AppText>
          <AppText variant="bodySmall" color="secondary" style={{ marginTop: 4, marginBottom: spacing.lg }}>
            Activating GroundOps account for <AppText variant="bodySmall" weight="700">{email}</AppText>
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
            value={password}
            onChangeText={t => {
              setLocalPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon="lock"
          />

          {/* Strength bar */}
          <View style={{ marginBottom: spacing.md }}>
            <View style={styles.strengthRow}>
              <AppText variant="caption" color="secondary">
                Password Strength:
              </AppText>
              <AppText variant="caption" weight="700" style={{ color: strengthColor }}>
                {strengthLabel}
              </AppText>
            </View>
            <View style={[styles.barTrack, { backgroundColor: colors.surfaceSubtle }]}>
              <View
                style={[
                  styles.barFill,
                  {
                    width: `${(passedCount / 4) * 100}%`,
                    backgroundColor: strengthColor,
                  },
                ]}
              />
            </View>
          </View>

          <AppInput
            label="Confirm New Password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChangeText={t => {
              setConfirmPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon="lock"
          />

          {/* Validation Checklist */}
          <View
            style={[
              styles.checklistContainer,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                padding: spacing.md,
                marginBottom: spacing.xl,
              },
            ]}
          >
            <AppText variant="caption" weight="700" color="secondary" style={{ marginBottom: 6 }}>
              PASSWORD REQUIREMENTS:
            </AppText>
            <RuleItem label="Minimum 8 characters" passed={hasMinLength} />
            <RuleItem label="At least one uppercase letter (A-Z)" passed={hasUpper} />
            <RuleItem label="At least one number (0-9)" passed={hasNumber} />
            <RuleItem label="At least one special character (!@#$%^&*)" passed={hasSpecial} />
          </View>

          <AppButton
            title="Activate Account & Sign In"
            onPress={handleActivate}
            loading={loading}
            fullWidth
            size="lg"
            rightIcon="check"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const RuleItem = ({ label, passed }: { label: string; passed: boolean }) => {
  return (
    <View style={styles.ruleRow}>
      <Icon
        name={passed ? 'check-circle' : 'square'}
        size={14}
        color={passed ? '#16A34A' : '#94A3B8'}
      />
      <AppText
        variant="caption"
        style={{
          marginLeft: 6,
          color: passed ? '#16A34A' : '#64748B',
          fontWeight: passed ? '600' : '400',
        }}
      >
        {label}
      </AppText>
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
  strengthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  barTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
  },
  barFill: {
    height: '100%',
  },
  checklistContainer: {},
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
});

export default SetPasswordScreen;
