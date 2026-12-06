import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { currentTechnician } from '../../data/technicians';
import { DocumentItem } from '../../types/user';
import AppText from '../../components/common/AppText';
import AppModal from '../../components/common/AppModal';
import AppButton from '../../components/common/AppButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import FilterChips, { FilterOption } from '../../components/common/FilterChips';
import Icon from '../../components/common/Icon';

export const DocumentsScreen = () => {
  const { colors, spacing, borderRadius, shadows } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const docs = currentTechnician.documents;

  const filterOptions: FilterOption[] = [
    { id: 'all', label: 'All Files', count: docs.length },
    { id: 'certificate', label: 'Certificates', count: docs.filter(d => d.category === 'certificate').length },
    { id: 'manual', label: 'SOP Manuals', count: docs.filter(d => d.category === 'manual').length },
    { id: 'safety', label: 'Safety', count: docs.filter(d => d.category === 'safety').length },
    { id: 'employment', label: 'Employment', count: docs.filter(d => d.category === 'employment').length },
  ];

  const filteredDocs = useMemo(() => {
    if (selectedCat === 'all') return docs;
    return docs.filter(d => d.category === selectedCat);
  }, [docs, selectedCat]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Field Technical Documents"
        subtitle={`${docs.length} offline manuals & forms`}
        showBack
      />

      <View style={{ marginVertical: spacing.xs }}>
        <FilterChips
          options={filterOptions}
          selectedId={selectedCat}
          onSelect={setSelectedCat}
        />
      </View>

      <FlatList
        data={filteredDocs}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.xs,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setPreviewDoc(item)}
            style={[
              styles.docCard,
              {
                backgroundColor: colors.surface,
                borderRadius: borderRadius.xl,
                padding: spacing.md,
                marginBottom: spacing.sm,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                ...shadows.sm,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: colors.secondary + '15',
                  borderRadius: borderRadius.md,
                },
              ]}
            >
              <Icon name="file-text" size={22} color={colors.secondary} />
            </View>

            <View style={{ marginLeft: 12, flex: 1 }}>
              <AppText variant="bodySmall" weight="700" numberOfLines={1}>
                {item.name}
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 2 }}>
                {item.size} • Updated: {item.updatedAt}
              </AppText>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => Alert.alert('Saved Offline', `${item.name} cached to storage.`)}
              style={{ padding: spacing.xs }}
            >
              <Icon name="download" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* Document Preview Modal */}
      {previewDoc && (
        <AppModal
          visible={!!previewDoc}
          title="Document Viewer"
          onClose={() => setPreviewDoc(null)}
        >
          <View style={styles.modalContent}>
            <View
              style={[
                styles.docPreviewCanvas,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderRadius: borderRadius.lg,
                  borderColor: colors.border,
                },
              ]}
            >
              <Icon name="file-text" size={48} color={colors.secondary} />
              <AppText variant="h4" weight="700" align="center" style={{ marginTop: 12 }}>
                {previewDoc.name}
              </AppText>
              <AppText variant="caption" color="secondary" style={{ marginTop: 4 }}>
                Internal GroundOps Document • {previewDoc.size}
              </AppText>
              <AppText variant="caption" color="tertiary" style={{ marginTop: 2 }}>
                Category: {previewDoc.category.toUpperCase()}
              </AppText>
            </View>

            <AppButton
              title="Download & Open Document"
              variant="primary"
              size="md"
              leftIcon="download"
              fullWidth
              onPress={() => {
                Alert.alert('Opened Document', `Simulating native PDF rendering for ${previewDoc.name}.`);
                setPreviewDoc(null);
              }}
              style={{ marginTop: spacing.md }}
            />
          </View>
        </AppModal>
      )}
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
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    alignItems: 'center',
  },
  docPreviewCanvas: {
    width: '100%',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});

export default DocumentsScreen;
