import React from "react";
import Link from "next/link";
import "../../src/app/globals.css";
const Card = (props) => {
    return (
        <Link href={`/${props.slug}`} className="group card">
            <div className="flex flex-col lg:flex-row lg:space-x-0 p-4 mt-10 rounded-lg transition-colors duration-300 hover:bg-[#2b2e37]">
                <img
                    src={props.thumbnail}
                    alt={props.alt || "Thumbnail" }
                    className="max-w-[600px] rounded-lg group-hover:bg-[#2b2e37]"
                />
                <div className="md:flex md:flex-col lg:space-y-5 group-hover:bg-[#2b2e37] lg:px-10">
                    <div className="flex flex-row items-center justify-between md:mt-5 lg:mt-0 group-hover:bg-[#2b2e37]">
                        <p className="my-5 md:my-0 py-0.5 px-5 rounded-lg border-2 border-teterboja group-hover:bg-[#2b2e37]">
                            {props.category}
                        </p>
                        <p className="lg:hidden text-[#BCBCBC] group-hover:bg-[#2b2e37]">
                            {props.date}
                        </p>
                    </div>
                    <div className="group-hover:bg-[#2b2e37]">
                        <h1 className="text-xl xl:text-5xl font-bold mt-3 cursor-pointer group-hover:bg-[#2b2e37]">
                            {props.title}
                        </h1>
                        <p className="hidden lg:block md:mt-5 text-[#BCBCBC] group-hover:bg-[#2b2e37]">
                            {props.date}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default Card;
