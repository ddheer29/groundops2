import React, { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  isPassword = false,
  containerStyle,
  secureTextEntry,
  ...props
}) => {
  const { colors, borderRadius, spacing } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!isPassword);

  const isSecure = isPassword ? !showPassword : secureTextEntry;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText variant="caption" color="secondary" weight="600" style={{ marginBottom: spacing.xs }}>
          {label}
        </AppText>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : isFocused ? colors.secondary : colors.border,
            borderRadius: borderRadius.md,
            paddingHorizontal: spacing.md,
          },
          props.multiline ? { minHeight: 90, alignItems: 'flex-start', paddingTop: spacing.sm } : { height: 48 },
        ]}
      >
        {leftIcon && (
          <View style={{ marginRight: spacing.sm }}>
            <Icon
              name={leftIcon}
              size={18}
              color={error ? colors.danger : isFocused ? colors.secondary : colors.textTertiary}
            />
          </View>
        )}

        <TextInput
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[
            styles.input,
            {
              color: colors.textPrimary,
              fontSize: 14,
            },
            props.multiline ? { textAlignVertical: 'top' } : {},
          ]}
          {...props}
        />

        {isPassword ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowPassword(prev => !prev)}
            style={{ padding: spacing.xs }}
          >
            <Icon
              name={showPassword ? 'eye-off' : 'eye'}
              size={18}
              color={colors.textTertiary}
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            style={{ padding: spacing.xs }}
          >
            <Icon name={rightIcon} size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <AppText variant="caption" color="danger" style={{ marginTop: spacing.xxs }}>
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" color="tertiary" style={{ marginTop: spacing.xxs }}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
  },
  input: {
    flex: 1,
    height: '100%',
    padding: 0,
  },
});

export default AppInput;
