import React from 'react';
import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';
import Icon from './Icon';

interface AppBottomSheetProps {
  visible: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const AppBottomSheet: React.FC<AppBottomSheetProps> = ({
  visible,
  title,
  onClose,
  children,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[styles.overlay, { backgroundColor: colors.backdrop }]}>
          <TouchableWithoutFeedback onPress={e => e.stopPropagation()}>
            <View
              style={[
                styles.sheet,
                {
                  backgroundColor: colors.surface,
                  borderTopLeftRadius: borderRadius.xxl,
                  borderTopRightRadius: borderRadius.xxl,
                  padding: spacing.xl,
                  paddingBottom: spacing.xxxl,
                },
              ]}
            >
              <View style={styles.handleContainer}>
                <View
                  style={[
                    styles.handle,
                    { backgroundColor: colors.border },
                  ]}
                />
              </View>

              <View style={styles.header}>
                {title ? (
                  <AppText variant="h3" weight="700">
                    {title}
                  </AppText>
                ) : (
                  <View />
                )}
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onClose}
                  style={{ padding: spacing.xs }}
                >
                  <Icon name="x" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={{ marginTop: spacing.md }}>{children}</View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    maxHeight: '85%',
  },
  handleContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default AppBottomSheet;
