# Quick Start Guide

## 🚀 Bắt đầu nhanh (5 phút)

### 1️⃣ Cài đặt dependencies
```bash
cd photo-app
npm install
```

### 2️⃣ Cấu hình API Keys

**Gemini AI** (`src/config.js`):
```javascript
export const GEMINI_API_KEY = 'AIzaSy...'; // Thay bằng key của bạn
```

**Google Maps** (`app.json`):
```json
"android": {
  "config": {
    "googleMaps": {
      "apiKey": "AIzaSy..." // Thay bằng key của bạn
    }
  }
}
```

### 3️⃣ Chạy app
```bash
npm start
```

Quét QR code bằng **Expo Go** app.

---

## 📦 Build APK (10 phút)

### Lần đầu tiên:
```bash
# Cài EAS CLI
npm install -g eas-cli

# Đăng nhập
eas login

# Build
eas build --platform android --profile preview
```

### Lần sau:
```bash
eas build --platform android --profile preview
```

**Tải APK**: Vào link được hiển thị trong terminal

---

## 🔑 Lấy API Keys nhanh

### Google Maps
1. https://console.cloud.google.com/
2. Tạo project mới
3. Bật **Maps SDK for Android**
4. Tạo API Key

### Gemini AI
1. https://makersuite.google.com/app/apikey
2. Create API Key
3. Copy key

**Chi tiết**: Xem file `HUONG_DAN_API_KEY.md`

---

## ✅ Test checklist

- [ ] Chụp ảnh mới
- [ ] Chọn ảnh từ thư viện
- [ ] Xem chi tiết ảnh
- [ ] Xem mô tả AI
- [ ] Xem vị trí trên bản đồ
- [ ] Xem bản đồ tất cả ảnh
- [ ] Xóa ảnh
- [ ] Đóng app và mở lại (test AsyncStorage)

---

## 🆘 Lỗi thường gặp

**Maps không hiển thị?**
→ Kiểm tra API key trong `app.json`

**AI không tạo mô tả?**
→ Kiểm tra API key trong `src/config.js`

**Không lấy được GPS?**
→ Cấp quyền Location và bật GPS

**Build thất bại?**
→ Chạy `eas whoami` để check login

---

## 📚 Documents

- `README.md` - Hướng dẫn đầy đủ
- `HUONG_DAN_API_KEY.md` - Lấy API keys chi tiết
- `SUMMARY.md` - Tóm tắt dự án
- `QUICK_START.md` - File này

---

**Chúc may mắn! 🎉**

