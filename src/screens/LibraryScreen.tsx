import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, TextInput, Alert } from 'react-native';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { useAppStore } from '../store/useAppStore';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing } from '../theme/designSystem';
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';

type SortOption = 'newest' | 'oldest' | 'name';

export default function LibraryScreen() {
  const documents = useDocumentsStore((s) => s.documents);
  const removeDocument = useDocumentsStore((s) => s.removeDocument);
  const { viewMode } = useAppStore();
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showSortOptions, setShowSortOptions] = useState(false);

  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = documents.filter(doc =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.createdAt - b.createdAt);
        break;
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return filtered;
  }, [documents, searchQuery, sortBy]);

  const handleDeleteDocument = (id: string, title: string) => {
    Alert.alert(
      'Delete Document',
      `Are you sure you want to delete "${title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => removeDocument(id) },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  const renderListItem = ({ item }: any) => (
    <Pressable
      style={styles.row}
      onPress={() => navigation.navigate('DocumentDetail' as never, { id: item.id } as never)}
      onLongPress={() => handleDeleteDocument(item.id, item.title)}
    >
      {item.thumbnailPath ? (
        <Image source={{ uri: item.thumbnailPath }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPlaceholder]}>
          <Ionicons name="document" size={24} color={colors.textSecondary} />
        </View>
      )}
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.rowSub}>
          {item.pageCount} page{item.pageCount !== 1 ? 's' : ''} • {formatDate(item.createdAt)}
        </Text>
      </View>
      <Pressable
        style={styles.deleteButton}
        onPress={() => handleDeleteDocument(item.id, item.title)}
      >
        <Ionicons name="trash-outline" size={20} color={colors.error} />
      </Pressable>
    </Pressable>
  );

  const renderGridItem = ({ item }: any) => (
    <Pressable
      style={styles.gridItem}
      onPress={() => navigation.navigate('DocumentDetail' as never, { id: item.id } as never)}
      onLongPress={() => handleDeleteDocument(item.id, item.title)}
    >
      {item.thumbnailPath ? (
        <Image source={{ uri: item.thumbnailPath }} style={styles.gridThumb} />
      ) : (
        <View style={[styles.gridThumb, styles.gridThumbPlaceholder]}>
          <Ionicons name="document" size={32} color={colors.textSecondary} />
        </View>
      )}
      <View style={styles.gridContent}>
        <Text style={styles.gridTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.gridSub}>
          {item.pageCount} page{item.pageCount !== 1 ? 's' : ''}
        </Text>
      </View>
      <Pressable
        style={styles.gridDeleteButton}
        onPress={() => handleDeleteDocument(item.id, item.title)}
      >
        <Ionicons name="trash-outline" size={16} color={colors.error} />
      </Pressable>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.count}>{filteredAndSortedDocuments.length} documents</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search documents..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        <Pressable
          style={styles.sortButton}
          onPress={() => setShowSortOptions(!showSortOptions)}
        >
          <Ionicons name="filter" size={20} color={colors.primary} />
        </Pressable>
      </View>

      {showSortOptions && (
        <View style={styles.sortOptions}>
          {[
            { key: 'newest', label: 'Newest First', icon: 'time-outline' },
            { key: 'oldest', label: 'Oldest First', icon: 'time-outline' },
            { key: 'name', label: 'Name A-Z', icon: 'text-outline' },
          ].map((option) => (
            <Pressable
              key={option.key}
              style={[styles.sortOption, sortBy === option.key && styles.sortOptionActive]}
              onPress={() => {
                setSortBy(option.key as SortOption);
                setShowSortOptions(false);
              }}
            >
              <Ionicons
                name={option.icon}
                size={16}
                color={sortBy === option.key ? colors.primary : colors.textSecondary}
              />
              <Text style={[styles.sortOptionText, sortBy === option.key && styles.sortOptionTextActive]}>
                {option.label}
              </Text>
              {sortBy === option.key && (
                <Ionicons name="checkmark" size={16} color={colors.primary} />
              )}
            </Pressable>
          ))}
        </View>
      )}

      {filteredAndSortedDocuments.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="document-outline" size={64} color={colors.textSecondary} />
          <Text style={styles.emptyTitle}>
            {searchQuery ? 'No documents found' : 'No documents yet'}
          </Text>
          <Text style={styles.emptySubtitle}>
            {searchQuery
              ? 'Try adjusting your search terms'
              : 'Tap the scan button to create your first document'
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredAndSortedDocuments}
          keyExtractor={(item) => item.id}
          numColumns={viewMode === 'grid' ? 2 : 1}
          key={viewMode} // Force re-render when view mode changes
          contentContainerStyle={viewMode === 'grid' ? styles.gridContainer : styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={viewMode === 'grid' ? renderGridItem : renderListItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  count: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  sortButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  sortOptions: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sortOptionActive: {
    backgroundColor: `${colors.primary}10`,
  },
  sortOptionText: {
    flex: 1,
    fontSize: 16,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  sortOptionTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  listContainer: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  gridContainer: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  rowContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  thumb: {
    width: 48,
    height: 64,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  thumbPlaceholder: {
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  rowSub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  deleteButton: {
    padding: spacing.xs,
  },
  gridItem: {
    flex: 1,
    margin: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gridThumb: {
    width: '100%',
    aspectRatio: 3/4,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.border,
  },
  gridThumbPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContent: {
    padding: spacing.sm,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  gridSub: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  gridDeleteButton: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});


