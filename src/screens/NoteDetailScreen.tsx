import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Note } from '../types';
import { getColors } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { ConfirmModal } from '../components/ConfirmModal';
import { useTheme } from '../context/ThemeContext';
import { formatDate } from '../utils/formatDate';

type Props = NativeStackScreenProps<RootStackParamList, 'NoteDetail'>;

interface NoteDetailScreenProps extends Props {
  notes: Note[];
  onDeleteNote: (id: string) => void;
}

export const NoteDetailScreen: React.FC<NoteDetailScreenProps> = ({
  navigation,
  route,
  notes,
  onDeleteNote,
}) => {
  const { noteId } = route.params;
  const note = notes.find((item) => item.id === noteId);
  const { theme } = useTheme();
  const colors = getColors(theme);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => {
    if (!note) {
      return;
    }

    onDeleteNote(note.id);
    setShowDeleteModal(false);
    navigation.navigate('Home');
  };

  const handleEdit = () => {
    navigation.navigate('EditNote', { noteId });
  };

  if (!note) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Not Detayı" showBack />
        <View style={styles.missingContainer}>
          <Text style={[styles.missingText, { color: colors.textSecondary }]}>
            Not bulunamadı.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Not Detayı"
        showBack
        rightIcon={<Text style={[styles.editIcon, { color: colors.textPrimary }]}>✎</Text>}
        onRightPress={handleEdit}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.title, { color: colors.textPrimary }]}>{note.title}</Text>
        <Text style={[styles.date, { color: colors.accent }]}>{formatDate(note.createdAt, true)}</Text>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.contentText, { color: colors.textPrimary }]}>{note.content}</Text>
        </View>
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <Button
          title="Notu Sil"
          onPress={() => setShowDeleteModal(true)}
          variant="danger"
        />
      </View>
      <ConfirmModal
        visible={showDeleteModal}
        title="Not silinsin mi?"
        message="Bu işlem geri alınamaz."
        confirmText="Sil"
        cancelText="Vazgeç"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        variant="danger"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  missingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  missingText: {
    fontSize: TYPOGRAPHY.body.fontSize,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  date: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  contentText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    lineHeight: 24,
  },
  editIcon: {
    fontSize: 22,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
});
