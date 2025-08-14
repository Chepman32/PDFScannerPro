import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { colors } from '../theme/designSystem';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';

export default function SplashScreen() {
  const navigation = useNavigation();
  const isOnboarded = useAppStore((s) => s.isOnboarded);
  const opacity = React.useRef(new Animated.Value(0)).current;
  const scale = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      ]),
      Animated.timing(opacity, { toValue: 0, duration: 400, delay: 1000, useNativeDriver: true }),
    ]).start(() => {
      navigation.reset({ index: 0, routes: [{ name: (isOnboarded ? 'MainTabs' : 'Onboarding') as never }] });
    });
  }, [isOnboarded, navigation, opacity, scale]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
        <Text style={styles.logo}>📄</Text>
        <Text style={styles.title}>PDF Scanner Pro</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.secondary },
  logoWrap: { alignItems: 'center' },
  logo: { fontSize: 56 },
  title: { color: 'white', marginTop: 12, fontSize: 22, fontWeight: '700' },
});


