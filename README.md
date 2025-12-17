# 🔐 Demo Keycloak SSO với Next.js

Demo Single Sign-On (SSO) hoàn chỉnh sử dụng Keycloak và Next.js với Docker.

## 📋 Mục lục

- [Giới thiệu](#giới-thiệu)
- [Yêu cầu](#yêu-cầu)
- [Cài đặt](#cài-đặt)
- [Cấu hình Keycloak](#cấu-hình-keycloak)
- [Chạy ứng dụng](#chạy-ứng-dụng)
- [Kiến trúc](#kiến-trúc)
- [Troubleshooting](#troubleshooting)

## 🎯 Giới thiệu

Project này demo cách tích hợp Keycloak Identity and Access Management với Next.js 14 để tạo hệ thống đăng nhập SSO.

**Tính năng:**

- ✅ Keycloak chạy trong Docker
- ✅ PostgreSQL database
- ✅ Next.js 14 với App Router
- ✅ NextAuth. js v5 (Auth. js)
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Protected routes
- ✅ Session management

## 📦 Yêu cầu

- Docker và Docker Compose
- Node.js 18+
- npm hoặc yarn hoặc pnpm

## 🚀 Cài đặt

### Bước 1: Clone repository

```bash
git clone https://github.com/dukelw/keycloak-demo.git
cd keycloak-demo
```

### Bước 2: Khởi động Keycloak

```bash
# Copy file env (optional)
cp .env.example .env

# Start Keycloak và PostgreSQL
docker-compose up -d

# Kiểm tra logs
docker-compose logs -f keycloak
```

Đợi khoảng 1-2 phút để Keycloak khởi động hoàn toàn.

Truy cập Keycloak Admin Console: **http://localhost:8080**

- Username: `admin`
- Password: `admin`

### Bước 3: Cấu hình Keycloak

Xem hướng dẫn chi tiết tại: **[docs/KEYCLOAK_SETUP.md](docs/KEYCLOAK_SETUP.md)**

**Tóm tắt:**

1. Tạo Realm mới tên `demo`
2. Tạo Client ID: `nextjs-client`
3. Cấu hình Valid Redirect URIs: `http://localhost:3000/*`
4. Lấy Client Secret
5. Tạo test user

### Bước 4: Setup Next.js application

```bash
cd nextjs-app

# Install dependencies
npm install

# Copy env file
cp .env. local.example .env.local
```

Cập nhật file `.env.local` với thông tin từ Keycloak:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-key
KEYCLOAK_ID=nextjs-client
KEYCLOAK_SECRET=your-client-secret-from-keycloak
KEYCLOAK_ISSUER=http://localhost:8080/realms/demo
```

**Tạo NEXTAUTH_SECRET:**

```bash
openssl rand -base64 32
```

### Bước 5: Chạy Next.js app

```bash
npm run dev
```

Mở trình duyệt: **http://localhost:3000**

## 🎮 Sử dụng

1. Truy cập http://localhost:3000
2. Click nút **"Đăng nhập"**
3. Bạn sẽ được redirect đến Keycloak login page
4. Đăng nhập với user đã tạo trong Keycloak
5. Sau khi login thành công, bạn sẽ thấy thông tin user
6. Truy cập **/dashboard** để vào trang protected
7. Click **"Đăng xuất"** để logout

## 🏗️ Kiến trúc

```
┌─────────────┐         ┌──────────────┐         ┌──────────────┐
│   Browser   │────────▶│   Next.js    │────────▶│   Keycloak   │
│             │◀────────│  (Frontend)  │◀────────│     (IdP)    │
└─────────────┘         └──────────────┘         └──────────────┘
                               │                          │
                               │                          │
                               ▼                          ▼
                        ┌──────────────┐         ┌──────────────┐
                        │  NextAuth.js │         │  PostgreSQL  │
                        │   (Session)  │         │  (Database)  │
                        └──────────────┘         └──────────────┘
```

## 🛠️ Troubleshooting

### Keycloak không khởi động

```bash
# Xem logs
docker-compose logs keycloak

# Restart
docker-compose restart keycloak
```

### Lỗi "Invalid redirect_uri"

- Kiểm tra Valid Redirect URIs trong Keycloak Client settings
- Đảm bảo có: `http://localhost:3000/*`

### Lỗi "ECONNREFUSED" khi login

- Kiểm tra Keycloak đang chạy: `docker ps`
- Kiểm tra KEYCLOAK_ISSUER trong `.env.local`

### Session không lưu

- Kiểm tra NEXTAUTH_SECRET đã được set
- Clear browser cookies và thử lại

## 📚 Tài liệu tham khảo

- [Keycloak Documentation](https://www.keycloak.org/documentation)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Next.js Documentation](https://nextjs.org/docs)

## 📝 License

MIT License - Free to use for learning and commercial projects.

## 👨‍💻 Author

Created by [dukelw](https://github.com/dukelw)
