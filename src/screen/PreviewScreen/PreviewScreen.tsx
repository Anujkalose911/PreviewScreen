import React, { useState, useRef } from 'react';
import { View, Animated, PanResponder } from 'react-native';
import { styles } from './styles';
import { PreviewMode, ImageItem } from '../../types/preview';
import PreviewHeader from '../../components/Preview/PreviewHeader';
import PreviewCard from '../../components/Preview/PreviewCard';
import ActionFooter from '../../components/Preview/ActionFooter';

const IMAGE_POOL: ImageItem[] = [
  { id: '1', source: require('../../assets/img1.jpeg'), name: 'img1.jpeg' },
  { id: '2', source: require('../../assets/img2.jpeg'), name: 'img2.jpeg' },
  { id: '3', source: require('../../assets/img3.jpg'), name: 'img3.jpg' },
];

const PreviewScreen = ({ navigation, route }: any) => {
  const { mode = 'select', imageCount = 1 } = route.params ?? {};

  const images = IMAGE_POOL.slice(0, imageCount);
  const [activeIndex, setActiveIndex] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => gesture.dy > 6,

      onPanResponderMove: Animated.event(
        [null, { dy: translateY }],
        { useNativeDriver: false }
      ),

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy > 120) {
          navigation.goBack();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      
      <Animated.View
        style={[styles.previewContainer, { transform: [{ translateY }] }]}
        {...panResponder.panHandlers}
      >
        <PreviewHeader onClose={navigation.goBack} />

        <PreviewCard
          images={images}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
        />

        {/* ONLY CHANGE */}
        <ActionFooter
          mode={mode as PreviewMode}
          index={activeIndex}
          total={images.length}
        />
      </Animated.View>
    </View>
  );
};

export default PreviewScreen;
