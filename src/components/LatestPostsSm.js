import React from 'react';

import Link from 'next/link';
import fetchBlogs from '@/hooks/fetchBlogs';

async function getLatestPosts() {
    const blogs = await fetchBlogs('&sort[0]=publishedAt:desc&pagination[limit]=5');
    return blogs.data;
}

const LatestPostsSm = async () => {
    const latestPosts = await getLatestPosts();

    return (
        <div className="bg-zinc-950 rounded-lg max-w-[1730px] flex flex-col items-center justify-center mt-10 p-5">
            <h2 className="text-white bg-zinc-950 text-xl font-bold mb-4 self-start">Latest Posts</h2>
            <ul className="flex flex-col w-full space-y-6 bg-zinc-950">
                {latestPosts.slice(0, 5).map((blog) => (
                    <li key={blog.id} className="bg-zinc-950 flex flex-row justify-between items-start">
                        <Link href={`/${blog.attributes.slug}`} className="flex flex-row space-x-3 items-center bg-zinc-950">
                            <img
                                src={blog.attributes.Thumbnail.data.attributes.url}
                                alt={blog.attributes.Title}
                                width={100}
                                height={100}
                                className="rounded-md object-cover"
                            />
                            <div className="flex flex-col">
                                <p className="bg-zinc-950 text-white text-sm">{blog.attributes.Title}</p>

                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LatestPostsSm;