# 🔐 AuthNova – JWT Authentication System

AuthNova is a secure and responsive authentication web application built using React and Node.js. It provides user registration, login, JWT-based authentication, and a protected dashboard.

## ✨ Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Token Generation
- Protected Dashboard
- Token Verification Middleware
- Secure Logout
- Responsive and Modern UI

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Lucide React
- CSS3

### Backend
- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

## 📁 Project Structure

```text
AuthNova/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/abhishekawari/AuthNova.git
```

### 2. Install Backend Dependencies

```bash
cd AuthNova/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
JWT_SECRET=your_secret_key
```

### 4. Start Backend

```bash
node server.js
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd AuthNova/frontend
npm install
```

### 6. Start Frontend

```bash
npm run dev
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /register | Register a new user |
| POST | /login | Login user and generate JWT |
| GET | /protected | Access protected dashboard |

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes require a valid JWT token.
- Environment variables are used for the JWT secret.

## 👨‍💻 Author

**Abhishek Awari**

GitHub: https://github.com/abhishekawari