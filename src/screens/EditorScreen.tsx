import React, { useState } from 'react';
import { View, Image, StyleSheet, Pressable, Text } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import ImageResizer from 'react-native-image-resizer';

export default function EditorScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { imagePath } = route.params as { imagePath: string };
  const [preview, setPreview] = useState(imagePath);

  const rotate = async () => {
    const r = await ImageResizer.createResizedImage(preview, 0, 0, 'JPEG', 100, 90);
    setPreview(r.path);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: preview }} style={styles.image} resizeMode="contain" />
      <View style={styles.toolbar}>
        <Pressable style={styles.tool} onPress={rotate}><Text>Rotate</Text></Pressable>
        <Pressable style={styles.tool} onPress={() => navigation.goBack()}><Text>Done</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  image: { flex: 1 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-around', padding: 12, backgroundColor: 'white' },
  tool: { padding: 10, backgroundColor: '#eee', borderRadius: 8 },
});


