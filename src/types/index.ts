export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

export type RootStackParamList = {
  Home: undefined;
  AddNote: undefined;
  NoteDetail: { note: Note };
  EditNote: { note: Note };
};
