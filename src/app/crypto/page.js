import CategoryPage from '@/components/CategoryPage';

export async function generateMetadata() {
    return {
        title: 'Latest crypto industry trends and tether.bet news',
        description: 'Stay informed about the latest trends in the crypto industry and updates from tether.bet for valuable insights and expert advice.',
        keywords: 'crypto news, cryptocurrency, blockchain, Bitcoin, Ethereum, crypto market analysis',
        alternates: {
            canonical: 'https://blog.tether.bet/crypto',
        },
        openGraph: {
            title: 'Latest crypto industry trends and tether.bet news',
            description: 'Stay informed about the latest trends in the crypto industry and updates from tether.bet for valuable insights and expert advice.',
            url: 'https://blog.tether.bet/crypto',
            type: 'website',
            images: [
                {
                    url: "https://blog.tether.bet/assets/thumbic.webp",
                    width: 1200,
                    height: 630,
                    alt: "blog|tether.bet",
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Latest crypto industry trends and tether.bet news',
            description: 'Stay informed about the latest trends in the crypto industry and updates from tether.bet for valuable insights and expert advice.',
            images: [
                {
                    url: "https://blog.tether.bet/assets/thumbic.webp",
                    width: 1200,
                    height: 630,
                    alt: "blog|tether.bet",
                },
            ],
            site: '@tether.bet',
        },
        author: 'tether.bet'
    };
}

const Crypto = () => {
    return <CategoryPage category="Crypto" />;
};

export default Crypto;