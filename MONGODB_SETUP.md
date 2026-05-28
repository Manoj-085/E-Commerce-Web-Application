# 🔧 MongoDB Setup - Quick Start

## Your Registration Error
The "Registration failed" error is appearing because **MongoDB is not connected**. Follow these 2 options:

---

## ✅ Option 1: MongoDB Atlas (Recommended - 5 min setup)

### Step 1: Create Free MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" (or use Google/GitHub login)
3. Create an account (free forever tier available)

### Step 2: Create a Database Cluster
1. After login, click "Create a Deployment"
2. Choose **FREE** tier ("M0 Cluster")
3. Select your region (closest to you)
4. Click "Create Deployment"
5. Wait 2-5 minutes for cluster to be ready

### Step 3: Setup Connection
1. Click "Connect"
2. Click "Drivers"
3. Select **Node.js** and version 5.9+
4. Copy the connection string (it looks like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cartzen
   ```

### Step 4: Create Database User
1. In MongoDB Atlas, go to "Database Access"
2. Click "Add New Database User"
3. Set username: `cartzen_user`
4. Set password: `cartzen_password`
5. Add built-in role: `readWriteAnyDatabase`
6. Click "Add User"

### Step 5: Whitelist Your IP
1. Go to "Network Access"
2. Click "Add IP Address"
3. Choose "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 6: Update .env File
Open `backend/.env` and replace:
```env
MONGO_URI=mongodb+srv://cartzen_user:cartzen_password@cluster0.xxxxx.mongodb.net/cartzen?retryWrites=true&w=majority
```

Replace:
- `xxxxx` with your cluster name (from connection string)
- `cartzen_user` with your username
- `cartzen_password` with your password

---

## ✅ Option 2: MongoDB Local Installation

### Windows - Install MongoDB Community
1. Download: https://www.mongodb.com/try/download/community
2. Run installer
3. Choose **Install as a Service**
4. Complete installation
5. MongoDB will start automatically

### Update .env
```env
MONGO_URI=mongodb://localhost:27017/cartzen
```

---

## 🚀 After MongoDB Setup

### 1. Restart Backend
In terminal where backend is running, press `Ctrl+C` and restart:
```bash
cd "c:\Users\G MANOJ KUMAR YADAV\OneDrive\Desktop\e-comm\backend"
npm run dev
```

### 2. Seed Database (Optional - adds demo data)
```bash
npm run seed
```

### 3. Refresh Browser
Go to http://localhost:5173/register

### 4. Test Registration
Try signing up - it should work now! ✅

---

## 📋 Expected Output After Connection

When backend connects, you should see:
```
Server running on port 5000
MongoDB Connected: <cluster-name>
```

---

## ❓ Still Not Working?

**Backend shows error connecting to MongoDB:**
- Check `.env` file - copy the EXACT connection string from MongoDB Atlas
- Verify username and password are correct
- Make sure IP is whitelisted in MongoDB Atlas

**Registration still fails:**
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Look for error message
4. Check backend terminal for error logs

---

## 🎯 Demo Credentials (After seeding)
```
Admin:
Email: admin@example.com
Password: admin123

User:
Email: john@example.com
Password: user123
```
