"use client"
import {
    FacebookShare, TwitterShare, WhatsappShare, TelegramShare
} from "react-share-kit";

const ShareButtons = ({url, title}) => {
    return (
        <div className="w-full">
            <p className="text-xl mb-6">Share this article</p>
            <div className="share-buttons flex flex-row w-full justify-around ">
                <FacebookShare
                    url={url}
                    quote={title}
                    borderRadius={15}
                />
                <TwitterShare
                    url={url}
                    title={title}
                    borderRadius={15}
                />
                <WhatsappShare
                    url={url}
                    title={title}
                    borderRadius={15}
                />
                <TelegramShare
                    url={url}
                    title={title}
                    borderRadius={15}
                />
            </div>
        </div>
    );
};

export default ShareButtons;