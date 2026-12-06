import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import SearchBar from '../../components/common/SearchBar';
import JobCard from '../../components/cards/JobCard';
import ScreenHeader from '../../components/common/ScreenHeader';
import EmptyState from '../../components/common/EmptyState';

export const JobHistoryScreen = () => {
  const { colors, spacing } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { jobs } = useJobs();

  const [search, setSearch] = useState('');

  const completedJobs = useMemo(() => {
    let list = jobs.filter(j => j.status === 'completed');
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        j =>
          j.id.toLowerCase().includes(q) ||
          j.title.toLowerCase().includes(q) ||
          j.equipmentName.toLowerCase().includes(q)
      );
    }
    return list;
  }, [jobs, search]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Completed Job History"
        subtitle={`${completedJobs.length} past service reports`}
        showBack
      />

      <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search completed jobs, equipment..."
        />
      </View>

      <FlatList
        data={completedJobs}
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
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="clock"
            title="No Completed Jobs"
            description="No matching archived work orders found."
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

export default JobHistoryScreen;
