"use client"
import { useEffect, useState } from 'react';

const TableOfContents = () => {
    const [headings, setHeadings] = useState([]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [activeId, setActiveId] = useState('');

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll('.divClass h2, .divClass h3'));
        const headingElements = elements.map((element) => ({
            id: element.id || `heading-${Math.random().toString(36).substr(2, 9)}`,
            text: element.textContent,
            level: element.tagName.toLowerCase(),
            top: element.offsetTop
        }));

        elements.forEach((element, index) => {
            if (!element.id) {
                element.id = headingElements[index].id;
            }
        });

        setHeadings(headingElements);


        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100;

            const current = headingElements.find((heading, index) => {
                const nextHeading = headingElements[index + 1];
                if (nextHeading) {
                    return scrollPosition >= heading.top && scrollPosition < nextHeading.top;
                }
                return scrollPosition >= heading.top;
            });

            if (current) {
                setActiveId(current.id);
            }
        };

        if (window.innerWidth >= 1024) {
            window.addEventListener('scroll', handleScroll);
            handleScroll();
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToHeading = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const isMobile = window.innerWidth < 1024;
            const offset = isMobile ? 150 : 80;


            window.scrollTo({
                top: element.offsetTop - offset,
                behavior: 'smooth'
            });


            if (!isMobile) {
                setActiveId(id);
            }
        }
    };

    if (headings.length === 0) {
        return null;
    }

    return (
        <div className="bg-zinc-950 rounded-lg max-w-[1730px] flex flex-col mb-8 lg:mb-0 lg:mt-10 p-4 lg:p-5">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center justify-between w-full lg:hidden"
            >
                <h2 className="text-white bg-zinc-950 text-base lg:text-xl font-bold">Table of Contents</h2>
                <svg
                    className={`w-6 h-6 transition-transform duration-300 bg-zinc-950 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            <h2 className="hidden lg:block text-white bg-zinc-950 text-xl font-bold ">
                Table of Contents
            </h2>

            <nav
                className={`w-full bg-zinc-950 transition-all duration-300 ease-in-out overflow-hidden ${
                    isExpanded ? 'max-h-fit opacity-100' : 'max-h-0 opacity-0 lg:max-h-fit lg:opacity-100'
                }`}
            >
                <ul className="flex flex-col space-y-4 bg-zinc-950 mt-4">
                    {headings.map((heading) => (
                        <li
                            key={heading.id}
                            className={`
                                bg-zinc-950 flex flex-row justify-between items-start
                                ${heading.level === 'h3' ? 'ml-4' : ''}
                            `}
                        >
                            <button
                                onClick={() => scrollToHeading(heading.id)}
                                className={`
                                    text-left text-sm w-full bg-zinc-950
                                    ${activeId === heading.id ? 'text-teterboja' : 'text-white'}
                                    hover:text-teterboja transition-colors cursor-pointer
                                `}
                            >
                                {heading.text}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default TableOfContents;