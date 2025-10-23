import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import PhotoItem from './PhotoItem';

const PhotoGrid = ({ photos, onPhotoPress }) => {
    if (photos.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Chưa có ảnh nào</Text>
                <Text style={styles.emptySubtext}>Nhấn nút + để chụp ảnh</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={photos}
            renderItem={({ item }) => (
                <PhotoItem photo={item} onPress={onPhotoPress} />
            )}
            keyExtractor={(item) => item.id}
            numColumns={3}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    listContainer: {
        padding: 10,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#999',
    },
});

export default PhotoGrid;

