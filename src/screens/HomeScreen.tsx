import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList, Note } from '../types';
import { getColors } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { RADIUS, SHADOWS, SPACING } from '../constants/layout';
import { NoteCard } from '../components/NoteCard';
import { EmptyState } from '../components/EmptyState';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface HomeScreenProps extends Props {
  notes: Note[];
  onDeleteNote: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  navigation,
  notes,
  onDeleteNote,
}) => {
  const { theme, toggleTheme } = useTheme();
  const colors = getColors(theme);
  const insets = useSafeAreaInsets();
  const headerTopPadding = Math.max(insets.top + 34, 76);
  const fabBottom = Math.max(insets.bottom + SPACING.xl, SPACING.xl);

  const handleAddNote = () => {
    navigation.navigate('AddNote');
  };

  const handleNotePress = (note: Note) => {
    navigation.navigate('NoteDetail', { noteId: note.id });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            paddingTop: headerTopPadding,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>QuickNote</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Alışveriş notlarını hızlıca kaydet.
            </Text>
          </View>
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.themeToggle,
              pressed && styles.themeTogglePressed,
            ]}
            accessibilityLabel={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Text style={styles.themeIcon}>{theme === 'dark' ? '☀️' : '🌙'}</Text>
          </Pressable>
        </View>
      </View>

      {notes.length === 0 ? (
        <EmptyState onAddNote={handleAddNote} />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onPress={() => handleNotePress(item)}
              onDelete={onDeleteNote}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: colors.accent,
            bottom: fabBottom,
          },
          pressed && styles.fabPressed,
        ]}
        onPress={handleAddNote}
      >
        <Text style={[styles.fabIcon, { color: colors.surface }]}>+</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 21,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: TYPOGRAPHY.appTitle.fontSize,
    fontWeight: TYPOGRAPHY.appTitle.fontWeight,
    lineHeight: TYPOGRAPHY.appTitle.lineHeight,
    letterSpacing: TYPOGRAPHY.appTitle.letterSpacing,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.appSubtitle.fontSize,
    fontWeight: TYPOGRAPHY.appSubtitle.fontWeight,
    lineHeight: TYPOGRAPHY.appSubtitle.lineHeight,
  },
  themeToggle: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    marginTop: 2,
  },
  themeTogglePressed: {
    opacity: 0.6,
  },
  themeIcon: {
    fontSize: 23,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 112,
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    width: 56,
    height: 56,
    borderRadius: RADIUS.fab,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.fab,
  },
  fabPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.95 }],
  },
  fabIcon: {
    fontSize: 28,
    fontWeight: '400',
  },
});
