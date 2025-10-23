import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import PhotoDetailScreen from './src/screens/PhotoDetailScreen';
import MapScreen from './src/screens/MapScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#007AFF',
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: '600',
                    },
                }}
            >
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={({ navigation }) => ({
                        title: 'Thư viện ảnh',
                        headerRight: () => (
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Map')}
                                style={{ marginRight: 10 }}
                            >
                                <Text style={{ color: '#fff', fontSize: 16 }}>Bản đồ</Text>
                            </TouchableOpacity>
                        ),
                    })}
                />
                <Stack.Screen
                    name="PhotoDetail"
                    component={PhotoDetailScreen}
                    options={{
                        title: 'Chi tiết ảnh',
                    }}
                />
                <Stack.Screen
                    name="Map"
                    component={MapScreen}
                    options={{
                        title: 'Bản đồ vị trí',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

