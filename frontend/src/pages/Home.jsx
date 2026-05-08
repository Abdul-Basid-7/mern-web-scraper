import { useEffect, useState, useContext } from "react";

import API from "../services/api";

import Loader from "../components/Loader";
import StoryCard from "../components/StoryCard";

import { AuthContext } from "../context/AuthContext";

const Home = () => {
    const { user, updateUser } =
        useContext(AuthContext);

    const [stories, setStories] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        fetchStories();
    }, [currentPage]);

    const fetchStories = async () => {
        try {
            const { data } = await API.get(`/stories?page=${currentPage}&limit=9`);

            setStories(data.stories);
            setTotalPages(data.totalPages);
            setCurrentPage(data.currentPage)
        } catch (error) {
            setError("Failed to fetch stories");
        } finally {
            setLoading(false);
        }
    };

    const handleBookmark = async (storyId) => {
        try {
            const { data } = await API.post(
                `/stories/${storyId}/bookmark`
            );

            const updatedUser = {
                ...user,
                bookmarks: data.bookmarks,
            };

            updateUser(updatedUser);
        } catch (error) {
            console.log(error);
        }
    };

    if (loading) return <Loader />;

    return (
        <div>
            <section className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                        Hacker News Web Scraper
                    </h1>

                    <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
                        Discover trending Hacker News stories
                        scraped live using MERN Stack,
                        Axios, and Cheerio.
                    </p>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-6 py-12">
                {error && (
                    <p className="text-red-500 mb-6">
                        {error}
                    </p>
                )}

                {stories.length === 0 ? (
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-bold text-gray-700">
                            No stories found
                        </h2>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {stories.map((story) => (
                            <StoryCard
                                key={story._id}
                                story={story}
                                onBookmark={handleBookmark}
                                isLoggedIn={!!user}
                                isBookmarked={user?.bookmarks?.includes(
                                    story._id
                                )}
                            />
                        ))}
                    </div>

                )}
                <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                        disabled={currentPage === 1}
                        onClick={() =>
                            setCurrentPage((prev) => prev - 1)
                        }
                        className="bg-black text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
                    >
                        Previous
                    </button>

                    <span className="text-lg font-semibold">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() =>
                            setCurrentPage((prev) => prev + 1)
                        }
                        className="bg-black text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;