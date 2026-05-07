const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./src/config/db");
const scrapeHackerNews = require("./src/services/scraperService");
const routes = require("./src/routes");

dotenv.config();

connectDB();
scrapeHackerNews();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running successfully",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});