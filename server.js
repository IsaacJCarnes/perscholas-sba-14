//Configure our .env file
import "dotenv/config";
import './config/connection.js'
import "./config/passport.js"
import express from "express";
import userRoutes from "./routes/userRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import bookmarkRoutes from "./routes/bookmarkRoutes.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/users/auth/github", authRoutes);
app.use("/api/bookmarks", bookmarkRoutes)

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});