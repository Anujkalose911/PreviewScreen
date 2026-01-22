import React from 'react';
import { View, Image, FlatList, Dimensions } from 'react-native';
import { ImageItem } from '../../types/preview';
import { styles } from '../../screen/PreviewScreen/styles';

const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.92 - 32;
const IMAGE_HEIGHT = 360;

type Props = {
    images: ImageItem[];
    onIndexChange: (index: number) => void;
};

const ImageGallery = ({ images, onIndexChange }: Props) => {
    const isMultiple = images.length > 1;

    if (!isMultiple) {
        return (
            <View style={styles.galleryContainer}
            >
                <Image
                    source={images[0].source}
                    style={{ width: CARD_WIDTH, height: IMAGE_HEIGHT }}
                    resizeMode="cover"
                />
            </View>
        );
    }

    return (
        <View style={styles.galleryContainer}>
            <FlatList
                data={images}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onMomentumScrollEnd={(e) => {
                    const index = Math.round(
                        e.nativeEvent.contentOffset.x / CARD_WIDTH
                    );
                    onIndexChange(index);
                }}
                renderItem={({ item }) => (
                    <Image
                        source={item.source}
                        style={{ width: CARD_WIDTH, height: IMAGE_HEIGHT }}
                        resizeMode="cover"
                    />
                )}
            />
        </View>
    );
};

export default ImageGallery;
