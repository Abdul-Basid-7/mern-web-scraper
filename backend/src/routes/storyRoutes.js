const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  scrapeStories,
  getStories,
  getSingleStory,
  toggleBookmark,
} = require("../controllers/storyController");

const router = express.Router();

router.post("/scrape", scrapeStories);

router.get("/", getStories);

router.get("/:id", getSingleStory);

router.post("/:id/bookmark", protect, toggleBookmark);

module.exports = router;