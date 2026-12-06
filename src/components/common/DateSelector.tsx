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

interface DateItem {
  dateString: string; // YYYY-MM-DD
  dayName: string;    // Mon, Tue
  dayNumber: string;  // 08, 09
  isToday?: boolean;
}

interface DateSelectorProps {
  dates: DateItem[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  style?: ViewStyle;
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  dates,
  selectedDate,
  onSelectDate,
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
        {dates.map(item => {
          const isSelected = item.dateString === selectedDate;
          return (
            <TouchableOpacity
              key={item.dateString}
              activeOpacity={0.7}
              onPress={() => onSelectDate(item.dateString)}
              style={[
                styles.dateCard,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.border,
                  borderRadius: borderRadius.lg,
                  paddingVertical: spacing.md,
                  paddingHorizontal: spacing.md,
                  marginRight: spacing.sm,
                },
              ]}
            >
              <AppText
                variant="caption"
                weight="600"
                style={{
                  color: isSelected ? colors.textInverse : colors.textTertiary,
                  marginBottom: 4,
                }}
              >
                {item.dayName}
              </AppText>

              <AppText
                variant="h3"
                weight="700"
                style={{
                  color: isSelected ? colors.textInverse : colors.textPrimary,
                }}
              >
                {item.dayNumber}
              </AppText>

              {item.isToday && (
                <View
                  style={[
                    styles.todayDot,
                    {
                      backgroundColor: isSelected
                        ? colors.textInverse
                        : colors.secondary,
                    },
                  ]}
                />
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
    paddingVertical: 6,
  },
  dateCard: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 54,
    borderWidth: 1,
  },
  todayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
});

export default DateSelector;
