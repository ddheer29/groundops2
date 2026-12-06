import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import { useNotifications } from '../../context/NotificationsContext';
import AppText from '../../components/common/AppText';
import SearchBar from '../../components/common/SearchBar';
import FilterChips, { FilterOption } from '../../components/common/FilterChips';
import JobCard from '../../components/cards/JobCard';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

export const JobsListScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { jobs } = useJobs();
  const { unreadCount } = useNotifications();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>(
    route.params?.filterStatus || 'all'
  );
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date');
  const [refreshing, setRefreshing] = useState(false);

  const filterOptions: FilterOption[] = useMemo(() => {
    return [
      { id: 'all', label: 'All', count: jobs.length },
      { id: 'assigned', label: 'Assigned', count: jobs.filter(j => j.status === 'assigned').length },
      { id: 'accepted', label: 'Accepted', count: jobs.filter(j => j.status === 'accepted').length },
      { id: 'in_progress', label: 'In Progress', count: jobs.filter(j => j.status === 'in_progress').length },
      { id: 'on_hold', label: 'On Hold', count: jobs.filter(j => j.status === 'on_hold').length },
      { id: 'completed', label: 'Completed', count: jobs.filter(j => j.status === 'completed').length },
      { id: 'cancelled', label: 'Cancelled', count: jobs.filter(j => j.status === 'cancelled').length },
    ];
  }, [jobs]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filteredJobs = useMemo(() => {
    let result = jobs;

    // Apply Filter Tab
    if (selectedFilter !== 'all') {
      result = result.filter(j => j.status === selectedFilter);
    }

    // Apply Search
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        j =>
          j.id.toLowerCase().includes(q) ||
          j.title.toLowerCase().includes(q) ||
          j.equipmentName.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q) ||
          j.address.toLowerCase().includes(q)
      );
    }

    // Apply Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'priority') {
        const pOrder: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 };
        return (pOrder[b.priority] || 0) - (pOrder[a.priority] || 0);
      }
      if (sortBy === 'status') {
        return a.status.localeCompare(b.status);
      }
      return a.scheduledDate.localeCompare(b.scheduledDate);
    });
  }, [jobs, selectedFilter, searchQuery, sortBy]);

  const cycleSort = () => {
    setSortBy(prev => (prev === 'date' ? 'priority' : prev === 'priority' ? 'status' : 'date'));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View
        style={[
          styles.headerBar,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.borderSubtle,
            paddingTop: Math.max(insets.top, 12),
            paddingBottom: 12,
            paddingHorizontal: spacing.lg,
          },
        ]}
      >
        <View>
          <AppText variant="h2" weight="700">
            Work Orders
          </AppText>
          <AppText variant="caption" color="secondary">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'task' : 'tasks'} found
          </AppText>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('JobHistoryScreen')}
            style={[
              styles.headerBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
                marginRight: spacing.sm,
              },
            ]}
          >
            <Icon name="clock" size={18} color={colors.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('NotificationCentreScreen')}
            style={[
              styles.headerBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: borderRadius.md,
              },
            ]}
          >
            <Icon name="bell" size={18} color={colors.textPrimary} />
            {unreadCount > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: colors.danger,
                    borderRadius: borderRadius.round,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  color="inverse"
                  style={{ fontSize: 9, fontWeight: '700' }}
                >
                  {unreadCount}
                </AppText>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search and Sort Row */}
      <View style={[styles.searchRow, { paddingHorizontal: spacing.lg, paddingTop: spacing.md }]}>
        <View style={{ flex: 1, marginRight: spacing.sm }}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search jobs, equipment, site..."
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={cycleSort}
          style={[
            styles.sortBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: borderRadius.lg,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <Icon name="sliders" size={16} color={colors.secondary} />
          <AppText
            variant="caption"
            weight="700"
            style={{ color: colors.secondary, marginLeft: 4 }}
          >
            {sortBy.toUpperCase()}
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Filter Chips Bar */}
      <View style={{ marginVertical: spacing.xs }}>
        <FilterChips
          options={filterOptions}
          selectedId={selectedFilter}
          onSelect={setSelectedFilter}
        />
      </View>

      {/* Jobs FlatList */}
      <FlatList
        data={filteredJobs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onPress={() => navigation.navigate('JobDetailsScreen', { jobId: item.id })}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.xs,
            paddingBottom: insets.bottom + 90,
          },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.secondary}
            colors={[colors.secondary]}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon="briefcase"
            title="No Maintenance Jobs"
            description={
              searchQuery
                ? `No jobs match "${searchQuery}". Clear your search query or reset filter.`
                : 'No work orders available under this filter category.'
            }
            actionTitle={searchQuery ? 'Clear Search' : 'Reset Filter'}
            onActionPress={() => {
              setSearchQuery('');
              setSelectedFilter('all');
            }}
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
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortBtn: {
    height: 44,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
  },
});

export default JobsListScreen;
