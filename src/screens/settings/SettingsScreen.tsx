import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../../components/common/AppText';
import ScreenHeader from '../../components/common/ScreenHeader';
import Icon, { IconName } from '../../components/common/Icon';

export const SettingsScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Settings" showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs, letterSpacing: 0.8 }}>
          APPLICATION CONFIGURATION
        </AppText>

        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.surface,
              borderRadius: borderRadius.xl,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              marginBottom: spacing.xl,
            },
          ]}
        >
          <SettingsRow
            icon="sliders"
            title="Display & Preferences"
            subtitle="Theme mode, Language, Date/Time formats"
            onPress={() => navigation.navigate('PreferencesScreen')}
          />
          <SettingsRow
            icon="shield"
            title="Security & Authentication"
            subtitle="Change password, Biometrics, Active sessions"
            onPress={() => navigation.navigate('SecurityScreen')}
          />
          <SettingsRow
            icon="refresh-cw"
            title="Sync & Offline Storage"
            subtitle="Queue status, Diagnostics cache, Server sync"
            onPress={() => navigation.navigate('SyncCentreScreen')}
          />
          <SettingsRow
            icon="info"
            title="About GroundOps"
            subtitle="App version, Terms, Support contact"
            onPress={() => navigation.navigate('AboutScreen')}
            isLast
          />
        </View>
      </ScrollView>
    </View>
  );
};

const SettingsRow = ({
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
        styles.row,
        {
          padding: spacing.lg,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: colors.borderSubtle,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: colors.surfaceSubtle, borderRadius: borderRadius.md },
        ]}
      >
        <Icon name={icon} size={20} color={colors.textPrimary} />
      </View>

      <View style={{ marginLeft: 14, flex: 1 }}>
        <AppText variant="bodyMedium" weight="700">
          {title}
        </AppText>
        <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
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
  content: {
    flexGrow: 1,
  },
  menuCard: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SettingsScreen;
