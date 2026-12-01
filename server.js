//Configure our .env file
import "dotenv/config";
import './config/connection.js'
import "./config/passport.js"
import express from "express";
import userRoutes from "./routes/userRoutes.js"
import authRoutes from "./routes/authRoutes.js"

// Define our App
const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/users/auth/github", authRoutes);


// Welcome Base route
app.get("/", (req, res) => {
  res.send("Welcome to our Authentication API!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});