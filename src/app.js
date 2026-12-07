
const express = require("express");
const UserService = require("./services/UserService");

const app = express();

app.use(express.json());

// In-memory user repository
const users = [];

const userRepository = {
    async findAll() {
        return users;
    },

    async findByEmail(email) {
        return users.find(user => user.email === email) || null;
    },

    async create(userData) {
        const newUser = {
            id: users.length + 1,
            ...userData
        };

        users.push(newUser);
        return newUser;
    }
};

const userService = new UserService(userRepository);

// GET all users
app.get("/api/users", async (req, res) => {
    const allUsers = await userService.getAllUsers();
    res.status(200).json(allUsers);
});

// POST create user
app.post("/api/users", async (req, res) => {
    try {
        const newUser = await userService.createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
});

module.exports = app;
