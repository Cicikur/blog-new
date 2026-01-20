import {Rubik} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Header from "@/components/navbar/Header";
import Footer from "@/components/footer/Footer";
import Coins from "@/components/navbar/Coins";
import Ticker from "@/components/navbar/Ticker";
import Script from "next/script"
import PreFooter from "@/components/footer/PreFooter";


const rubik = Rubik({subsets: ["latin"]});

export const metadata = {
    title: "blog.tether.bet|Explore Betting & Crypto Insights",
    description: "Explore the intersection of betting, casino games, and cryptocurrency. Discover insights, tips, and news on crypto betting, and digital currency trends.",
    keywords: "betting, casino games, cryptocurrency, blog, crypto betting, online casinos",
    alternates: {
        canonical: `https://blog.tether.bet`,
    },
    openGraph: {

        title: "blog.tether.bet|Explore Betting & Crypto Insights",
        description: "Explore the intersection of betting, casino games, and cryptocurrency. Discover insights, tips, and news on crypto betting, and digital currency trends.",
        type: "website",
        url: "https://blog.tether.bet",
        site_name: "blog|tether.bet",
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
        card: "summary_large_image",
        title: "blog.tether.bet|Explore Betting & Crypto Insights",
        description: "Explore the intersection of betting, casino games, and cryptocurrency. Discover insights, tips, and news on crypto betting, and digital currency trends.",
        site: "@tether.bet",
        images: [
            {
                url: "https://blog.tether.bet/assets/thumbic.webp",
                width: 1200,
                height: 630,
                alt: "blog|tether.bet",
            },
        ],
    }


    };

    export default function RootLayout({children}) {
        return (
            <html lang="en">
            <head>
                <Script
                    strategy="afterInteractive"
                    src="https://www.googletagmanager.com/gtag/js?id=G-N43E8G64GK"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-N43E8G64GK');
    `}
                </Script>
                <Script
                    id="website-schema"
                    type="application/ld+json"
                    data-schema="website" // Add data attribute to identify website schema
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "WebSite",
                            "name": "tether.bet blog",
                            "url": "https://blog.tether.bet",
                            "description": "Explore the intersection of betting, casino games, and cryptocurrency. Discover insights, tips, and news on crypto betting, and digital currency trends.",
                            "publisher": {
                                "@type": "Organization",
                                "name": "tether.bet",
                                "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://blog.tether.bet/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fheader.9c83e89b.webp&w=1920&q=75"
                                }
                            }
                        }, null, 2)
                    }}
                />
            </head>
            <body className={rubik.className}>

            <Navbar/>
            <Header/>
            <Ticker></Ticker>
            <div className="hidden lg:block"><Coins/></div>
            {children}
            <PreFooter></PreFooter>
            <Footer/>
            </body>
            </html>
        );
    }
