const axios = require("axios");
const cheerio = require("cheerio");

const Story = require("../models/Story");

const scrapeHackerNews = async () => {
  try {
    console.log("Starting Hacker News scraping...");

    const { data } = await axios.get(
      "https://news.ycombinator.com/newest"
    );

    const $ = cheerio.load(data);

    const stories = [];

    $(".athing").each((index, element) => {
      if (index >= 10) return false;

      const title = $(element)
        .find(".titleline a")
        .text();

      const url = $(element)
        .find(".titleline a")
        .attr("href");

      const subtext = $(element).next();

      const pointsText = subtext
        .find(".score")
        .text();

      const points = parseInt(pointsText) || 0;

      const author = subtext
        .find(".hnuser")
        .text();

      const postedAt = subtext
        .find(".age")
        .text();

      stories.push({
        title,
        url,
        points,
        author,
        postedAt,
      });
    });

    for (const story of stories) {
      const existingStory = await Story.findOne({
        title: story.title,
      });

      if (!existingStory) {
        await Story.create(story);
      }
    }

    console.log("Stories scraped successfully");

    return stories;
  } catch (error) {
    console.error("Scraping Error:", error.message);
    throw error;
  }
};

module.exports = scrapeHackerNews;