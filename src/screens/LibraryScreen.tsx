import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import { useDocumentsStore } from '../store/useDocumentsStore';
import { useNavigation } from '@react-navigation/native';

export default function LibraryScreen() {
  const documents = useDocumentsStore((s) => s.documents);
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Library</Text>
      <FlatList
        data={documents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={<Text>No documents yet.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => navigation.navigate('DocumentDetail' as never, { id: item.id } as never)}>
            {item.thumbnailPath ? (
              <Image source={{ uri: item.thumbnailPath }} style={styles.thumb} />
            ) : (
              <View style={[styles.thumb, styles.thumbPlaceholder]} />
            )}
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSub}>{item.pageCount} pages</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 24, fontWeight: '600', margin: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
  },
  thumb: { width: 48, height: 64, borderRadius: 8, backgroundColor: '#eee' },
  thumbPlaceholder: { backgroundColor: '#e5e5ea' },
  rowTitle: { fontSize: 16, fontWeight: '600' },
  rowSub: { color: '#6C6C70', marginTop: 2 },
});


