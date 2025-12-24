import express from "express";
import connectDB from "./config/db.js";
import urlRoutes from "./routes/url.routes.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.use(express.json());
app.use("/", urlRoutes);

app.get("/", (req, res) => {
  res.send("Hello Server is Running");
});

const PORT = process.env.PORT;

app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
  } catch (error) {
    console.error(" Database connection failed:", error.message);
  }
});
