# 🔧 Hướng dẫn cấu hình Keycloak

Hướng dẫn chi tiết từng bước để cấu hình Keycloak cho React.js SSO.

## 📋 Các bước cấu hình

### Bước 1: Truy cập Keycloak Admin Console

1. Mở trình duyệt và truy cập: **http://localhost:8080**
2. Click **"Administration Console"**
3. Đăng nhập:
   - Username: `admin`
   - Password: `admin`

### Bước 2: Tạo Realm mới

1. Hover chuột lên **"admin"** ở góc trên bên trái
2. Click **"Create Realm"**
3. Nhập thông tin:
   - Realm name: `demo`
4. Click **"Create"**

### Bước 3: Tạo Client

1. Trong Realm `demo`, click menu **"Clients"** bên trái
2. Click nút **"Create client"**
3. **General Settings:**
   - Client type: `OpenID Connect`
   - Client ID: `reactjs-client`
   - Name: `React.js Application` (optional)
4. Click **"Next"**

5. **Capability config:**
   - Client authentication: **OFF** (demo đơn giản, nếu có JWT thì ON)
   - Authentication flow:
     - ✅ Standard flow
     - ✅ Direct access grants
6. Click **"Next"**

7. **Login settings:**
   - Valid redirect URIs:
     ```
     http://localhost:5173/*
     ```
   - Valid post logout redirect URIs:
     ```
     http://localhost:5173/*
     ```
   - Web origins:
     ```
     http://localhost:5173
     ```
8. Click **"Save"**

### Bước 4: Lấy Client Secret

1. Vào **"Clients"** → Click vào `reactjs-client`
2. Click tab **"Credentials"**
3. Copy **"Client secret"** (bạn sẽ cần dùng trong React.js config)

### Bước 5: Tạo User

1. Click menu **"Users"** bên trái
2. Click **"Add user"**
3. Nhập thông tin:
   - Username: `testuser`
   - Email: `testuser@example.com`
   - First name: `Test`
   - Last name: `User`
   - Email verified: **ON**
4. Click **"Create"**

### Bước 6: Set Password cho User

1. Vào user vừa tạo (testuser)
2. Click tab **"Credentials"**
3. Click **"Set password"**
4. Nhập:
   - Password: `password123`
   - Password confirmation: `password123`
   - Temporary: **OFF** (toggle tắt để không cần đổi password lần đầu login)
5. Click **"Save"**
6. Confirm **"Set password"**

## ✅ Verify Configuration

Sau khi hoàn thành các bước trên, bạn cần có:

1. ✅ Realm: `demo`
2. ✅ Client ID: `reactjs-client`
3. ✅ Client Secret: `[your-secret]`
4. ✅ User: `testuser` với password `password123`

```

## 🔍 Testing

Để test cấu hình Keycloak:

1. Truy cập: `http://localhost:8080/realms/demo/.well-known/openid-configuration`
2. Thấy JSON configuration của OpenID Connect
3. Kiểm tra các endpoints như `authorization_endpoint`, `token_endpoint`, etc.
```
