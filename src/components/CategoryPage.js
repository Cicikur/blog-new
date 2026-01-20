// components/CategoryPage.js
"use client"
import { useEffect, useState } from 'react';
import fetchBlogs from "@/hooks/fetchBlogs";
import MiniCard from "@/components/MiniCard";
import Subscribe from "@/components/Subscribe";

const CategoryPage = ({ category }) => {
    const [blogs, setBlogs] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [visibleCards, setVisibleCards] = useState(6);
    const cardsIncrement = 3;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const blogsResponse = await fetchBlogs(`&filters[Category][$eq]=${category}&sort[0]=publishedAt:desc&pagination[page]=1&pagination[pageSize]=1000`);
                setBlogs(blogsResponse.data || []);
                setLoading(false);
            } catch (error) {
                console.error(`Error fetching ${category} blogs:`, error);
                setError(`Failed to fetch ${category} blogs`);
                setLoading(false);
            }
        };

        fetchData();
    }, [category]);

    const handleLoadMore = () => {
        setVisibleCards(prevVisibleCards => prevVisibleCards + cardsIncrement);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="max-w-[1360px] md:mx-24 lg:mx-auto bg-main bg-top bg-cover bg-no-repeat md:bg-right md:bg-cover md:bg-no-repeat text-white">
            <h1 className="text-3xl font-bold mx-[16px] mt-10 mb-6">{category} Blogs</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogs.slice(0, visibleCards).map(blog => (
                    <MiniCard
                        key={blog.id}
                        category={blog.attributes.Category}
                        title={blog.attributes.Title}
                        date={blog.attributes.date}
                        slug={blog.attributes.slug}
                        thumbnail={blog.attributes.Thumbnail.data.attributes.url}
                        summary={blog.attributes.Summary}
                        publishedAt={blog.attributes.publishedAt}
                        alt={blog.attributes.Thumbnail.data.attributes.alternativeText}
                    />
                ))}
            </div>

            {visibleCards < blogs.length && (
                <div className="flex justify-center mt-4">
                    <button
                        className="bg-teterboja text-white py-2.5 rounded-lg mt-10 w-[178px]"
                        onClick={handleLoadMore}
                    >
                        Load More
                    </button>
                </div>
            )}

            <div className="p-4 md:p-0 mt-20">
                <Subscribe isMobileFriendly={false} />
            </div>
        </div>
    );
};

export default CategoryPage;