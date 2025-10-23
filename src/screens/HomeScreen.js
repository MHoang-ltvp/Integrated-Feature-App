import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import PhotoGrid from '../components/PhotoGrid';
import CameraButton from '../components/CameraButton';
import { loadPhotos, addPhoto } from '../services/storage';
import { generateImageDescription } from '../services/gemini';

const HomeScreen = ({ navigation }) => {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    // Load photos when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            loadPhotosFromStorage();
        }, [])
    );

    const loadPhotosFromStorage = async () => {
        try {
            setLoading(true);
            const loadedPhotos = await loadPhotos();
            // Sort by timestamp, newest first
            const sortedPhotos = loadedPhotos.sort((a, b) => b.timestamp - a.timestamp);
            setPhotos(sortedPhotos);
        } catch (error) {
            console.error('Error loading photos:', error);
            Alert.alert('Lỗi', 'Không thể tải ảnh');
        } finally {
            setLoading(false);
        }
    };

    const handlePhotoTaken = async (uri, location) => {
        try {
            setProcessing(true);

            // Generate AI description
            const description = await generateImageDescription(uri);

            // Create photo object
            const newPhoto = {
                id: Date.now().toString(),
                uri,
                location: location || { latitude: 0, longitude: 0 },
                description,
                timestamp: Date.now(),
            };

            // Save to storage
            const updatedPhotos = await addPhoto(newPhoto);

            if (updatedPhotos) {
                // Sort by timestamp, newest first
                const sortedPhotos = [...updatedPhotos].sort((a, b) => b.timestamp - a.timestamp);
                setPhotos(sortedPhotos);
                Alert.alert('Thành công', 'Ảnh đã được lưu');
            }
        } catch (error) {
            console.error('Error saving photo:', error);
            Alert.alert('Lỗi', 'Không thể lưu ảnh');
        } finally {
            setProcessing(false);
        }
    };

    const handlePhotoPress = (photo) => {
        navigation.navigate('PhotoDetail', { photo });
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <PhotoGrid photos={photos} onPhotoPress={handlePhotoPress} />
            <CameraButton onPhotoTaken={handlePhotoTaken} />

            {processing && (
                <View style={styles.processingOverlay}>
                    <View style={styles.processingContainer}>
                        <ActivityIndicator size="large" color="#fff" />
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    processingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    processingContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 20,
        borderRadius: 10,
    },
});

export default HomeScreen;

