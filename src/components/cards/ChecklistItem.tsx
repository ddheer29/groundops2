import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import Icon from '../common/Icon';
import { ChecklistItemType } from '../../types/job';

interface ChecklistItemProps {
  item: ChecklistItemType;
  onToggle: () => void;
  onAddNote?: () => void;
  style?: ViewStyle;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({
  item,
  onToggle,
  onAddNote,
  style,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: item.completed ? colors.success + '40' : colors.borderSubtle,
          borderRadius: borderRadius.lg,
          padding: spacing.md,
          marginBottom: spacing.sm,
        },
        style,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onToggle}
        style={styles.mainRow}
      >
        <View
          style={[
            styles.checkbox,
            {
              borderColor: item.completed ? colors.success : colors.border,
              backgroundColor: item.completed ? colors.success : 'transparent',
              borderRadius: borderRadius.sm,
            },
          ]}
        >
          {item.completed && <Icon name="check" size={14} color="#FFFFFF" strokeWidth={3} />}
        </View>

        <View style={styles.textCol}>
          <View style={styles.titleRow}>
            <AppText
              variant="bodyMedium"
              weight="600"
              style={[
                { flex: 1 },
                item.completed
                  ? { textDecorationLine: 'line-through', color: colors.textTertiary }
                  : {},
              ]}
            >
              {item.title}
            </AppText>
            {item.isMandatory && (
              <AppText
                variant="caption"
                style={{ color: colors.danger, fontWeight: '700', marginLeft: 4 }}
              >
                *Required
              </AppText>
            )}
          </View>

          {item.instruction && (
            <AppText
              variant="bodySmall"
              color="secondary"
              style={{ marginTop: 2 }}
            >
              {item.instruction}
            </AppText>
          )}
        </View>
      </TouchableOpacity>

      {item.notes && (
        <View
          style={[
            styles.noteBox,
            {
              backgroundColor: colors.surfaceSubtle,
              borderRadius: borderRadius.md,
              marginTop: spacing.sm,
              padding: spacing.sm,
            },
          ]}
        >
          <AppText variant="caption" color="secondary">
            Note: {item.notes}
          </AppText>
        </View>
      )}

      {onAddNote && !item.notes && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onAddNote}
          style={[styles.addNoteBtn, { marginTop: spacing.xs }]}
        >
          <Icon name="edit-3" size={12} color={colors.secondary} />
          <AppText
            variant="caption"
            weight="600"
            style={{ color: colors.secondary, marginLeft: 4 }}
          >
            Add Task Note
          </AppText>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  textCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noteBox: {
    marginLeft: 34,
  },
  addNoteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 34,
    paddingVertical: 2,
  },
});

export default ChecklistItem;
