import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockActivities } from '../../data/activities';
import ScreenHeader from '../../components/common/ScreenHeader';
import FilterChips, { FilterOption } from '../../components/common/FilterChips';
import TimelineItem from '../../components/cards/TimelineItem';
import EmptyState from '../../components/common/EmptyState';

export const ActivityHistoryScreen = () => {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filterOptions: FilterOption[] = [
    { id: 'all', label: 'All History', count: mockActivities.length },
    { id: 'status_change', label: 'Status Updates', count: mockActivities.filter(a => a.category === 'status_change').length },
    { id: 'job_update', label: 'Dispatches', count: mockActivities.filter(a => a.category === 'job_update').length },
    { id: 'checklist', label: 'Checklists', count: mockActivities.filter(a => a.category === 'checklist').length },
    { id: 'note', label: 'Notes', count: mockActivities.filter(a => a.category === 'note').length },
    { id: 'sync', label: 'Sync Logs', count: mockActivities.filter(a => a.category === 'sync').length },
  ];

  const filteredList = useMemo(() => {
    if (selectedCategory === 'all') return mockActivities;
    return mockActivities.filter(a => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Activity Log History"
        subtitle={`${filteredList.length} chronological events`}
        showBack
      />

      <View style={{ marginVertical: spacing.xs }}>
        <FilterChips
          options={filterOptions}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      <FlatList
        data={filteredList}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <TimelineItem
            title={item.title}
            description={item.description}
            timestamp={`${item.date} • ${item.timestamp}`}
            badge={item.badge}
            isLast={index === filteredList.length - 1}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.sm,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="clock"
            title="No Activity Found"
            description="No logs recorded under this category filter."
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
});

export default ActivityHistoryScreen;
