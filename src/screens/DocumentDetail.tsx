import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import RNFS from 'react-native-fs';
import { Share } from 'react-native';
import { useDocumentsStore } from '../store/useDocumentsStore';

export default function DocumentDetail() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { id } = route.params as { id: string };
  const doc = useDocumentsStore((s) => s.documents.find((d) => d.id === id));
  if (!doc) return null;

  const onShare = async () => {
    if (!doc.pdfPath) return Alert.alert('No PDF found');
    await Share.share({ url: 'file://' + doc.pdfPath, message: 'PDF Document', title: doc.title });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{doc.title}</Text>
      <Text>{new Date(doc.createdAt).toLocaleString()}</Text>
      <View style={{ height: 16 }} />
      <Pressable style={styles.button} onPress={onShare}>
        <Text style={styles.buttonText}>Share PDF</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700' },
  button: { backgroundColor: '#007AFF', borderRadius: 10, padding: 12, alignSelf: 'flex-start' },
  buttonText: { color: 'white', fontWeight: '600' },
});


