// SchemaOrg.js
'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SchemaOrg = ({ blog, currentUrl }) => {
    const pathname = usePathname();

    useEffect(() => {
        // Remove only blog-specific schema scripts
        const existingBlogSchemas = document.querySelectorAll('script[data-schema="blog-post"]');
        existingBlogSchemas.forEach(schema => schema.remove());

        // Create and inject new blog schema
        const blogSchema = {
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "tether bet blog",
            "url": "https://blog.tether.bet",
            "blogPost": [
                {
                    "@type": "BlogPosting",
                    "headline": blog.attributes.Title,
                    "url": currentUrl,
                    "datePublished": blog.attributes.publishedAt,
                    "dateModified": blog.attributes.updatedAt,
                    "author": {
                        "@type": "Organization",
                        "name": "tether.bet"
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "tether.bet",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://blog.tether.bet/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fheader.9c83e89b.webp&w=1920&q=75"
                        }
                    },
                    "image": blog.attributes.Thumbnail?.data?.attributes?.url || "",
                    "description": blog.attributes.seo?.[0]?.metaDescription || blog.attributes.Summary || "",
                    "mainEntityOfPage": currentUrl
                }
            ],
            "breadCrumbs": [
                {
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "Home",
                            "item": "https://blog.tether.bet"
                        },
                        {
                            "@type": "ListItem",
                            "position": 2,
                            "name": blog.attributes.Category,
                            "item": `https://blog.tether.bet/${blog.attributes.Category.toLowerCase()}`,
                        },
                        {
                            "@type": "ListItem",
                            "position": 3,
                            "name": blog.attributes.Title,
                            "item": currentUrl,
                        }
                    ]
                }

            ]
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.schema = 'blog-post';
        script.text = JSON.stringify(blogSchema, null, 2);
        document.head.appendChild(script);

        // Cleanup
        return () => {
            const scriptToRemove = document.querySelector('script[data-schema="blog-post"]');
            if (scriptToRemove) {
                scriptToRemove.remove();
            }
        };
    }, [pathname, blog, currentUrl]);

    return null;
};

export default SchemaOrg;