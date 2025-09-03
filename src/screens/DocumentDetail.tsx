import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert, ScrollView, Image, TextInput } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
// import RNFS from 'react-native-fs';
import { Share } from 'react-native';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { useAppStore } from '../store/useAppStore';
import { colors, spacing } from '../theme/designSystem';
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function DocumentDetail() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { id } = route.params as { id: string };
  const doc = useDocumentsStore((s) => s.documents.find((d) => d.id === id));
  const { isPremium } = useAppStore();
  const updateDocument = useDocumentsStore((s) => s.updateDocument);
  const removeDocument = useDocumentsStore((s) => s.removeDocument);

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(doc?.title || '');

  if (!doc) {
    return null;
  }

  // const formatFileSize = (bytes: number) => {
  //   if (bytes === 0) return '0 Bytes';
  //   const k = 1024;
  //   const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  //   const i = Math.floor(Math.log(bytes) / Math.log(k));
  //   return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  // };

  // const getFileSize = async () => {
  //   try {
  //     if (doc.pdfPath) {
  //       const stats = await RNFS.stat(doc.pdfPath);
  //       return stats.size;
  //     }
  //   } catch (error) {
  //     console.log('Error getting file size:', error);
  //   }
  //   return 0;
  // };

  const onShare = async () => {
    if (!doc.pdfPath) {
      return Alert.alert('Error', 'PDF file not found');
    }
    try {
      await Share.share({
        url: 'file://' + doc.pdfPath,
        message: `Check out this document: ${doc.title}`,
        title: doc.title,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share document');
    }
  };

  const onEdit = () => {
    navigation.navigate('Editor' as never, { imagePath: doc.thumbnailPath } as never);
  };

  const onDelete = () => {
    Alert.alert(
      'Delete Document',
      `Are you sure you want to delete "${doc.title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          removeDocument(doc.id);
          navigation.goBack();
        }},
      ]
    );
  };

  const onDuplicate = () => {
    if (!isPremium) {
      Alert.alert(
        'Premium Feature',
        'Document duplication is available with PDF Scanner Pro Premium.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Upgrade', onPress: () => navigation.navigate('Profile' as never) },
        ]
      );
      return;
    }
    Alert.alert('Duplicate', 'This feature will create a copy of the document.');
  };

  const onExport = () => {
    Alert.alert(
      'Export Options',
      'Choose export format:',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'PDF', onPress: () => Alert.alert('Export', 'PDF export feature coming soon!') },
        { text: 'Images', onPress: () => Alert.alert('Export', 'Image export feature coming soon!') },
      ]
    );
  };

  const saveTitle = () => {
    if (editedTitle.trim() && editedTitle !== doc.title) {
      updateDocument(doc.id, { title: editedTitle.trim() });
    }
    setIsEditingTitle(false);
  };

  const ActionButton = ({ icon, title, onPress, color = colors.primary, disabled = false }: any) => (
    <Pressable
      style={[styles.actionButton, { borderColor: color }, disabled && styles.actionButtonDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Ionicons name={icon} size={20} color={disabled ? colors.textSecondary : color} />
      <Text style={[styles.actionButtonText, { color: disabled ? colors.textSecondary : color }]}>
        {title}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.thumbnailContainer}>
          {doc.thumbnailPath ? (
            <Image source={{ uri: doc.thumbnailPath }} style={styles.thumbnail} />
          ) : (
            <View style={[styles.thumbnail, styles.thumbnailPlaceholder]}>
              <Ionicons name="document" size={48} color={colors.textSecondary} />
            </View>
          )}
        </View>

        <View style={styles.titleContainer}>
          {isEditingTitle ? (
            <TextInput
              style={styles.titleInput}
              value={editedTitle}
              onChangeText={setEditedTitle}
              onBlur={saveTitle}
              onSubmitEditing={saveTitle}
              autoFocus
              selectTextOnFocus
            />
          ) : (
            <Pressable onPress={() => setIsEditingTitle(true)} style={styles.titlePressable}>
              <Text style={styles.title}>{doc.title}</Text>
              <Ionicons name="pencil" size={16} color={colors.primary} style={styles.pencilIcon} />
            </Pressable>
          )}
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Document Info</Text>

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Created</Text>
              <Text style={styles.infoValue}>
                {new Date(doc.createdAt).toLocaleDateString()} at {new Date(doc.createdAt).toLocaleTimeString()}
              </Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="document-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Pages</Text>
              <Text style={styles.infoValue}>{doc.pageCount} page{doc.pageCount !== 1 ? 's' : ''}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="folder-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Type</Text>
              <Text style={styles.infoValue}>PDF Document</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="server-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Size</Text>
              <Text style={styles.infoValue}>
                {doc.pageCount ? `~${doc.pageCount * 0.1} MB` : 'Unknown'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>Actions</Text>

        <View style={styles.actionsGrid}>
          <ActionButton
            icon="share-outline"
            title="Share"
            onPress={onShare}
            color={colors.secondary}
          />

          <ActionButton
            icon="create-outline"
            title="Edit"
            onPress={onEdit}
            color={colors.warning}
          />

          <ActionButton
            icon="download-outline"
            title="Export"
            onPress={onExport}
            color={colors.success}
          />

          <ActionButton
            icon="copy-outline"
            title="Duplicate"
            onPress={onDuplicate}
            color={colors.primary}
            disabled={!isPremium}
          />

          <ActionButton
            icon="trash-outline"
            title="Delete"
            onPress={onDelete}
            color={colors.error}
          />
        </View>

        {!isPremium && (
          <View style={styles.premiumNotice}>
            <Ionicons name="star" size={16} color={colors.warning} />
            <Text style={styles.premiumNoticeText}>
              Upgrade to Premium to unlock duplicate and advanced editing features
            </Text>
            <Pressable
              style={styles.upgradeButton}
              onPress={() => navigation.navigate('Profile' as never)}
            >
              <Text style={styles.upgradeButtonText}>Upgrade</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={{ height: spacing.xl * 2 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnailContainer: {
    marginBottom: spacing.md,
  },
  thumbnail: {
    width: 120,
    height: 160,
    borderRadius: 12,
    backgroundColor: colors.border,
  },
  thumbnailPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
  },
  titlePressable: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pencilIcon: {
    marginLeft: spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    padding: spacing.sm,
    minWidth: 200,
  },
  infoSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoGrid: {
    gap: spacing.md,
  },
  infoItem: {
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
  infoContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 16,
    color: colors.text,
    marginTop: 2,
  },
  actionsSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    flex: 1,
    minWidth: '45%',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionButtonDisabled: {
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  premiumNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '10',
    borderRadius: 12,
    padding: spacing.md,
    marginTop: spacing.md,
    borderWidth: 1,
    borderColor: colors.warning + '20',
  },
  premiumNoticeText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  upgradeButton: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    marginLeft: spacing.sm,
  },
  upgradeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});


