import React from 'react';
import { View, Text } from 'react-native';
import { ImageItem } from '../../types/preview';
import ImageGallery from './ImageGallery';
import { styles } from '../../screen/PreviewScreen/styles';

type Props = {
  images: ImageItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
};

const PreviewCard = ({ images, activeIndex, onIndexChange }: Props) => {
  return (
    <View>
      <ImageGallery images={images} onIndexChange={onIndexChange} />
      <Text style={styles.fileName}>{images[activeIndex].name}</Text>
      
    </View>
  );
};

export default PreviewCard;
