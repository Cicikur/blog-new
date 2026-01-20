"use client"

import React, {useState} from "react";
import {FaChevronDown, FaChevronUp,} from "react-icons/fa";
import eighteen from "../../../public/assets/footer/eighteen.svg";
import rgc from "../../../public/assets/footer/rgc.svg";
import gamcare from "../../../public/assets/footer/gamcare.svg";
import ga from "../../../public/assets/footer/ga.svg";
import Image from "next/image";


const Footer = () => {


    const [isDropdownOpen, setIsDropdownOpen] = useState(true);
    const [isLegalOpen, setIsLegalOpen] = useState(true);
    const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(true);

    const toggleAboutDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const toggleLegalDropdown = () => {
        setIsLegalOpen(!isLegalOpen);
    };

    const toggleQuickLinksDropdown = () => {
        setIsQuickLinksOpen(!isQuickLinksOpen);
    };

    const [hoveredLink, setHoveredLink] = useState('');

    const handleLinkHover = (link) => {
        setHoveredLink(link);
    };


    return (
        <div className=" max-w-[1360px] flex flex-col items-center justify-center mx-[16px] md:mx-24   lg:mx-auto mt-20  ">

            <div className="bg-gray-600 w-full h-0.5 "></div>

            {/*About, legal, social and quick links*/}

            <div className="flex flex-col md:justify-around px-2.5 w-full lg:flex-row  mt-10">


                {/*About*/}

                <div className="flex flex-col space-y-3 text-gray-400 ">

                    <p className="text-xl text-white cursor-pointer flex items-center justify-between mt-5 lg:m-0 lg:hidden "
                        onClick={toggleAboutDropdown}>
                        Promo
                        <span className="lg:hidden">
                             {isDropdownOpen ? <FaChevronUp className="ml-1"/> : <FaChevronDown className="ml-1"/>}
                        </span>
                    </p>

                    <p className="text-xl text-white mt-5 pb-5  lg:m-0 hidden lg:inline">
                        Promo
                    </p>

                    {isDropdownOpen && (
                        <div className="flex flex-col space-y-3 ">
                            <div>
                                <a href="https://tether.bet/bonus/welcome-casino-bonus"
                                   className={hoveredLink === 'about' ? 'text-white' : 'text-[#848E9C]'}
                                   onMouseEnter={() => handleLinkHover('about')}
                                   onMouseLeave={() => handleLinkHover('')}>
                                    Welcome Casino Bonus
                                </a>
                            </div>
                            <div>
                                <a href="https://tether.bet/bonus/welcome-sportsbook-bonus"
                                   className={hoveredLink === 'contact' ? 'text-white' : 'text-[#848E9C]'}
                                   onMouseEnter={() => handleLinkHover('contact')}
                                   onMouseLeave={() => handleLinkHover('')}>
                                    Welcome Sportsbook Bonus
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                {/*Legal*/}

                <div className="flex flex-col space-y-3 text-gray-400 ">
                    <p className="text-xl text-white cursor-pointer flex items-center justify-between mt-5 lg:m-0 lg:hidden "
                        onClick={toggleLegalDropdown}>
                        Info
                        <span className="lg:hidden">
                        {isLegalOpen ? <FaChevronUp className="ml-1"/> : <FaChevronDown className="ml-1"/>}
                        </span>
                    </p>
                    <p className="text-xl text-white mt-5  pb-5 lg:m-0 hidden lg:inline">
                        Info
                    </p>
                    {isLegalOpen && (
                        <div className="flex flex-col md:flex-row ">
                            <div className="flex flex-col space-y-3 mr-14 mb-3">
                                <div>
                                    <a href="https://tether.bet/static/terms-and-conditions"
                                       className={hoveredLink === 'terms' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('terms')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        <p>Terms & Conditions</p>
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/responsible-gambling"
                                       className={hoveredLink === 'gambling' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('gambling')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Responsible Gambling
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/betting-rules"
                                       className={hoveredLink === 'rules' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('rules')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Betting Rules
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/sport-rules"
                                       className={hoveredLink === 'sports rules' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('sports rules')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Sport Rules
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/privacy-policy"
                                       className={hoveredLink === 'privacy' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('privacy')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Privacy Policy
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/aml"
                                       className={hoveredLink === 'aml' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('aml')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Anti-Money Laundering
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-3">
                                <div>
                                    <a href="https://tether.bet/static/Dispute-Resolution"
                                       className={hoveredLink === 'dispute' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('dispute')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Dispute Resolution
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/self-exclusion"
                                       className={hoveredLink === 'exclusion' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('exclusion')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Self-Exclusion
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/kyc-policy"
                                       className={hoveredLink === 'kyc' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('kyc')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        KYC Policies
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/fairness"
                                       className={hoveredLink === 'fairness' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('fairness')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Fairness & RNG Testing Methods
                                    </a>
                                </div>
                                <div>
                                    <a href="https://tether.bet/static/Accounts-Payouts-Bonuses"
                                       className={hoveredLink === 'accounts' ? 'text-white' : 'text-[#848E9C]'}
                                       onMouseEnter={() => handleLinkHover('accounts')}
                                       onMouseLeave={() => handleLinkHover('')}>
                                        Accounts, Payouts & Bonuses
                                    </a>
                                </div>
                            </div>
                        </div>

                    )}
                </div>

                {/*Quick Links*/}

                <div className="flex flex-col space-y-3 text-gray-400">
                    <p className="text-xl text-white cursor-pointer flex items-center justify-between mt-5 lg:m-0 lg:hidden"
                        onClick={toggleQuickLinksDropdown}>
                        Help
                        <span className="lg:hidden">
                            {isQuickLinksOpen ? <FaChevronUp className="ml-1"/> : <FaChevronDown className="ml-1"/>}
                        </span>
                    </p>
                    <p className="text-xl text-white mt-5 pb-5  lg:m-0 hidden lg:inline">
                        Help
                    </p>
                    {isQuickLinksOpen && (
                        <div className="flex flex-col space-y-3">
                            <div>
                                <a href="https://tether.bet/questions/account"
                                   className={hoveredLink === 'sports' ? 'text-white' : 'text-[#848E9C]'}
                                   onMouseEnter={() => handleLinkHover('sports')}
                                   onMouseLeave={() => handleLinkHover('')}>
                                    F.A.Q.
                                </a>
                            </div>
                            <div>
                                <a href="https://tether.bet/contact"
                                   className={hoveredLink === 'casino' ? 'text-white' : 'text-[#848E9C]'}
                                   onMouseEnter={() => handleLinkHover('casino')}
                                   onMouseLeave={() => handleLinkHover('')}>
                                    Contact us
                                </a>
                            </div>

                        </div>
                    )}
                </div>
            </div>
            <div className="lg flex flex-col items-center mt-10 md:mt-20 w-full">
                <p className="font-bold text-xl mb-10 text-white">Responsable Gambling</p>
                <div className="flex-row flex space-x-4 md:space-x-10 ">
                    <Image src={eighteen} alt="eightin" className="w-8 md:w-auto"/>
                    <Image src={rgc} alt="rgc" className="w-17 md:w-auto"/>
                    <Image src={gamcare} alt="gam" className="w-28 md:w-auto"/>
                    <Image src={ga} alt="ha" className="w-12 md:w-auto"/>
                </div>
            </div>
            <div className="bg-gray-600 w-full h-0.5 mt-10 md:mt-20 "></div>
            <div className="flex flex-col items-center my-10 ">
                <p className="text-[#848E9C] text-sm">© 2024 tether.bet | All rights reserved.</p>
            </div>
        </div>
    )
}


export default Footer;