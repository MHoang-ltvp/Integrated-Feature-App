import React from 'react';
import { TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 40) / 3; // 3 items per row with padding

const PhotoItem = ({ photo, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onPress(photo)}
            activeOpacity={0.7}
        >
            <Image
                source={{ uri: photo.uri }}
                style={styles.image}
                resizeMode="cover"
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        margin: 5,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#e0e0e0',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});

export default PhotoItem;

