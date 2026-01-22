import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface Props {
  onPress: () => void;
  label?: string;
  icon?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const IconButton: React.FC<Props> = ({ onPress, label, icon, style, textStyle }) => (
  <TouchableOpacity 
    style={[styles.button, style]} 
    onPress={onPress} 
    activeOpacity={0.7}
  >
    {icon && <Text style={styles.icon}>{icon}</Text>}
    {label && <Text style={[styles.label, textStyle]}>{label}</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 18 },
  label: { fontSize: 16, fontWeight: '600' },
});