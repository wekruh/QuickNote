import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, Note } from './src/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { AddNoteScreen } from './src/screens/AddNoteScreen';
import { NoteDetailScreen } from './src/screens/NoteDetailScreen';
import { EditNoteScreen } from './src/screens/EditNoteScreen';
import { COLORS } from './src/constants/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Market Alışverişi',
    content:
      'Süt, yumurta, kahve, ekmek, zeytinyağı ve kahvaltılık alınacak. Kasaya gitmeden önce kampanya reyonuna bak.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago (Bugün, 14:30)
  },
  {
    id: '2',
    title: 'Elektronik Mağaza',
    content: 'USB-C kablo ve ekran koruyucu bakılacak.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000 - 4 * 60 * 60 * 1000), // Yesterday at 18:10
  },
  {
    id: '3',
    title: 'Haftalık Liste',
    content: 'Sebze, meyve, temizlik ürünleri...',
    createdAt: new Date('2026-04-25T10:00:00'), // 25 Nisan
  },
];

function App(): React.JSX.Element {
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
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home">
            {(props) => <HomeScreen {...props} notes={notes} />}
          </Stack.Screen>
          <Stack.Screen name="AddNote">
            {(props) => <AddNoteScreen {...props} onAddNote={addNote} />}
          </Stack.Screen>
          <Stack.Screen name="NoteDetail">
            {(props) => <NoteDetailScreen {...props} onDeleteNote={deleteNote} />}
          </Stack.Screen>
          <Stack.Screen name="EditNote">
            {(props) => <EditNoteScreen {...props} onUpdateNote={updateNote} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default App;
