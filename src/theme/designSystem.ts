export const colors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  textSecondary: '#6C6C70',
  border: '#C6C6C8',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  gradientStart: '#007AFF',
  gradientEnd: '#5856D6',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const typography = {
  title: { fontSize: 28, fontWeight: '700' as const },
  body: { fontSize: 17 },
  caption: { fontSize: 12, color: colors.textSecondary },
};


