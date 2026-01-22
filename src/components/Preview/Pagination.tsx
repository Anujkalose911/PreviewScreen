import React from 'react';
import { View } from 'react-native';
import { styles } from '../../screen/PreviewScreen/styles';

type Props = {
  count: number;
  activeIndex: number;
};

const Pagination = ({ count, activeIndex }: Props) => {
  if (count <= 1) return null;

  return (
    <View style={styles.pagination}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
};

export default Pagination;
