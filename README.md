# 🚀 Client User Registration API

A secure RESTful API built using **Node.js**, **MySQL**, and **JWT** for registering client users. This API securely stores user data, hashes passwords, logs IP and timestamp, and returns a JWT token for authentication.

---

## 🧠 Tech Stack

- **Node.js**
- **Express.js**
- **MySQL**
- **bcrypt.js** – for hashing passwords
- **jsonwebtoken** – for token-based authentication
- **dotenv** – for environment configuration

---

## 📁 Project Structure

```
client-user-api/
│
├── config/
│   └── db.js                 # MySQL DB connection setup
│
├── controllers/
│   └── all controllers     # Handles user registration logic
│
├── utils/
│   └── generateToken and validation with role      # JWT token generation utility
│
├── routes/
│   └── all routes endpoints        # Routes for client user actions
│
├── models/
│   └── all modals    # (Optional) Query helper
│
├── .env                      # Environment config file
├── app.js                    # Main server entry point
└── README.md                 # You're reading this 🧠
```

---

## ⚙️ How to Setup


### 1. 📦 Install dependencies

```bash
npm install
```

### 2. ⚙️ Configure .env

Create a `.env` file at the root and add the following variables:

```env
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PORT=your_database_port
DB_PASS=your_database_password
DB_NAME=your_database_name

JWT_SECRET=your_super_secret_key

PORT=port
```

### 4. ▶️ Run the server

```bash
nodemon app.js
```

⚠️ **Make sure your MySQL database is running and configured properly.**

---

## 🧪 API Endpoint

<!-- Authentication Routes -->

### 🔐 POST `/api/auth/admin-login`
### 🔐 POST `/api/auth/admin-register`

<!-- Client -->
### 🔐 POST `/api/auth/client-login`
### 🔐 POST `/api/auth/client-register`
### 🔐 POST `/api/auth/client-changePassword`


#### 📥 Success Response

```json
{
    "message": "✅ Client user registered successfully",
    "client_user_id": 10,
    "token": "eyJhbGciOiJIUzI1NiIsInR...",
    ...
}
```


🔐 **Use `bcrypt.hash(password, 10)` to get a secure 60-character hash.**

---

## 🛡️ Security Features

- Password hashing using bcrypt with 10 salt rounds
- JWT token expires in 2 days ("2d") customize it as you want
---