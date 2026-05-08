const StoryCard = ({
  story,
  onBookmark,
  isLoggedIn,
  isBookmarked,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-200">
      <div className="p-6">
        <a
          href={story.url}
          target="_blank"
          rel="noreferrer"
        >
          <h2 className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition line-clamp-2">
            {story.title}
          </h2>
        </a>

        <div className="mt-5 space-y-2 text-gray-600">
          <p>
            🔥 <span className="font-semibold">Points:</span>{" "}
            {story.points}
          </p>

          <p>
            👤 <span className="font-semibold">Author:</span>{" "}
            {story.author}
          </p>

          <p>
            ⏰ <span className="font-semibold">Posted:</span>{" "}
            {story.postedAt}
          </p>
        </div>

        {isLoggedIn && (
          <button
            onClick={() => onBookmark(story._id)}
            className={`mt-6 w-full py-3 rounded-xl font-semibold transition ${
              isBookmarked
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-black hover:bg-gray-800 text-white"
            }`}
          >
            {isBookmarked
              ? "Remove Bookmark"
              : "Add Bookmark"}
          </button>
        )}
      </div>
    </div>
  );
};

export default StoryCard;