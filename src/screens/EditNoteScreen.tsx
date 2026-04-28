import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

type Props = NativeStackScreenProps<RootStackParamList, 'EditNote'>;

interface EditNoteScreenProps extends Props {
  onUpdateNote: (id: string, title: string, content: string) => void;
}

export const EditNoteScreen: React.FC<EditNoteScreenProps> = ({
  navigation,
  route,
  onUpdateNote,
}) => {
  const { note } = route.params;
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleSave = () => {
    if (title.trim() && content.trim()) {
      onUpdateNote(note.id, title.trim(), content.trim());
      navigation.goBack();
    }
  };

  const isValid = title.trim().length > 0 && content.trim().length > 0;

  return (
    <SafeAreaView style={styles.container}>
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
          <Text style={styles.helperText}>
            Değişiklikler sadece bu oturumda saklanır.
          </Text>
        </ScrollView>
        <View style={styles.footer}>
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
    backgroundColor: COLORS.background,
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
  helperText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  footer: {
    padding: 20,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
