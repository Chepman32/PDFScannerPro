import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { loadJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';

export type DocumentItem = {
  id: string;
  title: string;
  createdAt: number;
  thumbnailPath?: string;
  pdfPath?: string;
  pageCount: number;
};

type DocumentsState = {
  documents: DocumentItem[];
  addDocument: (doc: DocumentItem) => void;
  removeDocument: (id: string) => void;
  updateDocument: (id: string, updates: Partial<DocumentItem>) => void;
};

export const useDocumentsStore = create<DocumentsState>()(
  devtools((set, get) => ({
    documents: [],
    addDocument: (doc) =>
      set((s) => {
        const next = [doc, ...s.documents];
        void saveJSON(STORAGE_KEYS.documents, next);
        return { documents: next };
      }),
    removeDocument: (id) =>
      set((s) => {
        const next = s.documents.filter((d) => d.id !== id);
        void saveJSON(STORAGE_KEYS.documents, next);
        return { documents: next };
      }),
    updateDocument: (id, updates) =>
      set((s) => {
        const next = s.documents.map((d) =>
          d.id === id ? { ...d, ...updates } : d,
        );
        void saveJSON(STORAGE_KEYS.documents, next);
        return { documents: next };
      }),
  })),
);

// Hydrate on import
void (async () => {
  const data = await loadJSON<DocumentItem[]>(STORAGE_KEYS.documents, []);
  if (data.length) {
    useDocumentsStore.setState({ documents: data });
  }
})();


