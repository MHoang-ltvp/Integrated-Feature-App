# Photo App - Ứng dụng Chụp và Xem Ảnh

Ứng dụng React Native cho phép chụp ảnh, xem lại với vị trí trên bản đồ Google Maps, tạo mô tả tự động bằng Gemini AI, và lưu trữ cục bộ với AsyncStorage.

## Tính năng

- 📸 **Chụp và chọn ảnh**: Sử dụng camera hoặc chọn từ thư viện
- 📍 **Lưu vị trí GPS**: Tự động lưu vị trí khi chụp ảnh
- 🗺️ **Xem trên bản đồ**: Hiển thị tất cả ảnh trên Google Maps
- 🤖 **Mô tả AI**: Tự động tạo mô tả cho ảnh bằng Gemini AI
- 💾 **Lưu trữ cục bộ**: Dữ liệu được lưu bằng AsyncStorage
- 🗑️ **Xóa ảnh**: Có thể xóa ảnh không cần thiết

## Yêu cầu

- Node.js (v20.14.0 hoặc mới hơn)
- npm hoặc yarn
- Expo CLI
- Tài khoản Expo (để build APK)
- Google Maps API Key
- Gemini AI API Key

## Cài đặt

### 1. Clone hoặc tải project

```bash
cd photo-app
npm install
```

### 2. Lấy Google Maps API Key

1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project hiện có
3. Bật **Maps SDK for Android** và **Maps SDK for iOS**
4. Đi tới **APIs & Services > Credentials**
5. Tạo **API Key** mới
6. Copy API key

### 3. Lấy Gemini AI API Key

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Đăng nhập bằng tài khoản Google
3. Nhấn **Create API Key**
4. Copy API key

### 4. Cấu hình API Keys

#### Cấu hình Gemini AI Key

Mở file `src/config.js` và thay thế:

```javascript
export const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```

#### Cấu hình Google Maps Key

Mở file `app.json` và thay thế:

```json
"android": {
  "config": {
    "googleMaps": {
      "apiKey": "YOUR_GOOGLE_MAPS_API_KEY_ANDROID"
    }
  }
}
```

**Lưu ý**: Có thể dùng cùng một Google Maps API key cho cả Android và iOS.

## Chạy ứng dụng

### Chạy trên Expo Go (Development)

```bash
npm start
```

Sau đó quét QR code bằng ứng dụng Expo Go trên điện thoại.

### Chạy trên Android Emulator

```bash
npm run android
```

### Chạy trên iOS Simulator (chỉ trên macOS)

```bash
npm run ios
```

## Build APK

### 1. Cài đặt EAS CLI

```bash
npm install -g eas-cli
```

### 2. Đăng nhập Expo

```bash
eas login
```

Nhập email và password của tài khoản Expo.

### 3. Cấu hình project

```bash
eas build:configure
```

### 4. Build APK

```bash
eas build --platform android --profile preview
```

**Lưu ý**: 
- Build lần đầu có thể mất 10-20 phút
- Bạn cần có tài khoản Expo (miễn phí)
- Profile `preview` sẽ tạo file APK (không cần upload lên Google Play Store)

### 5. Tải APK

Sau khi build xong:

1. Truy cập link được cung cấp trong terminal
2. Hoặc vào [https://expo.dev/accounts/[your-username]/projects/photo-app/builds](https://expo.dev/)
3. Download file APK
4. Share link APK hoặc cài đặt trực tiếp trên thiết bị Android

### 6. Cài đặt APK trên thiết bị

- Bật **Install from Unknown Sources** trong settings
- Download và cài đặt APK
- Cấp quyền camera, location, và storage khi được yêu cầu

## Cấu trúc thư mục

```
photo-app/
├── App.js                      # Entry point với navigation
├── app.json                    # Cấu hình Expo
├── eas.json                    # Cấu hình EAS Build
├── package.json                # Dependencies
├── src/
│   ├── config.js              # API keys configuration
│   ├── screens/
│   │   ├── HomeScreen.js      # Màn hình chính với grid ảnh
│   │   ├── PhotoDetailScreen.js # Chi tiết ảnh
│   │   └── MapScreen.js       # Bản đồ với markers
│   ├── components/
│   │   ├── PhotoGrid.js       # Grid hiển thị ảnh
│   │   ├── PhotoItem.js       # Item ảnh đơn lẻ
│   │   └── CameraButton.js    # Nút chụp ảnh
│   └── services/
│       ├── storage.js         # AsyncStorage service
│       ├── location.js        # Location service
│       └── gemini.js          # Gemini AI service
```

## Cách sử dụng

1. **Chụp ảnh mới**: Nhấn nút "+" ở góc dưới bên phải
2. **Chọn camera hoặc thư viện**: Chọn "Chụp ảnh" hoặc "Chọn từ thư viện"
3. **Cấp quyền**: Cho phép truy cập camera, thư viện ảnh, và vị trí
4. **Xem ảnh**: Nhấn vào ảnh trong grid để xem chi tiết
5. **Xem bản đồ**: Nhấn nút "Bản đồ" trên header
6. **Xóa ảnh**: Trong màn hình chi tiết, nhấn nút "Xóa ảnh"

## Xử lý lỗi thường gặp

### Google Maps không hiển thị

- Kiểm tra API key đã được cấu hình đúng trong `app.json`
- Đảm bảo đã bật **Maps SDK for Android** trong Google Cloud Console
- Build lại app sau khi thay đổi `app.json`

### Gemini AI không tạo mô tả

- Kiểm tra API key đã được cấu hình đúng trong `src/config.js`
- Kiểm tra internet connection
- Kiểm tra quota của Gemini API

### Không lấy được vị trí

- Cấp quyền location trong settings điện thoại
- Bật GPS/Location services
- Thử chụp ảnh ở ngoài trời để tín hiệu GPS tốt hơn

### Build APK thất bại

- Kiểm tra đã đăng nhập EAS CLI: `eas whoami`
- Kiểm tra `app.json` và `eas.json` syntax đúng
- Xóa `node_modules` và `package-lock.json`, chạy lại `npm install`

## Dependencies chính

- **expo**: ~53.0.0
- **react-native**: ~0.81.5
- **expo-image-picker**: Camera và gallery
- **expo-location**: GPS location
- **@react-native-async-storage/async-storage**: Local storage
- **react-native-maps**: Google Maps
- **@google/generative-ai**: Gemini AI
- **@react-navigation/native**: Navigation

## License

MIT

## Tác giả

Dự án bài tập lớp - Mobile Development

---

**Lưu ý**: Đây là project học tập. API keys nên được bảo mật tốt hơn trong môi trường production.

