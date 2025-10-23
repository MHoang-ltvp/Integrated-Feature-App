# Hướng dẫn lấy API Keys

## 1. Lấy Google Maps API Key

### Bước 1: Tạo Google Cloud Project
1. Truy cập: https://console.cloud.google.com/
2. Đăng nhập bằng tài khoản Google
3. Nhấn **Select a project** > **New Project**
4. Đặt tên project (ví dụ: "Photo App")
5. Nhấn **Create**

### Bước 2: Bật Maps SDK
1. Trong project vừa tạo, vào menu bên trái
2. Chọn **APIs & Services** > **Library**
3. Tìm và bật các API sau:
   - **Maps SDK for Android** (nhấn Enable)
   - **Maps SDK for iOS** (nhấn Enable)

### Bước 3: Tạo API Key
1. Vào **APIs & Services** > **Credentials**
2. Nhấn **+ CREATE CREDENTIALS** > **API Key**
3. Copy API key vừa tạo

### Bước 4: Cấu hình API Key Restrictions (Tùy chọn)

**QUAN TRỌNG**: Cho project học tập, bạn có thể **BỎ QUA** bước này!

Nếu muốn restrict API key (bảo mật hơn):
1. Nhấn **Edit API Key**
2. Chọn **Application restrictions** > **None** (Khuyến nghị cho học tập)
3. Hoặc chọn **Android apps**:
   - Package name: `com.photoapp.app`
   - SHA-1: Lấy từ EAS build (xem hướng dẫn bên dưới)

**Lấy SHA-1 từ EAS**:
- Build app: `eas build --platform android --profile preview`
- Vào https://expo.dev > Project > Credentials > Android > Keystore
- Copy SHA-1 Fingerprint

### Bước 5: Cấu hình trong app
Mở file `app.json`, tìm dòng:
```json
"apiKey": "YOUR_GOOGLE_MAPS_API_KEY_ANDROID"
```

Thay bằng API key vừa copy:
```json
"apiKey": "AIzaSyA..."
```

---

## 2. Lấy Gemini AI API Key

### Bước 1: Truy cập Google AI Studio
1. Vào: https://makersuite.google.com/app/apikey
2. Đăng nhập bằng tài khoản Google

### Bước 2: Tạo API Key
1. Nhấn **Create API Key**
2. Chọn project (hoặc tạo mới)
3. Copy API key

### Bước 3: Cấu hình trong app
Mở file `src/config.js`, tìm dòng:
```javascript
export const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```

Thay bằng API key vừa copy:
```javascript
export const GEMINI_API_KEY = 'AIzaSyB...';
```

---

## 3. Kiểm tra cấu hình

### Kiểm tra Google Maps
- Sau khi build và cài đặt app
- Vào màn hình "Bản đồ"
- Nếu thấy bản đồ hiển thị → Thành công! ✅
- Nếu thấy màn hình xám → API key chưa đúng ❌

### Kiểm tra Gemini AI
- Chụp một bức ảnh mới
- Xem chi tiết ảnh
- Nếu thấy mô tả chi tiết → Thành công! ✅
- Nếu thấy "AI description unavailable" → API key chưa đúng ❌

---

## Lưu ý quan trọng

⚠️ **Bảo mật API Keys**:
- Không commit API keys lên GitHub/GitLab công khai
- Không chia sẻ API keys với người khác
- Hạn chế sử dụng API keys trong Google Cloud Console

💰 **Chi phí**:
- Google Maps: Miễn phí $200/tháng (đủ cho demo)
- Gemini AI: Miễn phí 15 requests/phút (đủ cho học tập)

🔧 **Troubleshooting**:
- Nếu API không hoạt động, chờ 5-10 phút sau khi tạo key
- Clear cache và rebuild app sau khi thay đổi config
- Kiểm tra internet connection

---

## Liên hệ hỗ trợ

Nếu gặp vấn đề:
1. Đọc lại hướng dẫn kỹ
2. Kiểm tra console/terminal có lỗi gì
3. Google error message
4. Hỏi trợ giảng/giáo viên

