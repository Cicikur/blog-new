'use client';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { useEffect } from 'react';

// Component to handle Twitter embeds
const TwitterEmbed = ({ url }) => {
    useEffect(() => {
        // Load Twitter widget script
        const script = document.createElement('script');
        script.src = "https://platform.twitter.com/widgets.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <blockquote className="twitter-tweet">
            <a href={url}></a>
        </blockquote>
    );
};

// Component to handle custom links with target="_blank"
const CustomLink = ({ children, url }) => {
    // Check if the URL is a video
    const isVideo = /\.(mp4|webm|ogg)$/.test(url) || url.includes('youtube.com') || url.includes('vimeo.com');
    // Check if the URL is a Twitter post
    const isTwitter = url.includes('twitter.com') || url.includes('x.com');

    if (isTwitter) {
        return <TwitterEmbed url={url} />;
    }

    if (isVideo) {
        // For YouTube videos
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const videoId = url.split('v=')[1] || url.split('/').pop();
            return (
                <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${videoId}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            );
        }
        // For direct video files
        return <video src={url} controls>Your browser does not support the video tag.</video>;
    }

    // For regular links
    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            {children || url}
        </a>
    );
};

// Main block renderer component
const CustomBlockRenderer = ({ content }) => {
    if (!content) {
        return <div>No content available.</div>;
    }

    const customBlockRenderer = {
        link: CustomLink,
    };

    return (
        <div>
            <BlocksRenderer content={content} blocks={customBlockRenderer} />
        </div>
    );
};

export default CustomBlockRenderer;