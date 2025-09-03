import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FAB from '../components/FAB';
import { colors, spacing } from '../theme/designSystem';
import LinearGradient from 'react-native-linear-gradient';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { useAppStore } from '../store/useAppStore';
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function HomeScreen() {
  const navigation = useNavigation();
  const documents = useDocumentsStore((s) => s.documents);
  const { isPremium } = useAppStore();

  const recentDocuments = documents
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

  const stats = {
    totalDocuments: documents.length,
    totalPages: documents.reduce((sum, doc) => sum + doc.pageCount, 0),
    thisWeek: documents.filter(doc => {
      const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      return doc.createdAt > weekAgo;
    }).length,
  };

  const quickActions = [
    {
      icon: 'camera-outline',
      title: 'Scan Document',
      subtitle: 'Take a photo',
      onPress: () => navigation.navigate('Scanner' as never),
      color: colors.primary,
    },
    {
      icon: 'folder-open-outline',
      title: 'Browse Library',
      subtitle: 'View all documents',
      onPress: () => navigation.navigate('Library' as never),
      color: colors.secondary,
    },
    {
      icon: 'construct-outline',
      title: 'Tools',
      subtitle: 'OCR & utilities',
      onPress: () => navigation.navigate('Tools' as never),
      color: colors.warning,
      premium: true,
    },
    {
      icon: 'person-outline',
      title: 'Profile',
      subtitle: 'Settings & stats',
      onPress: () => navigation.navigate('Profile' as never),
      color: colors.textSecondary,
    },
  ];

  const renderRecentDocument = ({ item }: any) => (
    <Pressable
      style={styles.recentItem}
      onPress={() => navigation.navigate('DocumentDetail' as never, { id: item.id } as never)}
    >
      {item.thumbnailPath ? (
        <Image source={{ uri: item.thumbnailPath }} style={styles.recentThumb} />
      ) : (
        <View style={[styles.recentThumb, styles.recentThumbPlaceholder]}>
          <Ionicons name="document" size={20} color={colors.textSecondary} />
        </View>
      )}
      <View style={styles.recentContent}>
        <Text style={styles.recentTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.recentSub}>
          {item.pageCount} page{item.pageCount !== 1 ? 's' : ''} • {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>
    </Pressable>
  );

  const renderQuickAction = (action: any) => (
    <Pressable
      key={action.title}
      style={[styles.actionCard, { borderLeftColor: action.color }]}
      onPress={action.onPress}
      disabled={action.premium && !isPremium}
    >
      <View style={[styles.actionIcon, { backgroundColor: `${action.color}20` }]}>
        <Ionicons name={action.icon} size={24} color={action.color} />
      </View>
      <View style={styles.actionContent}>
        <Text style={styles.actionTitle}>
          {action.title}
          {action.premium && (
            <Ionicons name="star" size={14} color={colors.warning} />
          )}
        </Text>
        <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
      </View>
      {(action.premium && !isPremium) && (
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumText}>PRO</Text>
        </View>
      )}
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.hero}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>PDF Scanner Pro</Text>
            <Text style={styles.heroSub}>Scan, organize, and manage offline</Text>
            {isPremium && (
              <View style={styles.premiumIndicator}>
                <Ionicons name="star" size={16} color={colors.warning} />
                <Text style={styles.premiumIndicatorText}>Premium Active</Text>
              </View>
            )}
          </View>
        </LinearGradient>

        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.totalDocuments}</Text>
            <Text style={styles.statLabel}>Documents</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.totalPages}</Text>
            <Text style={styles.statLabel}>Pages</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.thisWeek}</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Pressable onPress={() => navigation.navigate('Scanner' as never)}>
              <Text style={styles.seeAllText}>Scan Now</Text>
            </Pressable>
          </View>
          <View style={styles.actionsGrid}>
            {quickActions.map(renderQuickAction)}
          </View>
        </View>

        {recentDocuments.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Documents</Text>
              <Pressable onPress={() => navigation.navigate('Library' as never)}>
                <Text style={styles.seeAllText}>See All</Text>
              </Pressable>
            </View>
            <FlatList
              data={recentDocuments}
              keyExtractor={(item) => item.id}
              renderItem={renderRecentDocument}
              showsHorizontalScrollIndicator={false}
              horizontal
              contentContainerStyle={styles.recentList}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Getting Started</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tip}>
              <Ionicons name="camera" size={24} color={colors.primary} />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Take Clear Photos</Text>
                <Text style={styles.tipText}>Ensure good lighting and steady hands for best results</Text>
              </View>
            </View>
            <View style={styles.tip}>
              <Ionicons name="folder" size={24} color={colors.secondary} />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Organize Your Library</Text>
                <Text style={styles.tipText}>Use descriptive names and search to find documents quickly</Text>
              </View>
            </View>
            <View style={styles.tip}>
              <Ionicons name="share" size={24} color={colors.success} />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Share & Export</Text>
                <Text style={styles.tipText}>Share PDFs directly from the app or export to cloud storage</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: spacing.xl * 2 }} />
      </ScrollView>

      <FAB onPress={() => navigation.navigate('Scanner' as never)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    margin: spacing.lg,
    borderRadius: 16,
    padding: spacing.lg,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  heroSub: {
    color: 'white',
    opacity: 0.9,
    marginTop: spacing.xs,
    fontSize: 16,
    textAlign: 'center',
  },
  premiumIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
  },
  premiumIndicatorText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  seeAllText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  actionsGrid: {
    gap: spacing.sm,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  premiumBadge: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  premiumText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  recentList: {
    paddingRight: spacing.md,
    gap: spacing.sm,
  },
  recentItem: {
    width: 140,
    backgroundColor: colors.surface,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recentThumb: {
    width: '100%',
    height: 100,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.border,
  },
  recentThumbPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  recentContent: {
    padding: spacing.sm,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  recentSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tipsContainer: {
    gap: spacing.md,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tipContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  tipText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
});


