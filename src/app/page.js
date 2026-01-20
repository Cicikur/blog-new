// pages/index.js or pages/home.js
"use client"
import { useEffect, useState } from 'react';
import fetchBlogs from "@/hooks/fetchBlogs";
import Card from "@/components/Card";
import MiniCard from "@/components/MiniCard";
import Categories from "@/components/Categories";
import Coins from "@/components/navbar/Coins";
import Head from "next/head";
import Subscribe from "@/components/Subscribe";

// Helper function to extract text content from ContentDva
function extractTextFromContentDva(contentDva) {
    if (!contentDva || !Array.isArray(contentDva)) return '';

    return contentDva.map(block => {
        if (block.type === 'paragraph') {
            return block.children.map(child => child.text).join(' ');
        }
        // Add more conditions here for other block types if needed
        return '';
    }).join(' ');
}

const Home = () => {
    const [featuredBlogs, setFeaturedBlogs] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [visibleCards, setVisibleCards] = useState(6);
    const cardsIncrement = 3;
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch featured blogs (usually just a few)
                const featuredResponse = await fetchBlogs('&filters[isFeatured][$eq]=true&sort[0]=publishedAt:desc');

                // Fetch ALL non-featured blogs by getting all pages
                let allBlogs = [];
                let page = 1;
                let hasMore = true;

                while (hasMore) {
                    const response = await fetchBlogs(
                        `&filters[isFeatured][$eq]=false&sort[0]=publishedAt:desc&pagination[page]=${page}&pagination[pageSize]=100`
                    );

                    if (response.data && response.data.length > 0) {
                        allBlogs = [...allBlogs, ...response.data];

                        // Check if we need to fetch more pages
                        if (response.meta?.pagination) {
                            hasMore = page < response.meta.pagination.pageCount;
                            page++;
                        } else {
                            // If no pagination meta, assume we got all
                            hasMore = false;
                        }
                    } else {
                        hasMore = false;
                    }
                }

                setFeaturedBlogs(featuredResponse.data || []);
                setBlogs(allBlogs);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching blogs:', error);
                setError('Failed to fetch blogs');
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleLoadMore = () => {
        setVisibleCards(prevVisibleCards => prevVisibleCards + cardsIncrement);
    };

    const filteredBlogs = blogs.filter(blog => {
        const matchesCategory = selectedCategory === 'All' || blog.attributes.Category === selectedCategory;
        const searchLower = searchQuery.toLowerCase();
        const contentText = extractTextFromContentDva(blog.attributes.ContentDva);
        const matchesSearch =
            blog.attributes.Title.toLowerCase().includes(searchLower) ||
            blog.attributes.Summary.toLowerCase().includes(searchLower) ||
            contentText.toLowerCase().includes(searchLower);
        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div
            className="max-w-[1360px] md:mx-24 lg:mx-auto bg-main bg-top bg-cover bg-no-repeat md:bg-right md:bg-cover md:bg-no-repeat text-white">
            {featuredBlogs.map(featuredBlog => (
                <Card
                    key={featuredBlog.id}
                    category={featuredBlog.attributes.Category}
                    title={featuredBlog.attributes.Title}
                    date={featuredBlog.attributes.date}
                    slug={featuredBlog.attributes.slug}
                    thumbnail={featuredBlog.attributes.Thumbnail.data.attributes.url}
                    publishedAt={featuredBlog.attributes.publishedAt}
                    alt={featuredBlog.attributes.Thumbnail.data.attributes.alternativeText}
                />
            ))}
            <div className="lg:hidden">
                <Coins/>
            </div>
            <Categories
                setSelectedCategory={setSelectedCategory}
                setSearchQuery={setSearchQuery}
                searchQuery={searchQuery}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredBlogs.slice(0, visibleCards).map(blog => (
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
            {visibleCards < filteredBlogs.length && (
                <div className="flex justify-center mt-4">
                    <button
                        className="bg-teterboja text-white py-2.5 rounded-lg mt-10 w-[178px]"
                        onClick={handleLoadMore}
                    >
                        Load More
                    </button>
                </div>
            )}
            <div className=" p-4 md:p-0 mt-20">
                <Subscribe isMobileFriendly={false}/>
            </div>
        </div>
    );
};

export default Home;