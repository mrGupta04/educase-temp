const express = require("express");
const schoolRoutes = require("./routes/schoolRoutes");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    message: "School Management API is running"
  });
});

app.use(schoolRoutes);

app.use((req, res) => {
  return res.status(404).json({
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({
    message: "Internal server error"
  });
});

module.exports = app;
