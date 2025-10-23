import * as Location from 'expo-location';

// Request location permissions and get current location
export const getCurrentLocation = async () => {
    try {
        // Request foreground permissions
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            console.error('Location permission not granted');
            return null;
        }

        // Get current position
        const location = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
        });

        return {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
        };
    } catch (error) {
        console.error('Error getting location:', error);
        return null;
    }
};

// Check if location permissions are granted
export const checkLocationPermissions = async () => {
    try {
        const { status } = await Location.getForegroundPermissionsAsync();
        return status === 'granted';
    } catch (error) {
        console.error('Error checking location permissions:', error);
        return false;
    }
};

