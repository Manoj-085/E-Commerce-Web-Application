# CartZen E-Commerce Setup Guide

## ✅ What's Been Fixed

### 1. **Registration Issues** 
- ✅ Fixed CartZen branding (logo "C" and text)
- ✅ Added proper error handling and display
- ✅ Improved error messages with auto-dismiss (5 seconds)
- ✅ Added field validation before submission

### 2. **Product Display**
- ✅ All products have real image URLs from Unsplash
- ✅ Categories fully supported: Electronics, Clothing, Books, Home & Garden, Sports, Beauty, Toys, Food, Other
- ✅ Brand filtering added
- ✅ All product images will display with fallback placeholder

### 3. **Backend Stability**
- ✅ Added try-catch error handling to all controllers
- ✅ Proper error propagation to frontend
- ✅ Better API error messages

### 4. **Database Configuration**
- ✅ Updated .env for local MongoDB connection
- ✅ MongoDB URI: `mongodb://localhost:27017/cartzen`

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14+)
- **MongoDB** running locally (or update MONGO_URI in .env)
- **npm** or **yarn**

### Step 1: Install MongoDB (if not installed)
```bash
# Windows - Download from https://www.mongodb.com/try/download/community
# Or use MongoDB Atlas (cloud) and update MONGO_URI in .env
```

### Step 2: Backend Setup
```bash
cd backend
npm install
npm run seed      # Seed demo products, users, and data
npm run dev       # Start backend on port 5000
```

### Step 3: Frontend Setup (in new terminal)
```bash
cd frontend
npm install
npm run dev       # Start frontend on port 5173
```

### Step 4: Test Registration
1. Open http://localhost:5173
2. Click "Sign up" or go to http://localhost:5173/register
3. Fill in details and create account
4. All categories and product photos should display

---

## 📊 Demo Credentials

After running seeder, use these to test:

```
Admin:
Email: admin@example.com
Password: admin123

User:
Email: john@example.com
Password: user123
```

---

## 🛠️ Troubleshooting

### MongoDB Connection Error
**Problem:** `Error: querySrv ECONNREFUSED`

**Solution:**
1. Ensure MongoDB is running: `mongod` (or use MongoDB Compass)
2. Or update `MONGO_URI` in `.env` to your cloud MongoDB:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/cartzen
   ```

### Registration Failed Error
**Problem:** Registration showing errors

**Solution:**
- Check browser console for detailed error
- Ensure backend is running on port 5000
- Verify CORS is enabled (it is by default)
- Check .env CLIENT_URL matches frontend URL

### Products Not Showing Images
**Problem:** Product images not loading

**Solution:**
- Backend should serve images from Unsplash URLs
- ProductCard component has fallback placeholder
- Ensure internet connection (images are external URLs)
- Check browser console for 404 errors

### Port Already in Use
**Problem:** Port 5000 or 5173 already in use

**Solution:**
```bash
# Change port in .env (backend) or vite.config.js (frontend)
# Or kill existing process on that port
```

---

## 📁 Key Files Modified

- `backend/controllers/authController.js` - Added error handling
- `backend/controllers/productController.js` - Added error handling + brand filter
- `backend/.env` - Updated MongoDB URI
- `frontend/src/pages/Register.jsx` - Fixed branding + error display
- `frontend/src/pages/Login.jsx` - Updated logo

---

## 🎯 Features Working

✅ User Registration & Login  
✅ All Product Categories Display  
✅ Product Images from Unsplash  
✅ Search & Filter Products  
✅ Add to Cart  
✅ Wishlist  
✅ Orders  
✅ Admin Dashboard  
✅ Real-time Updates (Socket.IO)  

---

## 📞 Support

For detailed setup, check:
- README.md - Project overview
- Backend package.json - Dependencies
- Frontend package.json - Dependencies

Enjoy CartZen! 🛒
