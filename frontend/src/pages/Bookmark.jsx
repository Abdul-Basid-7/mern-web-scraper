import { useContext, useEffect, useState } from "react";

import API from "../services/api";

import Loader from "../components/Loader";
import StoryCard from "../components/StoryCard";

import { AuthContext } from "../context/AuthContext";

const Bookmarks = () => {
  const { user } = useContext(AuthContext);

  const [stories, setStories] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const { data } = await API.get("/stories");

      const bookmarkedStories =
        data.stories.filter((story) =>
          user?.bookmarks?.includes(story._id)
        );

      setStories(bookmarkedStories);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Your Bookmarks
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {stories.map((story) => (
          <StoryCard
            key={story._id}
            story={story}
            isLoggedIn={true}
          />
        ))}
      </div>
    </div>
  );
};

export default Bookmarks;