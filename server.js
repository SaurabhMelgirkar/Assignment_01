const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/users", require("./routes/userRoutes"));

// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
