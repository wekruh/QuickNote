import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Note } from '../types';
import { COLORS } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
}

const formatDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const timeStr = date.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (days === 0) {
    return `Bugün, ${timeStr}`;
  } else if (days === 1) {
    return `Dün, ${timeStr}`;
  } else if (days < 7) {
    return `${days} gün önce`;
  } else {
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
  }
};

const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const NoteCard: React.FC<NoteCardProps> = ({ note, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.preview} numberOfLines={1}>
          {truncateText(note.content, 50)}
        </Text>
        <Text style={styles.date}>{formatDate(note.createdAt)}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: TYPOGRAPHY.noteTitle.fontSize,
    fontWeight: TYPOGRAPHY.noteTitle.fontWeight,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  preview: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  date: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  chevron: {
    fontSize: 24,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
});
