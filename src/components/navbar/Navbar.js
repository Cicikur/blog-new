"use client"

import logo from "../../../public/assets/navbar/logo.svg";
import casino from "../../../public/assets/navbar/casino.svg";
import sports from "../../../public/assets/navbar/sports.svg";
import casinoGreen from "../../../public/assets/navbar/casinoGreen.svg";
import sportsGreen from "../../../public/assets/navbar/sportsGreen.svg";
import logoteterinjo from "../../../public/assets/navbar/logoteterinjo.svg";
import {useState} from "react";
import Image from "next/image";



function Navbar() {

    const [isHovered, setIsHovered] = useState(false);
    const [isHoveredSports, setIsHoveredSports] = useState(false);


    return (
        <nav className="h-[64px]  flex flex-row">
            <div className="flex flex-row mx-[16px] md:pl-12 lg:pl-0 xl:pl-12 py-2.5">
                <div className="flex flex-row items-center pr-5 md:pr-10 ">
                    <a href="https://tether.bet/" className="hidden md:block md:pl-7"><Image src={logo} alt="logo"/> </a>
                    <a href="https://tether.bet/" className=" md:hidden md:pl-7"><Image src={logoteterinjo} alt="logo2"/> </a>
                </div>
                <div
                    className="flex flex-row items-center justify-around  rounded-lg border border-solid border-[#181a20] bg-[#181A20] shadow-inner  "
                    style={{boxShadow: 'inset 0px 2px 5px 0px rgba(0,0,0,0.77)'}}>
                    <a href="https://tether.bet/betting"
                       onMouseEnter={() => setIsHoveredSports(true)} onMouseLeave={() => setIsHoveredSports(false)}>
                        <Image src={isHoveredSports ? sportsGreen : sports} alt="sports"/></a>

                    <p className="text-[#BCBCBC]">|</p>
                    <a href="https://tether.bet/main"
                       onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                        <Image src={isHovered ? casinoGreen : casino} alt="casino"/>
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;