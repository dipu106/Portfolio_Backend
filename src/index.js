import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import nodeMailerRouter from "./Routers/nodeMailerRouter.js";
import { connection } from "./Models/dbConfig.js";

dotenv.config();

const app = express();

// Database Connection
(async () => {
  try {
    await connection.authenticate();
    console.log("✅ Database Connected");

    await connection.sync();
    console.log("✅ Database Synced");
  } catch (err) {
    console.error("❌ Database Connection Failed:", err);
  }
})();

// CORS
const corsOption = {
  origin: [
    "http://localhost:5173",
    process.env.FRONTEND_URL, // your deployed frontend URL
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(cors(corsOption));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Working Fine",
  });
});

// Routes
app.use("/send/request", nodeMailerRouter);

// Local Development Only
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

// Export for Vercel
export default app;