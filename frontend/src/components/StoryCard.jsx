const StoryCard = ({
  story,
  onBookmark,
  isLoggedIn,
}) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <a
        href={story.url}
        target="_blank"
        rel="noreferrer"
      >
        <h2 className="text-xl font-bold hover:text-blue-600">
          {story.title}
        </h2>
      </a>

      <div className="mt-3 text-sm text-gray-600 space-y-1">
        <p>
          <span className="font-semibold">
            Points:
          </span>{" "}
          {story.points}
        </p>

        <p>
          <span className="font-semibold">
            Author:
          </span>{" "}
          {story.author}
        </p>

        <p>
          <span className="font-semibold">
            Posted:
          </span>{" "}
          {story.postedAt}
        </p>
      </div>

      {isLoggedIn && (
        <button
          onClick={() => onBookmark(story._id)}
          className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Bookmark
        </button>
      )}
    </div>
  );
};

export default StoryCard;