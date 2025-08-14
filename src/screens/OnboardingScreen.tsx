import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { colors, typography } from '../theme/designSystem';

export default function OnboardingScreen() {
  const setOnboarded = useAppStore((s) => s.setOnboarded);
  const navigation = useNavigation();

  const onContinue = () => {
    setOnboarded(true);
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' as never }] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to PDF Scanner Pro</Text>
      <Text style={styles.subtitle}>Scan, organize and manage your documents offline.</Text>
      <Pressable onPress={onContinue} style={styles.cta}>
        <Text style={styles.ctaText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'white' },
  title: { ...typography.title, textAlign: 'center' },
  subtitle: { textAlign: 'center', marginTop: 8, color: '#6C6C70' },
  cta: { marginTop: 24, backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 },
  ctaText: { color: 'white', fontWeight: '600' },
});


