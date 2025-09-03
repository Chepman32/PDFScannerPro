import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import ImageResizer from 'react-native-image-resizer';
import { appDirs, ensureAppDirs } from '../utils/storage';
import { createPdfFromJpg } from '../utils/pdf';
import { useDocumentsStore } from '../store/useDocumentsStore';
import {
  Camera,
  useCameraDevices,
  useCameraPermission,
} from 'react-native-vision-camera';
import { useIsFocused } from '@react-navigation/native';

export default function ScannerScreen() {
  const isFocused = useIsFocused();
  const devices = useCameraDevices();
  const device = devices.back;
  const { hasPermission, requestPermission } = useCameraPermission();
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  useEffect(() => {
    setIsActive(isFocused);
  }, [isFocused]);

  const addDocument = useDocumentsStore((s) => s.addDocument);

  const onCapture = useCallback(async () => {
    const addDoc = useDocumentsStore.getState().addDocument;
    try {
      if (!cameraRef?.current) return;
      const photo = await cameraRef.current.takePhoto({
        enableShutterSound: true,
        flash: 'auto',
      });
      await ensureAppDirs();
      // Move photo to app images dir
      const id = String(Date.now());
      const dest = `${appDirs.images}/${id}.jpg`;
      await RNFS.moveFile(photo.path, dest);
      // Create thumbnail
      const thumb = await ImageResizer.createResizedImage(dest, 200, 200, 'JPEG', 70, 0, appDirs.thumbs);
      // Optionally allow editing
      // navigation.navigate('Editor' as never, { imagePath: dest } as never);
      const pdfPath = `${appDirs.pdfs}/${id}.pdf`;
      await createPdfFromJpg(dest, pdfPath);
      addDoc({ id, title: `Scan ${new Date().toLocaleString()}`, createdAt: Date.now(), thumbnailPath: thumb.path, pageCount: 1, pdfPath });
      Alert.alert('Saved', 'Document added to Library');
    } catch (e) {
      Alert.alert('Capture failed', String(e));
    }
  }, []);

  const cameraRef = React.useRef<Camera>(null);

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission…</Text>
      </View>
    );
  }
  if (!device) {
    return (
      <View style={styles.center}>
        <Text>Loading camera…</Text>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      <Camera
        ref={cameraRef}
        style={styles.fill}
        device={device}
        isActive={isActive}
        photo={true}
        orientation="portrait"
      />
      <Pressable onPress={onCapture} style={styles.captureBtn}>
        <View style={styles.captureInner} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  captureBtn: {
    position: 'absolute',
    bottom: 34,
    alignSelf: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'white',
  },
});


