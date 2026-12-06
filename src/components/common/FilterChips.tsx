import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from './AppText';

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FilterChipsProps {
  options: FilterOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  style?: ViewStyle;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  options,
  selectedId,
  onSelect,
  style,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <View style={style}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: spacing.lg },
        ]}
      >
        {options.map(option => {
          const isSelected = option.id === selectedId;
          return (
            <TouchableOpacity
              key={option.id}
              activeOpacity={0.7}
              onPress={() => onSelect(option.id)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.border,
                  borderRadius: borderRadius.round,
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.xs,
                  marginRight: spacing.sm,
                },
              ]}
            >
              <AppText
                variant="caption"
                weight={isSelected ? '700' : '500'}
                style={{
                  color: isSelected ? colors.textInverse : colors.textSecondary,
                }}
              >
                {option.label}
              </AppText>

              {typeof option.count === 'number' && (
                <View
                  style={[
                    styles.countBadge,
                    {
                      backgroundColor: isSelected
                        ? 'rgba(255, 255, 255, 0.25)'
                        : colors.surfaceSubtle,
                      borderRadius: borderRadius.round,
                      marginLeft: spacing.xs,
                    },
                  ]}
                >
                  <AppText
                    variant="caption"
                    style={{
                      fontSize: 10,
                      fontWeight: '700',
                      color: isSelected ? colors.textInverse : colors.textTertiary,
                    }}
                  >
                    {option.count}
                  </AppText>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  countBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
});

export default FilterChips;
