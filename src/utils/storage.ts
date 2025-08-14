import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

export const STORAGE_KEYS = {
  documents: 'pdfscanner.documents.v1',
} as const;

export const appDirs = {
  root: `${RNFS.DocumentDirectoryPath}/PDFScannerPro`,
  images: `${RNFS.DocumentDirectoryPath}/PDFScannerPro/images`,
  thumbs: `${RNFS.DocumentDirectoryPath}/PDFScannerPro/thumbs`,
  pdfs: `${RNFS.DocumentDirectoryPath}/PDFScannerPro/pdfs`,
};

export async function ensureAppDirs(): Promise<void> {
  for (const dir of Object.values(appDirs)) {
    const exists = await RNFS.exists(dir);
    if (!exists) await RNFS.mkdir(dir);
  }
}

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function saveJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}


