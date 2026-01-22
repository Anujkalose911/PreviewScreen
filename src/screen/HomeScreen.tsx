import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { styles } from './PreviewScreen/styles';

type PreviewMode = 'select' | 'delete';

const HomeScreen = ({ navigation }: any) => {
  const openPreview = (mode: PreviewMode, imageCount: number) => {
    navigation.navigate('Preview', { mode, imageCount });
  };

  return (
    <View style={styles.container}>
      <Button
        title="Preview Single Image"
        onPress={() => openPreview('select', 1)}
      />
      <View style={{ marginTop: 20}} />
      <Button
        title="Preview Multiple Images"
        onPress={() => openPreview('delete', 3)}
      />
    </View>
  );
};



export default HomeScreen;
