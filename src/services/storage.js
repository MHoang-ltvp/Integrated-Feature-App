import AsyncStorage from '@react-native-async-storage/async-storage';

const PHOTOS_STORAGE_KEY = '@photos';

// Save photos to AsyncStorage
export const savePhotos = async (photos) => {
    try {
        const jsonValue = JSON.stringify(photos);
        await AsyncStorage.setItem(PHOTOS_STORAGE_KEY, jsonValue);
        return true;
    } catch (error) {
        console.error('Error saving photos:', error);
        return false;
    }
};

// Load photos from AsyncStorage
export const loadPhotos = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(PHOTOS_STORAGE_KEY);
        return jsonValue ? JSON.parse(jsonValue) : [];
    } catch (error) {
        console.error('Error loading photos:', error);
        return [];
    }
};

// Delete a photo by ID
export const deletePhoto = async (photoId) => {
    try {
        const photos = await loadPhotos();
        const filteredPhotos = photos.filter(photo => photo.id !== photoId);
        await savePhotos(filteredPhotos);
        return filteredPhotos;
    } catch (error) {
        console.error('Error deleting photo:', error);
        return null;
    }
};

// Add a new photo
export const addPhoto = async (photo) => {
    try {
        const photos = await loadPhotos();
        const newPhotos = [...photos, photo];
        await savePhotos(newPhotos);
        return newPhotos;
    } catch (error) {
        console.error('Error adding photo:', error);
        return null;
    }
};

