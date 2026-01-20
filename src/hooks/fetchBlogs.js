// src/hooks/fetchBlogs.js

import config from "@/utils/config";

const fetchBlogs = async (params) => {
    const apiToken = process.env.NEXT_PUBLIC_API_TOKEN;

    if (!apiToken) {
        throw new Error('API token is missing or undefined');
    }

    const reqOptions = {
        headers: {
            Authorization: `Bearer ${apiToken}`,
        }
    };

    try {
        const timestamp = new Date().getTime();
        const apiUrl = `${config.api}/api/blogs?populate=*${params}&_cb=${timestamp}`;


        const response = await fetch(apiUrl, reqOptions);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();


        if (!data || !data.data) {
            throw new Error('Failed to fetch data');
        }



        return data;

    } catch (error) {
        console.error('Error fetching blogs:', error);
        throw error; // Ensure errors are propagated up for proper error handling
    }
};

export default fetchBlogs;
