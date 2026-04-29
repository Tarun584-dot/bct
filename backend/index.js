const express = require("express");
const cors    = require("cors");
require("dotenv").config();

const uploadRoutes = require("./routes/upload");
const verifyRoutes = require("./routes/verify");

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" })); // Vite dev server
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/upload", uploadRoutes);
app.use("/api/verify", verifyRoutes);

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});