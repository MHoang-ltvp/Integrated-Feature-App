import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../config';
// Use legacy FileSystem API for compatibility with Expo SDK 54
import * as FileSystem from 'expo-file-system/legacy';

// Initialize Gemini AI
const initializeGemini = () => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
        console.warn('Gemini API key not configured');
        return null;
    }
    return new GoogleGenerativeAI(GEMINI_API_KEY);
};

// Generate description for an image
export const generateImageDescription = async (imageUri) => {
    try {
        const genAI = initializeGemini();

        if (!genAI) {
            return 'AI description unavailable. Please configure your Gemini API key.';
        }

        // Get the generative model
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        // Read the image file as base64
        // Use string literal instead of EncodingType enum for better compatibility
        const imageBase64 = await FileSystem.readAsStringAsync(imageUri, {
            encoding: 'base64',
        });

        // Create the image part for the API
        const imagePart = {
            inlineData: {
                data: imageBase64,
                mimeType: 'image/jpeg',
            },
        };

        // Generate content
        const prompt = 'Describe this image in detail. Include information about what you see, the setting, colors, and any notable features.';
        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        return text || 'No description generated';
    } catch (error) {
        console.error('Error generating description:', error);
        return `Error generating description: ${error.message}`;
    }
};

