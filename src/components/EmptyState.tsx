import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getColors } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { Button } from './Button';
import { useTheme } from '../context/ThemeContext';

interface EmptyStateProps {
  onAddNote: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAddNote }) => {
  const { theme } = useTheme();
  const colors = getColors(theme);

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: colors.iconCircleBg }]}>
        <Text style={[styles.icon, { color: colors.textSecondary }]}>☰</Text>
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Henüz not yok</Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>
        Alışveriş sırasında aklına gelenleri hızlıca kaydet.
      </Text>
      <View style={styles.buttonContainer}>
        <Button title="İlk Notunu Ekle" onPress={onAddNote} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    fontSize: TYPOGRAPHY.body.fontSize,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
});
