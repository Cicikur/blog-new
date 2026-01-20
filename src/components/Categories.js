// components/Categories.js
import { useState } from "react";

const Categories = ({ setSelectedCategory, setSearchQuery, searchQuery }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', 'Sports', 'Casino', 'Crypto'];

    const handleCategoryClick = category => {
        setActiveCategory(category);
        setSelectedCategory(category);
    };

    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value);
    };

    return (
        <div className="flex flex-col md:flex-row justify-between items-center mx-[16px] mt-10 mb-4">
            <div className="flex flex-row justify-start items-center md:space-x-4 mb-4 md:mb-0">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`my-2 md:my-0 py-0.5 px-5 rounded-lg border-2 ${activeCategory === category ? 'border-teterboja text-white' : 'border-transparent text-gray-400 hover:border-teterboja'}`}
                        onClick={() => handleCategoryClick(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <div className=" md:w-auto">
                <input
                    type="text"
                    placeholder="Search blogs..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full md:w-64 px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-teterboja"
                />
            </div>
        </div>
    );
};

export default Categories;