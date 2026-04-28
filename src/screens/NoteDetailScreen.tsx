import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { ConfirmModal } from '../components/ConfirmModal';

type Props = NativeStackScreenProps<RootStackParamList, 'NoteDetail'>;

interface NoteDetailScreenProps extends Props {
  onDeleteNote: (id: string) => void;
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
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
};

export const NoteDetailScreen: React.FC<NoteDetailScreenProps> = ({
  navigation,
  route,
  onDeleteNote,
}) => {
  const { note } = route.params;
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => {
    onDeleteNote(note.id);
    setShowDeleteModal(false);
    navigation.navigate('Home');
  };

  const handleEdit = () => {
    navigation.navigate('EditNote', { note });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Not Detayı"
        showBack
        rightIcon={<Text style={styles.editIcon}>✎</Text>}
        onRightPress={handleEdit}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.date}>{formatDate(note.createdAt)}</Text>
        <View style={styles.card}>
          <Text style={styles.contentText}>{note.content}</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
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
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  date: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.accent,
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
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
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
  editIcon: {
    fontSize: 22,
    color: COLORS.textPrimary,
  },
  footer: {
    padding: 20,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
