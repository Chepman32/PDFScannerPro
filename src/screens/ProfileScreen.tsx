import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch, Alert } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { colors, spacing, typography } from '../theme/designSystem';
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';

const MenuItem = ({ icon, title, subtitle, onPress, rightElement }: any) => (
  <Pressable style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={24} color={colors.primary} />
      <View style={styles.menuText}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    {rightElement}
  </Pressable>
);

export default function ProfileScreen() {
  const { isPremium, setPremium, viewMode, setViewMode } = useAppStore();
  const documents = useDocumentsStore((s) => s.documents);

  const handlePremiumToggle = () => {
    if (!isPremium) {
      Alert.alert(
        'Upgrade to Premium',
        'Get unlimited scans, OCR, and advanced features for $4.99/month',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Upgrade', onPress: () => setPremium(true) },
        ]
      );
    } else {
      setPremium(false);
    }
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'Reset Onboarding',
      'This will show the onboarding screen again on next app launch.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', onPress: () => {
          const { setOnboarded } = useAppStore.getState();
          setOnboarded(false);
          Alert.alert('Success', 'Onboarding will be shown on next launch.');
        }},
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={colors.primary} />
        </View>
        <Text style={styles.name}>PDF Scanner User</Text>
        <Text style={styles.email}>user@pdfscannerpro.com</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Statistics</Text>
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{documents.length}</Text>
            <Text style={styles.statLabel}>Documents</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{documents.reduce((sum, doc) => sum + doc.pageCount, 0)}</Text>
            <Text style={styles.statLabel}>Pages</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {Math.round(documents.reduce((sum, doc) => sum + doc.pageCount, 0) * 0.1)}MB
            </Text>
            <Text style={styles.statLabel}>Storage</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>

        <MenuItem
          icon="grid-outline"
          title="View Mode"
          subtitle={`Current: ${viewMode === 'grid' ? 'Grid' : 'List'}`}
          onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          rightElement={
            <View style={styles.viewModeContainer}>
              <Pressable
                style={[styles.viewModeButton, viewMode === 'grid' && styles.viewModeActive]}
                onPress={() => setViewMode('grid')}
              >
                <Ionicons name="grid" size={16} color={viewMode === 'grid' ? 'white' : colors.textSecondary} />
              </Pressable>
              <Pressable
                style={[styles.viewModeButton, viewMode === 'list' && styles.viewModeActive]}
                onPress={() => setViewMode('list')}
              >
                <Ionicons name="list" size={16} color={viewMode === 'list' ? 'white' : colors.textSecondary} />
              </Pressable>
            </View>
          }
        />

        <MenuItem
          icon="moon-outline"
          title="Dark Mode"
          subtitle="Coming soon"
          onPress={() => Alert.alert('Coming Soon', 'Dark mode will be available in a future update.')}
        />

        <MenuItem
          icon="notifications-outline"
          title="Notifications"
          subtitle="Document scan reminders"
          onPress={() => Alert.alert('Coming Soon', 'Notification settings will be available soon.')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Premium Features</Text>

        <View style={[styles.premiumCard, { borderColor: isPremium ? colors.success : colors.border }]}>
          <View style={styles.premiumHeader}>
            <Ionicons name={isPremium ? 'star' : 'star-outline'} size={24} color={isPremium ? colors.warning : colors.textSecondary} />
            <Text style={styles.premiumTitle}>
              {isPremium ? 'Premium Active' : 'Upgrade to Premium'}
            </Text>
            <Switch
              value={isPremium}
              onValueChange={handlePremiumToggle}
              trackColor={{ false: colors.border, true: colors.success }}
              thumbColor={isPremium ? colors.surface : colors.textSecondary}
            />
          </View>

          {!isPremium && (
            <View style={styles.premiumFeatures}>
              <Text style={styles.premiumFeature}>✓ Unlimited scans</Text>
              <Text style={styles.premiumFeature}>✓ OCR text recognition</Text>
              <Text style={styles.premiumFeature}>✓ Batch operations</Text>
              <Text style={styles.premiumFeature}>✓ Cloud backup</Text>
              <Text style={styles.premiumFeature}>✓ Advanced editing tools</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>

        <MenuItem
          icon="help-circle-outline"
          title="Help & Support"
          onPress={() => Alert.alert('Help', 'Support features will be available soon.')}
        />

        <MenuItem
          icon="information-circle-outline"
          title="About"
          subtitle="Version 1.0.0"
          onPress={() => Alert.alert('About', 'PDF Scanner Pro\nVersion 1.0.0\n© 2024')}
        />

        <MenuItem
          icon="refresh-outline"
          title="Reset Onboarding"
          onPress={handleResetOnboarding}
        />
      </View>

      <View style={{ height: spacing.xl }} />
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
    padding: spacing.xl,
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  name: {
    ...typography.title,
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  email: {
    color: colors.textSecondary,
    fontSize: 16,
  },
  section: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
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
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  menuSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  viewModeContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 2,
  },
  viewModeButton: {
    padding: 6,
    borderRadius: 6,
  },
  viewModeActive: {
    backgroundColor: colors.primary,
  },
  premiumCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
    marginLeft: spacing.md,
  },
  premiumFeatures: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  premiumFeature: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
});


