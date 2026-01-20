
const ThankYou = () => {
    return (
        <>

            <main className="max-w-[1360px] md:mx-24 lg:mx-auto bg-main bg-top bg-cover bg-no-repeat md:bg-right md:bg-cover md:bg-no-repeat text-white min-h-[60vh]">
                <div className="flex flex-col items-center py-20 px-4">
                    <div className="bg-zinc-950 p-8 rounded-lg max-w-2xl w-full text-center">
                        <h1 className="text-xl md:text-4xl font-bold mb-6 bg-zinc-950">
                            Thank You for Subscribing!
                        </h1>
                        <div className="space-y-4 mb-8 bg-zinc-950">
                            <p className="text-lg text-[#BCBCBC] bg-zinc-950">
                                Welcome to our community! You&apos;re now all set to receive the latest updates and insights.
                            </p>
                            <p className="text-[#BCBCBC] bg-zinc-950">
                                Check your inbox soon for our welcome email.
                            </p>
                        </div>
                        <a
                            href="/"
                            className="inline-block bg-teterboja text-white py-2.5 rounded-lg w-[178px] text-center hover:opacity-90 transition-opacity"
                        >
                            Back to Home
                        </a>
                    </div>
                </div>
            </main>

        </>
    );
};

export default ThankYou;