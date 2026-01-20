import CategoryPage from '@/components/CategoryPage';

export async function generateMetadata() {
    return {
        title: 'Casinos guides, live games, slots, reviews and more',
        description: 'Expert casino guides, live games, slot reviews, tips, and the latest updates by professional gamblers for better gaming experience.',
        keywords: 'casino news, casino guides, casino strategy, gambling news, casino industry updates',
        alternates: {
            canonical: 'https://blog.tether.bet/casino',
        },
        openGraph: {
            title: 'Casinos guides, live games, slots, reviews and more',
            description: 'Expert casino guides, live games, slot reviews, tips, and the latest updates by professional gamblers for better gaming experience.',
            url: 'https://blog.tether.bet/casino',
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
            title: 'Casinos guides, live games, slots, reviews and more',
            description: 'Expert casino guides, live games, slot reviews, tips, and the latest updates by professional gamblers for better gaming experience.',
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

const Casino = () => {
    return <CategoryPage category="Casino" />;
};

export default Casino;