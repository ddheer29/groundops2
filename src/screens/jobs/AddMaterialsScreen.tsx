import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useJobs } from '../../context/JobsContext';
import { mockSpareParts } from '../../data/materials';
import { SparePart } from '../../types/material';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import SearchBar from '../../components/common/SearchBar';
import Icon from '../../components/common/Icon';

export const AddMaterialsScreen = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { getJobById, addJobMaterial, removeJobMaterial } = useJobs();

  const jobId = route.params?.jobId;
  const job = getJobById(jobId);

  const [search, setSearch] = useState('');
  const [quantities, setQuantities] = useState<{ [partId: string]: number }>({});

  const filteredParts = useMemo(() => {
    if (!search.trim()) return mockSpareParts;
    const q = search.toLowerCase().trim();
    return mockSpareParts.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.partNumber.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [search]);

  const getQty = (partId: string) => quantities[partId] || 1;

  const handleQtyChange = (partId: string, delta: number) => {
    const current = getQty(partId);
    const updated = Math.max(1, current + delta);
    setQuantities(prev => ({ ...prev, [partId]: updated }));
  };

  const handleAddPart = (part: SparePart) => {
    if (!job) return;
    const qty = getQty(part.id);
    addJobMaterial(job.id, {
      materialId: part.id,
      name: part.name,
      partNumber: part.partNumber,
      quantity: qty,
      unit: part.unit,
      unitCost: part.unitCost,
    });
    Alert.alert('Material Added', `${qty} ${part.unit} of ${part.name} added to job bill of materials.`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Log Spare Parts & Materials" subtitle={job?.id} showBack />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: spacing.lg,
            paddingBottom: insets.bottom + spacing.xxl,
          },
        ]}
      >
        {/* Already Used Materials Summary */}
        {job && job.materials.length > 0 && (
          <View
            style={[
              styles.summaryBox,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.lg,
                marginBottom: spacing.lg,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <View style={styles.sumHeader}>
              <AppText variant="h4" weight="700">
                Materials Billed to Job ({job.materials.length})
              </AppText>
            </View>

            {job.materials.map(item => (
              <View key={item.id} style={styles.billedRow}>
                <View style={{ flex: 1 }}>
                  <AppText variant="bodySmall" weight="700">
                    {item.name}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    SKU: {item.partNumber} • {item.quantity} {item.unit} @ ${item.unitCost}
                  </AppText>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => removeJobMaterial(job.id, item.id)}
                  style={{ padding: spacing.xs }}
                >
                  <Icon name="trash-2" size={16} color={colors.danger} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Search Catalog */}
        <AppText variant="caption" color="secondary" weight="700" style={{ marginBottom: spacing.xs }}>
          SEARCH INVENTORY CATALOG
        </AppText>

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search spare parts by name, SKU..."
        />

        <View style={{ marginTop: spacing.md }}>
          {filteredParts.map(part => {
            const qty = getQty(part.id);
            return (
              <View
                key={part.id}
                style={[
                  styles.partCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.borderSubtle,
                    borderRadius: borderRadius.lg,
                    padding: spacing.md,
                    marginBottom: spacing.sm,
                  },
                ]}
              >
                <View style={styles.partTop}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <AppText variant="caption" color="brand" weight="700">
                      {part.category.toUpperCase()} • SKU: {part.partNumber}
                    </AppText>
                    <AppText variant="bodyMedium" weight="700" style={{ marginTop: 2 }}>
                      {part.name}
                    </AppText>
                    <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                      ${part.unitCost.toFixed(2)} / {part.unit} • {part.inStock} in stock
                    </AppText>
                  </View>
                </View>

                <View style={styles.actionRow}>
                  <View style={styles.qtyContainer}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleQtyChange(part.id, -1)}
                      style={[
                        styles.qtyBtn,
                        { backgroundColor: colors.surfaceSubtle, borderRadius: borderRadius.sm },
                      ]}
                    >
                      <Icon name="minus" size={14} color={colors.textPrimary} />
                    </TouchableOpacity>

                    <AppText variant="bodyMedium" weight="700" style={{ marginHorizontal: 12 }}>
                      {qty}
                    </AppText>

                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleQtyChange(part.id, 1)}
                      style={[
                        styles.qtyBtn,
                        { backgroundColor: colors.surfaceSubtle, borderRadius: borderRadius.sm },
                      ]}
                    >
                      <Icon name="plus" size={14} color={colors.textPrimary} />
                    </TouchableOpacity>
                  </View>

                  <AppButton
                    title="Add to Job"
                    variant="secondary"
                    size="sm"
                    leftIcon="plus"
                    onPress={() => handleAddPart(part)}
                  />
                </View>
              </View>
            );
          })}
        </View>

        <AppButton
          title="Done Adding Materials"
          onPress={() => navigation.goBack()}
          variant="primary"
          size="lg"
          fullWidth
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  summaryBox: {
    width: '100%',
  },
  sumHeader: {
    marginBottom: 8,
  },
  billedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  partCard: {
    borderWidth: 1,
  },
  partTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AddMaterialsScreen;
