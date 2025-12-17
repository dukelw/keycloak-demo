# 🔐 Keycloak Setup Guide

This guide walks you through setting up Keycloak server for the React SSO demo application.

## Prerequisites

- Docker and Docker Compose installed
- Ports 8080 available on your machine

## Quick Start

### 1. Start Keycloak Server

```bash
docker-compose up -d
```

### 2. Access Keycloak Admin Console

- URL: http://localhost:8080
- Username: `admin`
- Password: `admin`

### 3. Create Realm

1. Click on the **master** dropdown (top left)
2. Click **Create Realm**
3. Enter Realm name: `demo`
4. Click **Create**

### 4. Create Client

1. Navigate to **Clients** → **Create client**

**General Settings:**

- Client type: `OpenID Connect`
- Client ID: `reactjs-client`
- Click **Next**

**Capability config:**

- ❌ **Client authentication**: `OFF` (Important for public clients)
- ❌ **Authorization**: `OFF`
- ✅ **Standard flow**: `ON`
- ✅ **Direct access grants**: `ON`
- Click **Next**

**Login settings:**

- Valid redirect URIs:
  - `http://localhost:5173/*`
  - `http://localhost:3000/*`
- Valid post logout redirect URIs:
  - `http://localhost:5173/*`
  - `http://localhost:3000/*`
- Web origins:
  - `http://localhost:5173`
  - `http://localhost:3000`
- Click **Save**

### 5. Create Test User

1. Navigate to **Users** → **Add user**

**User details:**

- Username: `testuser`
- Email: `testuser@example.com`
- First name: `Test`
- Last name: `User`
- ✅ **Email verified**: `ON`
- Click **Create**

**Set password:**

1. Go to **Credentials** tab
2. Click **Set password**
3. Password: `password123`
4. ❌ **Temporary**: `OFF`
5. Click **Save**
6. Confirm by clicking **Save password**

### 6. Verify Configuration

Test the OpenID configuration endpoint:

```bash
curl http://localhost:8080/realms/demo/.well-known/openid-configuration
```

You should see a JSON response with Keycloak endpoints.

### 7. Testing

```bash
npm run dev
```

then go to http://localhost:5173 to test.

## Configuration Summary

| Setting           | Value                              |
| ----------------- | ---------------------------------- |
| **Keycloak URL**  | `http://localhost:8080`            |
| **Client URL**    | `http://localhost:5173`            |
| **Realm**         | `demo`                             |
| **Client ID**     | `reactjs-client`                   |
| **Client Type**   | Public (Client authentication OFF) |
| **Test User**     | `testuser`                         |
| **Test Password** | `password123`                      |

## Troubleshooting

### Port 8080 already in use

```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill -9 <PID>
```

### Cannot access Keycloak Admin Console

```bash
# Check if container is running
docker ps

# Check logs
docker logs keycloak

# Restart container
docker restart keycloak
```

### 401 Unauthorized Error

- Ensure **Client authentication** is `OFF`
- Verify **Valid redirect URIs** match your app URL
- Check **Web origins** are configured correctly

## Advanced Configuration

### Enable User Registration

1. Navigate to **Realm settings** → **Login**
2. ✅ Enable **User registration**
3. Click **Save**

### Customize Login Theme

1. Navigate to **Realm settings** → **Themes**
2. Select desired theme from **Login theme** dropdown
3. Click **Save**
