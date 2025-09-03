import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { colors, spacing } from '../theme/designSystem';
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ToolsScreen() {
  const navigation = useNavigation();
  const { isPremium } = useAppStore();
  const documents = useDocumentsStore((s) => s.documents);
  // const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  const tools = [
    {
      id: 'ocr',
      icon: 'text-outline',
      title: 'OCR Text Recognition',
      description: 'Extract text from images and PDFs',
      premium: true,
      action: () => handleOCR(),
    },
    {
      id: 'batch',
      icon: 'copy-outline',
      title: 'Batch Operations',
      description: 'Process multiple documents at once',
      premium: true,
      action: () => handleBatchOperations(),
    },
    {
      id: 'merge',
      icon: 'git-merge-outline',
      title: 'Merge PDFs',
      description: 'Combine multiple PDFs into one',
      premium: true,
      action: () => handleMergePDFs(),
    },
    {
      id: 'split',
      icon: 'git-branch-outline',
      title: 'Split PDF',
      description: 'Split a PDF into separate files',
      premium: true,
      action: () => handleSplitPDF(),
    },
    {
      id: 'compress',
      icon: 'archive-outline',
      title: 'Compress PDF',
      description: 'Reduce PDF file size',
      premium: true,
      action: () => handleCompressPDF(),
    },
    {
      id: 'convert',
      icon: 'swap-horizontal-outline',
      title: 'Format Converter',
      description: 'Convert between different formats',
      premium: false,
      action: () => handleFormatConversion(),
    },
  ];

  const handleOCR = () => {
    if (!isPremium) {
      showPremiumAlert('OCR Text Recognition');
      return;
    }
    Alert.alert('OCR Feature', 'OCR functionality will extract text from your documents. This feature is coming soon!');
  };

  const handleBatchOperations = () => {
    if (!isPremium) {
      showPremiumAlert('Batch Operations');
      return;
    }
    if (documents.length < 2) {
      Alert.alert('Not Enough Documents', 'You need at least 2 documents for batch operations.');
      return;
    }
    navigation.navigate('BatchOperations' as never);
  };

  const handleMergePDFs = () => {
    if (!isPremium) {
      showPremiumAlert('Merge PDFs');
      return;
    }
    Alert.alert('Merge PDFs', 'Select multiple PDFs to combine them into a single document.');
  };

  const handleSplitPDF = () => {
    if (!isPremium) {
      showPremiumAlert('Split PDF');
      return;
    }
    Alert.alert('Split PDF', 'Split a PDF document into separate files by page ranges.');
  };

  const handleCompressPDF = () => {
    if (!isPremium) {
      showPremiumAlert('Compress PDF');
      return;
    }
    Alert.alert('Compress PDF', 'Reduce file size while maintaining quality.');
  };

  const handleFormatConversion = () => {
    Alert.alert(
      'Format Conversion',
      'Convert documents between different formats (PDF, JPG, PNG, etc.)',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Select Document', onPress: () => navigation.navigate('Library' as never) },
      ]
    );
  };

  const showPremiumAlert = (featureName: string) => {
    Alert.alert(
      'Premium Feature',
      `${featureName} is available with PDF Scanner Pro Premium for $4.99/month.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upgrade', onPress: () => navigation.navigate('Profile' as never) },
      ]
    );
  };

  const renderTool = ({ item }: any) => (
    <Pressable
      style={[styles.toolCard, item.premium && !isPremium && styles.toolCardDisabled]}
      onPress={item.action}
    >
      <View style={[styles.toolIcon, { backgroundColor: item.premium ? colors.warning + '20' : colors.primary + '20' }]}>
        <Ionicons
          name={item.icon}
          size={24}
          color={item.premium ? colors.warning : colors.primary}
        />
      </View>
      <View style={styles.toolContent}>
        <View style={styles.toolHeader}>
          <Text style={[styles.toolTitle, item.premium && !isPremium && styles.toolTitleDisabled]}>
            {item.title}
          </Text>
          {item.premium && (
            <View style={styles.premiumBadge}>
              <Ionicons name="star" size={12} color="white" />
              <Text style={styles.premiumBadgeText}>PRO</Text>
            </View>
          )}
        </View>
        <Text style={[styles.toolDescription, item.premium && !isPremium && styles.toolDescriptionDisabled]}>
          {item.description}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={item.premium && !isPremium ? colors.textSecondary : colors.primary}
      />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tools</Text>
        <Text style={styles.subtitle}>Advanced document processing</Text>
      </View>

      {!isPremium && (
        <View style={styles.premiumBanner}>
          <Ionicons name="star" size={20} color={colors.warning} />
          <Text style={styles.premiumBannerText}>
            Unlock all tools with Premium
          </Text>
          <Pressable
            style={styles.upgradeButton}
            onPress={() => navigation.navigate('Profile' as never)}
          >
            <Text style={styles.upgradeButtonText}>Upgrade</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={tools}
        keyExtractor={(item) => item.id}
        renderItem={renderTool}
        contentContainerStyle={styles.toolsList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Document Tools</Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.statsCard}>
              <Text style={styles.statsTitle}>Your Library</Text>
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{documents.length}</Text>
                  <Text style={styles.statLabel}>Documents</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>
                    {documents.reduce((sum, doc) => sum + doc.pageCount, 0)}
                  </Text>
                  <Text style={styles.statLabel}>Total Pages</Text>
                </View>
              </View>
            </View>

            <View style={styles.tipsCard}>
              <Ionicons name="bulb-outline" size={24} color={colors.primary} />
              <View style={styles.tipsContent}>
                <Text style={styles.tipsTitle}>Pro Tip</Text>
                <Text style={styles.tipsText}>
                  Use batch operations to process multiple documents at once and save time.
                </Text>
              </View>
            </View>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '15',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  premiumBannerText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  upgradeButton: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginLeft: spacing.lg,
  },
  toolsList: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toolCardDisabled: {
    opacity: 0.6,
  },
  toolIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  toolContent: {
    flex: 1,
  },
  toolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  toolTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  toolTitleDisabled: {
    color: colors.textSecondary,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginLeft: spacing.sm,
  },
  premiumBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: spacing.xs,
  },
  toolDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  toolDescriptionDisabled: {
    color: colors.textSecondary,
  },
  footer: {
    marginTop: spacing.md,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tipsCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.primary + '10',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  tipsContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  tipsText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});


