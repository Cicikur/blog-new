/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://blog.tether.bet',
    generateRobotsTxt: true,
    exclude: ['/server-sitemap.xml', '/[slug]'], // Exclude dynamic routes
    robotsTxtOptions: {
        additionalSitemaps: [
            'https://blog.tether.bet/server-sitemap.xml', // Point to the dynamic sitemap
        ],
    },
    // Keep default sitemap generation for static pages
    generateIndexSitemap: true,
    generateSitemapForDefaultLocale: true,
    // Transform function to exclude blog posts from static sitemap
    transform: async (config, path) => {
        // Exclude blog post URLs from the static sitemap
        if (path.match(/^\/[a-zA-Z0-9-]+$/)) {
            return null;
        }
        return {
            loc: path,
            changefreq: config.changefreq,
            priority: config.priority,
            lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
        };
    },
    changefreq: 'daily',
    priority: 0.7,
    autoLastmod: true,
};
