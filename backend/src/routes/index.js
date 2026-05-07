const express = require("express");

const authRoutes = require("./authRoutes");
const storyRoutes = require("./storyRoutes");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
  });
});

router.use("/auth", authRoutes);

router.use("/stories", storyRoutes);

module.exports = router;