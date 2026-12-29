const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: [
        "https://authnova-frontend.onrender.com",
        "https://abhishekawari.github.io"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());


// Temporary users storage
let users = [];

// Home Route
app.get("/", (req, res) => {
    res.send("AuthNova Backend is Running!");
});

// Registration API
app.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = users.find(
            user => user.username === username
        );

        if (existingUser) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now(),
            username,
            password: hashedPassword
        };

        users.push(newUser);

        res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

// Login API
app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = users.find(
            user => user.username === username
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful!",
            token: token
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

// JWT Authentication Middleware
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = verified;
        next();

   } catch (error) {
    console.log("JWT Error:", error.message);

    return res.status(403).json({
        message: "Invalid or expired token"
    });
}
};

// Protected Route
app.get("/protected", verifyToken, (req, res) => {
    res.status(200).json({
        message: "Welcome to AuthNova Dashboard!",
        user: req.user
    });
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});