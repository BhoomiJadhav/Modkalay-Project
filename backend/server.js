import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import workshopRoutes from "./routes/workshops.js";
import menuRoutes from "./routes/menu.js";
import videoRoutes from "./routes/videos.js";
import subscriberRoutes from "./routes/subscribers.js";
import galleryRoutes from "./routes/gallery.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://quiet-sprite-560cd1.netlify.app/",
    ],
    credentials: true,
  }),
);
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (_, res) =>
  res.json({ status: "ok", brand: "Modakalay" }),
);

app.use("/api/auth", authRoutes);
app.use("/api/workshops", workshopRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/subscribers", subscriberRoutes);
app.use("/api/gallery", galleryRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Modakalay API running on http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  });
