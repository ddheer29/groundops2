import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { mockAssets } from '../../data/assets';
import AppText from '../../components/common/AppText';
import SearchBar from '../../components/common/SearchBar';
import FilterChips, { FilterOption } from '../../components/common/FilterChips';
import AssetCard from '../../components/cards/AssetCard';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

export const AssetsListScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filterOptions: FilterOption[] = useMemo(() => {
    return [
      { id: 'all', label: 'All Equipment', count: mockAssets.length },
      { id: 'operational', label: 'Operational', count: mockAssets.filter(a => a.status === 'operational').length },
      { id: 'under_maintenance', label: 'In Maintenance', count: mockAssets.filter(a => a.status === 'under_maintenance').length },
      { id: 'faulty', label: 'Faulty', count: mockAssets.filter(a => a.status === 'faulty').length },
      { id: 'retired', label: 'Retired', count: mockAssets.filter(a => a.status === 'retired').length },
    ];
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filteredAssets = useMemo(() => {
    let list = mockAssets;

    if (selectedStatus !== 'all') {
      list = list.filter(a => a.status === selectedStatus);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        a =>
          a.name.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.serialNumber.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.brand.toLowerCase().includes(q)
      );
    }

    return list;
  }, [selectedStatus, search]);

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
            Equipment & Assets
          </AppText>
          <AppText variant="caption" color="secondary">
            {filteredAssets.length} tracked assets in database
          </AppText>
        </View>

        {/* Scan QR Shortcut in Header */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => navigation.navigate('QRScannerScreen')}
          style={[
            styles.scanBtn,
            {
              backgroundColor: colors.primary,
              borderRadius: borderRadius.lg,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <Icon name="qr-code" size={18} color="#FFFFFF" />
          <AppText
            variant="caption"
            weight="700"
            color="inverse"
            style={{ marginLeft: 6 }}
          >
            Scan QR
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Search Input */}
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search asset ID, model, serial no, floor..."
        />
      </View>

      {/* Filter Chips Bar */}
      <View style={{ marginVertical: spacing.xs }}>
        <FilterChips
          options={filterOptions}
          selectedId={selectedStatus}
          onSelect={setSelectedStatus}
        />
      </View>

      {/* Assets FlatList */}
      <FlatList
        data={filteredAssets}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <AssetCard
            asset={item}
            onPress={() => navigation.navigate('AssetDetailsScreen', { assetId: item.id })}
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
            icon="layers"
            title="No Equipment Found"
            description={
              search
                ? `No assets match "${search}". Try adjusting your keywords.`
                : 'No assets registered under this status category.'
            }
            actionTitle={search ? 'Clear Search' : undefined}
            onActionPress={() => setSearch('')}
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
  scanBtn: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
  },
});

export default AssetsListScreen;
