import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../../screen/PreviewScreen/styles';


const PreviewHeader = ({ onClose }: { onClose: () => void }) => {
    return (
        <View>

            <View style={styles.dragHandleWrapper}>
                <View style={styles.dragHandle} />
            </View>


            <View style={styles.header}>
                <Text style={styles.title}>Preview</Text>

                <TouchableOpacity
                    style={styles.closeButton}
                    onPress={onClose}>

                    <Text style={styles.closeIcon}>✕</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default PreviewHeader;
