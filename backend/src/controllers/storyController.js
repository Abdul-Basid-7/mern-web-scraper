const Story = require("../models/Story");
const User = require("../models/user");

const scrapeHackerNews = require("../services/scraperService");

const scrapeStories = async (req, res, next) => {
  try {
    const stories = await scrapeHackerNews();

    res.status(200).json({
      success: true,
      message: "Stories scraped successfully",
      stories,
    });
  } catch (error) {
    next(error);
  }
};

const getStories = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 9;

    const skip = (page - 1) * limit;

    const totalStories = await Story.countDocuments();

    const stories = await Story.find()
      .sort({ points: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalStories / limit),
      totalStories,
      stories,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleStory = async (req, res, next) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({
        success: false,
        message: "Story not found",
      });
    }

    res.status(200).json({
      success: true,
      story,
    });
  } catch (error) {
    next(error);
  }
};

const toggleBookmark = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    const storyId = req.params.id;

    const alreadyBookmarked =
      user.bookmarks.includes(storyId);

    if (alreadyBookmarked) {
      user.bookmarks = user.bookmarks.filter(
        (bookmark) => bookmark.toString() !== storyId
      );
    } else {
      user.bookmarks.push(storyId);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: alreadyBookmarked
        ? "Bookmark removed"
        : "Bookmark added",
      bookmarks: user.bookmarks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  scrapeStories,
  getStories,
  getSingleStory,
  toggleBookmark,
};