import fetchBlogs from "@/hooks/fetchBlogs";
import styles from './contentsi.css';
import Head from "next/head";
import Link from "next/link";
import MiniCard from "@/components/MiniCard";
import ShareButtons from "@/components/ShareButtons";
import CoinsSm from "@/components/CoinsSm";
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import CustomBlockRenderer from "@/components/CustomBlockRenderer";
import LatestPostsSm from "@/components/LatestPostsSm";
import Subscribe from "@/components/Subscribe";
import TableOfContents from "@/components/TableOfContents";
import SchemaOrg from "@/components/SchemaOrg";


export async function generateMetadata({ params, searchParams }, parent) {
    const slug = params.slug;


    const blogs = await fetchBlogs(`&filters[slug][$eq]=${slug}`);
    const blog = blogs.data.length > 0 ? blogs.data[0] : null;



    if (!blog) {
        return {
            title: 'Blog Not Found',
            description: 'This blog post does not exist.'
        };
    }




    return {
        title: blog.attributes.seo[0].metaTitle || blog.attributes.Title || '',
        description: blog.attributes.seo[0].metaDescription || blog.attributes.description  || '',
        keywords: blog.attributes.seo[0].keywords || '',
        alternates: {
            canonical: `https://blog.tether.bet/${slug}`,
        },
        openGraph: {
            images: blog.attributes.Thumbnail?.data?.attributes?.url
                ? [blog.attributes.Thumbnail.data.attributes.url]
                : [],
            type: 'article',
            description: blog.attributes.seo[0].metaDescription || '',
            title: blog.attributes.seo[0].metaTitle || blog.attributes.Title || '',
            url: `https://blog.tether.bet/${slug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title: blog.attributes.seo[0].metaTitle || blog.attributes.Title || '',
            description: blog.attributes.seo[0].metaDescription || blog.attributes.description || '',
            images: blog.attributes.Thumbnail?.data?.attributes?.url
                ? [blog.attributes.Thumbnail.data.attributes.url]
                : [],
            site: '@tether.bet',
        },
        author: blog.attributes.Author || 'tether.bet'
    };
}


function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


const BlogDetails = async ({ params }) => {
    const blogs = await fetchBlogs(`&filters[slug][$eq]=${params.slug}`);
    const blog = blogs.data.length > 0 ? blogs.data[0] : null;

    const otherBlogsResponse = await fetchBlogs('&filters[isFeatured][$eq]=false&sort[0]=publishedAt:desc');
    const otherBlogs = otherBlogsResponse.data || [];
    const shuffledBlogs = shuffle(otherBlogs);
    const currentUrl = `https://blog.tether.bet/${params.slug}`;

    return (
        <>
            {blog && (
                <SchemaOrg blog={blog} currentUrl={currentUrl} />
            )}
            <div className="max-w-[1360px] mx-[16px] md:mx-24 lg:mx-auto mt-10 lg:grid lg:grid-cols-3 gap-40 text-white">

                <div className="flex flex-col items-start lg:col-span-2">
                    {blog && (
                        <>
                            <div className="flex flex-row space-x-2 mb-5 text-sm">
                                <a href="/" className="text-teterboja">Home</a> <p>/</p> <a
                                href={`https://blog.tether.bet/${blog.attributes.Category.toLowerCase()}`}
                                className="text-teterboja">{blog.attributes.Category}</a> <p>/</p>
                                <p>{blog.attributes.Title}</p>
                            </div>
                            <p className="md:my-0 py-0.5 px-5 rounded-lg border-2 border-teterboja">{blog.attributes.Category}</p>
                            <h1 className="text-3xl md:text-4xl font-bold my-5">{blog.attributes.Title}</h1>
                            <p className="text-[#BCBCBC] mb-10 md:mb-14">{blog.attributes.date}</p>
                            <div className="lg:hidden">
                                <TableOfContents/>
                            </div>
                            <div className="divClass">
                                {blog.attributes.ContentDva ? (
                                    <CustomBlockRenderer content={blog.attributes.ContentDva}/>
                                ) : blog.attributes.Content ? (
                                    <div dangerouslySetInnerHTML={{__html: blog.attributes.Content}}
                                         className={styles.content}></div>
                                ) : (
                                    <p>No content available.</p>
                                )}
                            </div>
                        </>
                    )}
                </div>


                <div className="hidden lg:block">

                    <div className="relative">
                        <div className="mb-6">
                            <Subscribe isMobileFriendly={true}/>
                        </div>
                    </div>


                    <div className="relative">
                        <div className="mt-6">
                            <LatestPostsSm/>
                        </div>
                    </div>
                    <div className="sticky z-30 top-24">
                        <TableOfContents/>
                    </div>
                </div>


                <div className="lg:hidden flex flex-col space-y-6">
                    <div className="mt-10 md:mt-0 mb-0">
                        <Subscribe isMobileFriendly={true}/>
                    </div>



                    <div>
                        <LatestPostsSm/>
                    </div>
                </div>
            </div>

            <div className="max-w-[1360px] mx-[16px] md:mx-24 lg:mx-auto mt-24 flex-col flex text-white">
                <p className="text-xl xl:text-3xl font-bold">More Articles</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {shuffledBlogs.slice(0, 3).map(otherBlog => (
                        <MiniCard
                            key={otherBlog.id}
                            category={otherBlog.attributes.Category}
                            title={otherBlog.attributes.Title}
                            date={otherBlog.attributes.date}
                            thumbnail={otherBlog.attributes.Thumbnail.data.attributes.url}
                            summary={otherBlog.attributes.Summary}
                            slug={otherBlog.attributes.slug}
                        />
                    ))}
                </div>

                <div className="items-center mx-auto mt-5">
                    <Link href="/">
                        <button className="bg-teterboja text-white py-2.5 rounded-lg mt-10 w-[178px]">
                            See all Articles &gt;
                        </button>
                    </Link>
                </div>

                <div className="hidden lg:block p-4 md:p-0 mt-20">
                    <Subscribe isMobileFriendly={false} />
                </div>
            </div>
        </>
    );
};

export default BlogDetails;
