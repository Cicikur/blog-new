import { getServerSideSitemapIndex } from 'next-sitemap'
import fetchBlogs from '@/hooks/fetchBlogs'

export async function GET() {
    try {
        const blogsData = await fetchBlogs('&pagination[pageSize]=10000');
        const fields = blogsData.data.map(post => ({
            loc: `https://blog.tether.bet/${post.attributes.slug}`,
            lastmod: new Date(post.attributes.updatedAt || post.attributes.publishedAt).toISOString(),
        }));

        // Generate the sitemap content
        const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${fields.map(field => `
  <url>
    <loc>${field.loc}</loc>
    <lastmod>${field.lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
</urlset>`;

        // Return the XML content directly
        return new Response(sitemapContent, {
            headers: {
                'Content-Type': 'application/xml',
                'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
            },
        });
    } catch (error) {
        console.error('Error generating dynamic sitemap:', error);

        // Return a minimal valid XML in case of error
        const errorXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://blog.tether.bet/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;

        return new Response(errorXml, {
            status: 500,
            headers: {
                'Content-Type': 'application/xml',
            },
        });
    }
}