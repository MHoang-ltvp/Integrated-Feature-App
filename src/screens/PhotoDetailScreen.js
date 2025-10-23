import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Dimensions,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { deletePhoto } from '../services/storage';

const { width } = Dimensions.get('window');

const PhotoDetailScreen = ({ route, navigation }) => {
    const { photo } = route.params;
    const [deleting, setDeleting] = useState(false);

    const handleDelete = () => {
        Alert.alert(
            'Xoá ảnh',
            'Bạn có chắc chắn muốn xoá ảnh này?',
            [
                {
                    text: 'Huỷ',
                    style: 'cancel',
                },
                {
                    text: 'Xoá',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setDeleting(true);
                            await deletePhoto(photo.id);
                            Alert.alert('Thành công', 'Ảnh đã được xoá', [
                                {
                                    text: 'OK',
                                    onPress: () => navigation.goBack(),
                                },
                            ]);
                        } catch (error) {
                            console.error('Error deleting photo:', error);
                            Alert.alert('Lỗi', 'Không thể xoá ảnh');
                        } finally {
                            setDeleting(false);
                        }
                    },
                },
            ]
        );
    };

    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleString('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const hasValidLocation = photo.location &&
        photo.location.latitude !== 0 &&
        photo.location.longitude !== 0;

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: photo.uri }} style={styles.image} resizeMode="contain" />

            <View style={styles.infoContainer}>
                <Text style={styles.dateText}>{formatDate(photo.timestamp)}</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Mô tả AI</Text>
                    <Text style={styles.description}>{photo.description}</Text>
                </View>

                {hasValidLocation ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Vị trí chụp</Text>
                        <MapView
                            style={styles.map}
                            initialRegion={{
                                latitude: photo.location.latitude,
                                longitude: photo.location.longitude,
                                latitudeDelta: 0.01,
                                longitudeDelta: 0.01,
                            }}
                        >
                            <Marker
                                coordinate={{
                                    latitude: photo.location.latitude,
                                    longitude: photo.location.longitude,
                                }}
                                title="Vị trí chụp ảnh"
                            />
                        </MapView>
                        <Text style={styles.coordinates}>
                            Lat: {photo.location.latitude.toFixed(6)},
                            Long: {photo.location.longitude.toFixed(6)}
                        </Text>
                    </View>
                ) : (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Vị trí chụp</Text>
                        <Text style={styles.noLocationText}>Không có thông tin vị trí</Text>
                    </View>
                )}

                <TouchableOpacity
                    style={[styles.deleteButton, deleting && styles.deleteButtonDisabled]}
                    onPress={handleDelete}
                    disabled={deleting}
                >
                    <Text style={styles.deleteButtonText}>
                        {deleting ? 'Đang xoá...' : 'Xoá ảnh'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    image: {
        width: width,
        height: width,
        backgroundColor: '#f0f0f0',
    },
    infoContainer: {
        padding: 16,
    },
    dateText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 16,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        color: '#333',
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
    },
    map: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginBottom: 8,
    },
    coordinates: {
        fontSize: 12,
        color: '#666',
    },
    noLocationText: {
        fontSize: 14,
        color: '#999',
        fontStyle: 'italic',
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    deleteButtonDisabled: {
        backgroundColor: '#FFB3AE',
    },
    deleteButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default PhotoDetailScreen;

