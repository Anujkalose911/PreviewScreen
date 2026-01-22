import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../../screen/PreviewScreen/styles';
import { PreviewMode } from '../../types/preview';

const ActionFooter = ({
    mode,
    index,
    total,
}: {
    mode: PreviewMode;
    index: number;
    total: number;
}) => {
    return (
        <View style={styles.footerAbsolute}>

            {total > 1 && (
                <View style={styles.pagination}>
                    {Array.from({ length: total }).map((_, i) => (
                        <View
                            key={i}
                            style={[styles.dot, index === i && styles.activeDot]}
                        />
                    ))}
                </View>
            )}

            <View style={styles.footerButtonWrapper}>
                {mode === 'select' ? (
                    <TouchableOpacity style={styles.selectButton}>
                        <Text style={styles.selectText}>Select</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={styles.deleteButton}>
                        <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>
                )}
            </View>

        </View>

    );
};

export default ActionFooter;
