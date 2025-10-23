import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getCurrentLocation } from '../services/location';

const CameraButton = ({ onPhotoTaken }) => {
    const requestPermissions = async () => {
        const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
        const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        return cameraStatus === 'granted' && mediaStatus === 'granted';
    };

    const handleTakePhoto = async () => {
        try {
            // Request permissions
            const hasPermissions = await requestPermissions();

            if (!hasPermissions) {
                Alert.alert(
                    'Cần cấp quyền',
                    'Ứng dụng cần quyền truy cập camera và thư viện ảnh'
                );
                return;
            }

            // Show options to take photo or pick from library
            Alert.alert(
                'Chọn ảnh',
                'Bạn muốn chụp ảnh mới hay chọn từ thư viện?',
                [
                    {
                        text: 'Chụp ảnh',
                        onPress: () => takePhoto(),
                    },
                    {
                        text: 'Chọn từ thư viện',
                        onPress: () => pickImage(),
                    },
                    {
                        text: 'Huỷ',
                        style: 'cancel',
                    },
                ]
            );
        } catch (error) {
            console.error('Error in handleTakePhoto:', error);
            Alert.alert('Lỗi', 'Không thể mở camera');
        }
    };

    const takePhoto = async () => {
        try {
            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.8,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                await processImage(result.assets[0].uri);
            }
        } catch (error) {
            console.error('Error taking photo:', error);
            Alert.alert('Lỗi', 'Không thể chụp ảnh');
        }
    };

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.8,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                await processImage(result.assets[0].uri);
            }
        } catch (error) {
            console.error('Error picking image:', error);
            Alert.alert('Lỗi', 'Không thể chọn ảnh');
        }
    };

    const processImage = async (uri) => {
        try {
            // Get current location
            const location = await getCurrentLocation();

            if (!location) {
                Alert.alert(
                    'Không có vị trí',
                    'Không thể lấy vị trí hiện tại. Ảnh sẽ được lưu không có thông tin vị trí.',
                    [
                        {
                            text: 'OK',
                            onPress: () => {
                                // Save photo without location
                                onPhotoTaken(uri, null);
                            },
                        },
                        {
                            text: 'Huỷ',
                            style: 'cancel',
                        },
                    ]
                );
                return;
            }

            // Call the callback with image URI and location
            onPhotoTaken(uri, location);
        } catch (error) {
            console.error('Error processing image:', error);
            Alert.alert('Lỗi', 'Không thể xử lý ảnh');
        }
    };

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={handleTakePhoto}
            activeOpacity={0.8}
        >
            <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    buttonText: {
        fontSize: 32,
        color: '#fff',
        fontWeight: '300',
    },
});

export default CameraButton;

