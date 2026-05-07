import { useEffect, useState, useContext } from "react";

import API from "../services/api";

import Loader from "../components/Loader";
import StoryCard from "../components/StoryCard";

import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const { user } = useContext(AuthContext);

  const [stories, setStories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const { data } = await API.get("/stories");

      setStories(data.stories);
    } catch (error) {
      setError("Failed to fetch stories");
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async (storyId) => {
    try {
      await API.post(
        `/stories/${storyId}/bookmark`
      );

      alert("Bookmark updated");
    } catch (error) {
      alert("Bookmark failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Hacker News Stories
      </h1>

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {stories.map((story) => (
          <StoryCard
            key={story._id}
            story={story}
            onBookmark={handleBookmark}
            isLoggedIn={!!user}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;