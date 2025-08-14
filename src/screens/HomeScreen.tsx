import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FAB from '../components/FAB';
import { colors, spacing, typography } from '../theme/designSystem';
import LinearGradient from 'react-native-linear-gradient';

export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.hero}>
        <Text style={styles.heroTitle}>PDF Scanner Pro</Text>
        <Text style={styles.heroSub}>Scan, organize, and manage offline</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome to PDF Scanner Pro</Text>
      </View>

      <FAB onPress={() => navigation.navigate('Scanner' as never)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { margin: spacing.lg, borderRadius: 16, padding: spacing.lg },
  heroTitle: { color: 'white', fontSize: 22, fontWeight: '700' },
  heroSub: { color: 'white', opacity: 0.9, marginTop: 4 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: spacing.lg },
  welcome: { ...typography.body, color: colors.textSecondary },
});


