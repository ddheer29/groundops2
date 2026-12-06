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

export const InvitationAcceptanceScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const [inviteCode, setInviteCode] = useState<string>(
    route.params?.inviteCode || 'GRO-INV-2026-9941'
  );
  const [email, setEmail] = useState<string>(
    route.params?.email || 'alex@groundops.demo'
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!inviteCode.trim()) {
      setError('Please enter your invitation code.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your invited email address.');
      return;
    }

    setLoading(true);
    await new Promise<void>(res => setTimeout(() => res(), 600));
    setLoading(false);

    navigation.navigate('SetPasswordScreen', { email, token: inviteCode });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Enterprise Invitation" showBack onBack={() => navigation.goBack()} />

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
            styles.banner,
            {
              backgroundColor: colors.infoLight,
              borderRadius: borderRadius.xl,
              padding: spacing.lg,
              marginBottom: spacing.xl,
            },
          ]}
        >
          <Icon name="mail" size={28} color={colors.info} />
          <View style={{ marginLeft: spacing.md, flex: 1 }}>
            <AppText variant="h4" weight="700" style={{ color: colors.textPrimary }}>
              Technician Account Activation
            </AppText>
            <AppText variant="bodySmall" color="secondary" style={{ marginTop: 2 }}>
              Only company administrators can issue technician invitations. Enter your received invite credentials to set up your password.
            </AppText>
          </View>
        </View>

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
          <AppText variant="h3" weight="700" style={{ marginBottom: spacing.xs }}>
            Verify Invitation
          </AppText>
          <AppText variant="bodySmall" color="secondary" style={{ marginBottom: spacing.lg }}>
            Check your corporate invitation email for your 12-character one-time token.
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
            label="Invitation Code / Token"
            placeholder="GRO-INV-XXXX-XXXX"
            value={inviteCode}
            onChangeText={t => {
              setInviteCode(t);
              setError(null);
            }}
            autoCapitalize="characters"
            leftIcon="shield"
          />

          <AppInput
            label="Designated Work Email"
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

          <View
            style={[
              styles.infoCallout,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                padding: spacing.md,
                marginBottom: spacing.lg,
              },
            ]}
          >
            <View style={styles.statusRow}>
              <View style={[styles.dot, { backgroundColor: colors.success }]} />
              <AppText variant="caption" weight="700" style={{ color: colors.success }}>
                INVITATION ACTIVE & VALID
              </AppText>
            </View>
            <AppText variant="caption" color="secondary" style={{ marginTop: 4 }}>
              Assigned Role: Senior Field Technician (HVAC & Critical Infrastructure)
            </AppText>
          </View>

          <AppButton
            title="Continue & Create Password"
            onPress={handleContinue}
            loading={loading}
            fullWidth
            size="lg"
            rightIcon="chevron-right"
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  card: {
    width: '100%',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoCallout: {
    borderLeftWidth: 3,
    borderLeftColor: '#16A34A',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
});

export default InvitationAcceptanceScreen;
