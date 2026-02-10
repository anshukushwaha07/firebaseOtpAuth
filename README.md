# Firebase OTP Authentication

A complete full-stack application demonstrating Firebase OTP (One-Time Password) authentication using Express.js backend and React frontend with Vite.

## Features

✅ Firebase Phone Authentication with OTP  
✅ Secure token verification with middleware  
✅ CORS enabled for seamless frontend-backend communication  
✅ Security headers with Helmet  
✅ Modern React UI with Vite  
✅ Protected API routes with ID token verification  

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Firebase Project** (Create one at [Firebase Console](https://console.firebase.google.com))
- **Git** (optional, for cloning)

---

## Project Structure

```
.
├── backend/                    # Express.js server
│   ├── src/
│   │   ├── app.js             # Main Express app
│   │   ├── config/
│   │   │   └── firebase.js    # Firebase Admin SDK initialization
│   │   ├── middleware/
│   │   │   └── authMiddleware.js  # Token verification middleware
│   │   └── routes/
│   │       └── userRoutes.js  # User authentication routes
│   ├── serviceAccountKey.json # Firebase service account (DO NOT COMMIT)
│   └── package.json
│
└── frontend/                   # React + Vite app
    ├── src/
    │   ├── App.jsx            # Main App component
    │   ├── components/
    │   │   └── PhoneLogin.jsx # OTP login component
    │   ├── config/
    │   │   └── firebase.config.js  # Firebase client SDK config
    │   └── main.jsx           # React entry point
    ├── package.json
    └── vite.config.js
```

---

## Setup Instructions

### Step 1: Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or use an existing one
3. Enable **Phone Authentication**:
   - Go to **Authentication** > **Sign-in method**
   - Enable **Phone** provider
4. Create a **Web App** in your Firebase project
5. Create a **Service Account** for backend:
   - Go to **Project Settings** > **Service Accounts**
   - Click **Generate New Private Key**
   - Save the JSON file securely

---

### Step 2: Backend Setup

#### 2.1 Clone/Setup Backend Folder

```bash
cd backend
npm install
```

#### 2.2 Configure Firebase Service Account

1. Place the service account JSON file you downloaded from Firebase in the `backend/` folder
2. Name it `serviceAccountKey.json`

**⚠️ IMPORTANT:** Never commit this file to version control. Add it to `.gitignore`:

```bash
echo "serviceAccountKey.json" >> .gitignore
```

#### 2.3 Create Environment Variables (Optional)

Create a `.env` file in the `backend/` folder:

```env
PORT=5000
NODE_ENV=development
```

#### 2.4 Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server runs on `http://localhost:5000`

---

### Step 3: Frontend Setup

#### 3.1 Navigate to Frontend Folder

```bash
cd frontend
npm install
```

#### 3.2 Configure Firebase Web Config

Edit `src/config/firebase.config.js` and add your Firebase Web App credentials:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

**Find these values in Firebase Console:**
1. Go to **Project Settings** > **General**
2. Scroll to **Your apps** section
3. Select your Web App and copy the config

#### 3.3 Start Frontend Development Server

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` (or the URL shown in terminal)

---

## Running the Application

### Terminal 1: Start Backend

```bash
cd backend
npm run dev
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm run dev
```

Open your browser and navigate to the frontend URL (typically `http://localhost:5173`)

---

## API Endpoints

### Base URL: `http://localhost:5000/api`

#### 1. **Send OTP**
- **Method:** `POST`
- **Endpoint:** `/user/send-otp`
- **Body:**
  ```json
  {
    "phoneNumber": "+1234567890"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "OTP sent successfully"
  }
  ```

#### 2. **Verify OTP**
- **Method:** `POST`
- **Endpoint:** `/user/verify-otp`
- **Body:**
  ```json
  {
    "verificationId": "...",
    "verificationCode": "123456"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "idToken": "..."
  }
  ```

#### 3. **Protected Route Example**
- **Method:** `GET`
- **Endpoint:** `/user/profile` (requires token)
- **Headers:**
  ```
  Authorization: Bearer <idToken>
  ```

---

## How OTP Authentication Works

```
1. User enters phone number
   ↓
2. Frontend sends request to Firebase
   ↓
3. Firebase sends OTP via SMS
   ↓
4. User receives OTP on phone
   ↓
5. User enters OTP in app
   ↓
6. Firebase verifies OTP
   ↓
7. Firebase returns ID Token
   ↓
8. Frontend stores ID Token
   ↓
9. Token used in Authorization header for API requests
   ↓
10. Backend middleware verifies token
```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000                    # Server port
NODE_ENV=development         # Environment mode
```

### Frontend

Frontend configuration is in `src/config/firebase.config.js`

---

## Security Best Practices

1. **Never commit sensitive files:**
   - `serviceAccountKey.json`
   - `.env` files with credentials

2. **Use HTTPS in production**

3. **Set CORS origin correctly:**
   ```javascript
   // Update in backend app.js for production
   app.use(cors({
     origin: 'https://your-frontend-domain.com'
   }));
   ```

4. **Implement rate limiting** for OTP endpoints

5. **Store tokens securely** in frontend (use secure cookies or localStorage carefully)

---

## Troubleshooting

### Port Already in Use

```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9

# Or use a different port
PORT=5001 npm run dev
```

### Firebase Service Account Error

```
Error: Failed to initialize Firebase Admin SDK
```

**Solution:**
- Verify `serviceAccountKey.json` is in the correct location
- Check file permissions
- Ensure JSON file is valid

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Ensure backend CORS is enabled
- Check frontend is using correct backend URL
- Verify `http://localhost:3000` is in CORS whitelist for development

### OTP Not Received

- Verify phone number format (include country code)
- Check SMS quota in Firebase Console
- Test with Firebase Console's testing phone numbers
- Enable debug mode in browser console

---

## Dependencies

### Backend
- **express** - Web framework
- **firebase-admin** - Firebase Admin SDK
- **cors** - Cross-origin resource sharing
- **helmet** - Security middleware
- **dotenv** - Environment variable management
- **nodemon** - Auto-reload (dev dependency)

### Frontend
- **react** - UI library
- **react-dom** - React DOM library
- **firebase** - Firebase client SDK
- **vite** - Build tool

---

## Scripts

### Backend

```bash
npm run dev    # Start with nodemon (auto-reload)
npm start      # Start production server
```

### Frontend

```bash
npm run dev    # Start Vite dev server
npm run build  # Build for production
npm run lint   # Run ESLint
npm run preview # Preview production build
```

---

## Deployment

### Deploy Backend (Heroku, Render, etc.)

1. Set environment variables on your hosting platform
2. Upload `serviceAccountKey.json` securely
3. Deploy `backend` folder

### Deploy Frontend (Vercel, Netlify, etc.)

1. Build the project: `npm run build`
2. Upload `dist/` folder to your hosting platform

---

## Documentation & Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Phone Authentication](https://firebase.google.com/docs/auth/web/phone-auth)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/)

---

## License

ISC

---

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review Firebase Console logs
3. Check browser console for errors
4. Review server logs in terminal

---

## Author

Anshu Kushwaha

Happy coding! 🚀
