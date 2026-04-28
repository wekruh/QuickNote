import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Note } from '../types';
import { getColors } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'EditNote'>;

interface EditNoteScreenProps extends Props {
  notes: Note[];
  onUpdateNote: (id: string, title: string, content: string) => void;
}

export const EditNoteScreen: React.FC<EditNoteScreenProps> = ({
  navigation,
  route,
  notes,
  onUpdateNote,
}) => {
  const { noteId } = route.params;
  const note = notes.find((item) => item.id === noteId);
  const { theme } = useTheme();
  const colors = getColors(theme);
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');

  const handleSave = () => {
    if (note && title.trim() && content.trim()) {
      onUpdateNote(note.id, title.trim(), content.trim());
      navigation.goBack();
    }
  };

  const isValid = title.trim().length > 0 && content.trim().length > 0;

  if (!note) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Notu Düzenle" showBack />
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
      <Header title="Notu Düzenle" showBack />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Input
            label="Başlık"
            value={title}
            onChangeText={setTitle}
            placeholder="Örn. Market Alışverişi"
          />
          <Input
            label="Not İçeriği"
            value={content}
            onChangeText={setContent}
            placeholder="Almak istediklerini veya hatırlatmaları yaz..."
            multiline
            height={200}
          />
          <Text style={[styles.helperText, { color: colors.textSecondary }]}>
            Değişiklikler otomatik olarak kaydedilir.
          </Text>
        </ScrollView>
        <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
          <Button
            title="Değişiklikleri Kaydet"
            onPress={handleSave}
            disabled={!isValid}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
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
  helperText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    marginTop: 8,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
});
