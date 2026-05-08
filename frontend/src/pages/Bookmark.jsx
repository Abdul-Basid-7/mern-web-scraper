import { useContext, useEffect, useState } from "react";

import API from "../services/api";

import Loader from "../components/Loader";
import StoryCard from "../components/StoryCard";

import { AuthContext } from "../context/AuthContext";

const Bookmarks = () => {
  const { user, updateUser } =
    useContext(AuthContext);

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

  const handleBookmark = async (storyId) => {
    try {
      const { data } = await API.post(
        `/stories/${storyId}/bookmark`
      );

      const updatedBookmarks = data.bookmarks;

      updateUser({
        ...user,
        bookmarks: updatedBookmarks,
      });

      setStories((prev) =>
        prev.filter(
          (story) => story._id !== storyId
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-extrabold text-gray-800">
            Your Bookmarks
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Manage your saved Hacker News stories
          </p>
        </div>

        {stories.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
            <h2 className="text-3xl font-bold text-gray-700">
              No bookmarks yet
            </h2>

            <p className="mt-4 text-gray-500">
              Save stories from the homepage to
              see them here.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story) => (
              <StoryCard
                key={story._id}
                story={story}
                onBookmark={handleBookmark}
                isLoggedIn={true}
                isBookmarked={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks;