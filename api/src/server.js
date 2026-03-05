require("dotenv").config();
const express = require("express");
const activityRoutes = require("./routes/activityRoutes");

const app = express();

app.use(express.json());

app.use("/api/v1/activities", activityRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.API_PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});