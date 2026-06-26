require("dotenv").config();

const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
const chatRoutes = require("./routes/chatRoutes");

app.use("/api/chat", chatRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to LRA SmartAssist AI");
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});