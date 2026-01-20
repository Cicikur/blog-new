import CategoryPage from '@/components/CategoryPage';

export async function generateMetadata() {
    return {
        title: 'Latest crypto sports guides, news, match previews and more.',
        description: 'Latest crypto sports betting guides, news, match previews, tips, and updates to elevate your betting experience at tether.bet.',
        keywords: 'sports news, sports coverage, sports analysis, sports updates, sports blogs',
        alternates: {
            canonical: 'https://blog.tether.bet/sports',
        },
        openGraph: {
            title: 'Latest crypto sports guides, news, match previews and more.',
            description: 'Latest crypto sports betting guides, news, match previews, tips, and updates to elevate your betting experience at tether.bet.',
            url: 'https://blog.tether.bet/sports',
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
            title: 'Latest crypto sports guides, news, match previews and more.',
            description: 'Latest crypto sports betting guides, news, match previews, tips, and updates to elevate your betting experience at tether.bet.',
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

const Sports = () => {
    return <CategoryPage category="Sports" />;
};

export default Sports;