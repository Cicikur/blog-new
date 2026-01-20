/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            {
                source: '/details/:slug',
                destination: '/:slug',
                permanent: true,
            },
            {
                source: '/advantages-of-crypto-betting-why-crypto-betting-websites-like-tether-bet-reign-supreme-in-gambling',
                destination: '/advantages-of-crypto-betting-make-smart-move-with-tether-bet',
                permanent: true,
            },
        ];
    },
    async rewrites() {
        return [
            {
                source: '/sitemap.xml',
                destination: '/server-sitemap.xml',
            },
        ];
    },
};

export default nextConfig;
