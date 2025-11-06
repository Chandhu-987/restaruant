# DineStay - Restaurant Management System

A full-stack restaurant management application with table reservations, suite bookings, event management, and food ordering.

## 🚀 Features

- **Menu Management**: Browse and order food items
- **Table Reservations**: Book tables with real-time availability
- **Suite Bookings**: Reserve suites for stays
- **Event Management**: Book venues for private events
- **User Dashboard**: Track orders and reservations
- **MongoDB Integration**: All data persists in MongoDB Atlas

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- CORS

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Chandhu-987/restaruant.git
   cd restaruant
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Environment Variables**
   
   Create `.env` file in backend folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   FRONTEND_URL=http://localhost:3000
   JWT_SECRET=your_secret_key
   ENABLE_AUTH=false
   ```

5. **Run the Application**
   
   Backend:
   ```bash
   cd backend
   node server.js
   ```
   
   Frontend:
   ```bash
   cd frontend
   npm start
   ```

## 🌐 Deployment on Render

### Method 1: Using render.yaml (Recommended)

1. **Push code to GitHub** (already done!)

2. **Go to Render Dashboard**
   - Visit: https://dashboard.render.com/
   - Sign up or log in

3. **Create New Blueprint**
   - Click "New +" → "Blueprint"
   - Connect your GitHub account
   - Select repository: `Chandhu-987/restaruant`
   - Render will detect `render.yaml` automatically
   - Click "Apply"

4. **Set Environment Variables**
   
   For Backend (`dinestay-backend`):
   - `MONGO_URI`: Your MongoDB connection string
   - `FRONTEND_URL`: Will be your frontend URL (add after frontend deploys)
   
   For Frontend (`dinestay-frontend`):
   - `REACT_APP_API_URL`: Your backend URL (e.g., https://dinestay-backend.onrender.com)

### Method 2: Manual Deployment

#### Backend Deployment

1. **Go to Render Dashboard** → "New +" → "Web Service"
2. **Connect Repository**: Select `Chandhu-987/restaruant`
3. **Configure Service**:
   - Name: `dinestay-backend`
   - Region: Singapore (or closest to you)
   - Branch: `main`
   - Root Directory: `backend`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. **Add Environment Variables**:
   - `PORT`: `5000`
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: (generate a secure string)
   - `ENABLE_AUTH`: `false`
   - `NODE_ENV`: `production`
5. **Create Web Service**

#### Frontend Deployment

1. **Go to Render Dashboard** → "New +" → "Static Site"
2. **Connect Repository**: Select `Chandhu-987/restaruant`
3. **Configure Service**:
   - Name: `dinestay-frontend`
   - Branch: `main`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`
4. **Add Environment Variable**:
   - `REACT_APP_API_URL`: Your backend URL (from step 1)
5. **Create Static Site**

## 🔑 Important Notes

1. **Free Tier Limitations**:
   - Services spin down after 15 minutes of inactivity
   - First request after spin-down takes ~30 seconds

2. **Update Frontend with Backend URL**:
   - After backend deploys, copy its URL
   - Add it to frontend environment variables
   - Redeploy frontend

3. **Update Backend with Frontend URL**:
   - After frontend deploys, copy its URL
   - Add it to backend's `FRONTEND_URL` environment variable
   - Redeploy backend

4. **MongoDB Atlas**:
   - Ensure IP whitelist allows connections (0.0.0.0/0 for all IPs)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/user/:email` - Get user orders
- `POST /api/orders` - Create new order

### Reservations
- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/user/:email` - Get user reservations
- `POST /api/reservations` - Create new reservation

## 👨‍💻 Author

**Chandhu-987**
- GitHub: [@Chandhu-987](https://github.com/Chandhu-987)

## 📄 License

This project is open source and available under the MIT License.
