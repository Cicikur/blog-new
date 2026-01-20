"use client"

import React from "react";
import header from "../../../public/assets/navbar/header.webp";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation'; // Import usePathname
import arrowleft from "../../../public/assets/navbar/arrowleft.svg";

const Header = () => {
    const pathname = usePathname(); // Get the current pathname

    return (
        <div className="bg-zinc-950 h-[64px] md:h-auto">
            <div className="mx-[16px] md:py-6 max-w-[1719px] flex items-center space-x-2 md:pl-0 md:mx-24 bg-zinc-950">
                <div className="flex flex-row mt-5 md:mt-0 items-center space-x-2 bg-zinc-950">
                    {pathname !== "/" && (
                        <Link href="/" className="text-white bg-zinc-950"> {/* Back arrow link */}
                            <Image src={arrowleft} alt="Arrow Left" className="bg-zinc-950"/>
                        </Link>
                    )}
                    <Link href="/" className="max-w-[200px] md:max-w-[300px] md:mt-0 bg-zinc-950">
                        <Image src={header} className="bg-zinc-950" alt="" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Header;
