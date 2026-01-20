import React from "react";
import Image from "next/image";
import Link from "next/link";
import "../../src/app/globals.css";

const MiniCard = (props) => {
    return (
        <Link href={`/${props.slug}`} className="minicard group flex flex-col mt-5 p-4 rounded-lg transition-colors duration-300 hover:bg-[#2b2e37]">
            {props.thumbnail && (
                <img
                    src={props.thumbnail}
                    alt={props.alt || "Thumbnail" }
                    className="lg:min-w-[400px] lg:min-h-[270px] lg:max-w-[401px] lg:max-h-[271px] rounded-lg object-cover group-hover:bg-[#2b2e37]"
                />
            )}
            <div className="mt-5 group-hover:bg-[#2b2e37]">
                <div className="flex flex-row items-center justify-between group-hover:bg-[#2b2e37]">
                    <p className="px-5 rounded-lg border-2 border-teterboja group-hover:bg-[#2b2e37]">{props.category}</p>
                    <p className="text-[#BCBCBC] group-hover:bg-[#2b2e37]">{props.date}</p>
                </div>
                <h3 className="text-xl font-semibold mb-2 mt-5 group-hover:bg-[#2b2e37]">{props.title}</h3>
                <p className="text-[#EAECEF] group-hover:bg-[#2b2e37]">{props.summary}</p>
            </div>
        </Link>
    );
};

export default MiniCard;
