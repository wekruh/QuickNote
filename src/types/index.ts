export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

export type RootStackParamList = {
  Home: undefined;
  AddNote: undefined;
  NoteDetail: { noteId: string };
  EditNote: { noteId: string };
};
