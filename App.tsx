import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStackParamList, Note } from './src/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { AddNoteScreen } from './src/screens/AddNoteScreen';
import { NoteDetailScreen } from './src/screens/NoteDetailScreen';
import { EditNoteScreen } from './src/screens/EditNoteScreen';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { getColors } from './src/constants/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Market Alışverişi',
    content:
      'Süt, yumurta, kahve, ekmek, zeytinyağı ve kahvaltılık alınacak. Kasaya gitmeden önce kampanya reyonuna bak.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    title: 'Elektronik Mağaza',
    content: 'USB-C kablo ve ekran koruyucu bakılacak.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000 - 4 * 60 * 60 * 1000),
  },
  {
    id: '3',
    title: 'Haftalık Liste',
    content: 'Sebze, meyve, temizlik ürünleri...',
    createdAt: new Date('2026-04-25T10:00:00'),
  },
];

function AppContent(): React.JSX.Element {
  const { theme } = useTheme();
  const colors = getColors(theme);
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const updateNote = (id: string, title: string, content: string) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, title, content } : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home">
            {(props) => (
              <HomeScreen {...props} notes={notes} onDeleteNote={deleteNote} />
            )}
          </Stack.Screen>
          <Stack.Screen name="AddNote">
            {(props) => <AddNoteScreen {...props} onAddNote={addNote} />}
          </Stack.Screen>
          <Stack.Screen name="NoteDetail">
            {(props) => (
              <NoteDetailScreen
                {...props}
                notes={notes}
                onDeleteNote={deleteNote}
              />
            )}
          </Stack.Screen>
          <Stack.Screen name="EditNote">
            {(props) => (
              <EditNoteScreen
                {...props}
                notes={notes}
                onUpdateNote={updateNote}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
