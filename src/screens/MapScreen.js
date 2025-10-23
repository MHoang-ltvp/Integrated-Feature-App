import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { loadPhotos } from '../services/storage';

const MapScreen = ({ navigation }) => {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [region, setRegion] = useState(null);

    useEffect(() => {
        loadPhotosWithLocation();
    }, []);

    const loadPhotosWithLocation = async () => {
        try {
            const allPhotos = await loadPhotos();

            // Filter photos that have valid location
            const photosWithLocation = allPhotos.filter(
                photo =>
                    photo.location &&
                    photo.location.latitude !== 0 &&
                    photo.location.longitude !== 0
            );

            if (photosWithLocation.length === 0) {
                Alert.alert(
                    'Không có ảnh với vị trí',
                    'Chưa có ảnh nào được chụp với thông tin vị trí'
                );
                setLoading(false);
                return;
            }

            setPhotos(photosWithLocation);

            // Calculate the region to show all markers
            if (photosWithLocation.length > 0) {
                const latitudes = photosWithLocation.map(p => p.location.latitude);
                const longitudes = photosWithLocation.map(p => p.location.longitude);

                const minLat = Math.min(...latitudes);
                const maxLat = Math.max(...latitudes);
                const minLng = Math.min(...longitudes);
                const maxLng = Math.max(...longitudes);

                const centerLat = (minLat + maxLat) / 2;
                const centerLng = (minLng + maxLng) / 2;
                const deltaLat = (maxLat - minLat) * 1.5 || 0.02;
                const deltaLng = (maxLng - minLng) * 1.5 || 0.02;

                setRegion({
                    latitude: centerLat,
                    longitude: centerLng,
                    latitudeDelta: Math.max(deltaLat, 0.02),
                    longitudeDelta: Math.max(deltaLng, 0.02),
                });
            }
        } catch (error) {
            console.error('Error loading photos:', error);
            Alert.alert('Lỗi', 'Không thể tải ảnh');
        } finally {
            setLoading(false);
        }
    };

    const handleMarkerPress = (photo) => {
        navigation.navigate('PhotoDetail', { photo });
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if (photos.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.emptyText}>Không có ảnh với vị trí</Text>
                <Text style={styles.emptySubtext}>
                    Chụp ảnh mới với quyền truy cập vị trí để xem trên bản đồ
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {region && (
                <MapView
                    style={styles.map}
                    initialRegion={region}
                    showsUserLocation={true}
                    showsMyLocationButton={true}
                >
                    {photos.map((photo) => (
                        <Marker
                            key={photo.id}
                            coordinate={{
                                latitude: photo.location.latitude,
                                longitude: photo.location.longitude,
                            }}
                            onPress={() => handleMarkerPress(photo)}
                        >
                            <View style={styles.markerContainer}>
                                <View style={styles.marker} />
                            </View>
                        </Marker>
                    ))}
                </MapView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
    },
    map: {
        flex: 1,
    },
    markerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    marker: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#007AFF',
        borderWidth: 3,
        borderColor: '#fff',
    },
});

export default MapScreen;

