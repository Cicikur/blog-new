"use client"

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../../src/app/globals.css';
import logoteterinjo from '../../../public/assets/navbar/logoteterinjo.svg';
import config from '../../utils/config'; // Ensure this path is correct
import Image from 'next/image';

const TickerComponent = () => {
    const [tickerItems, setTickerItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTickerItems = async () => {
            try {
                const response = await axios.get(`${config.api}/api/picks?populate=*`, {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`
                    }
                });
                setTickerItems(response.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch ticker items:', error);
                setLoading(false);
            }
        };

        fetchTickerItems();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    // Function to extract URL and text from the utakmice string
    const parseUtakmice = (utakmiceString) => {
        const parts = utakmiceString.split(' ');
        return {
            url: parts[0],
            text: parts.slice(1).join(' '),
        };
    };

    return (
        <div className="bg-zinc-950 flex flex-row items-center justify-start">
            <div className="bg-zinc-950">
                <p className="w-24 md:w-48 ml-[16px] md:ml-0 md:pl-[97px] font-bold text-teterboja bg-zinc-950">Top Picks :</p>
            </div>
            <div className="overflow-hidden w-full bg-zinc-950">
                <div className="flex flex-row justify-around items-center whitespace-nowrap text-white bg-zinc-950" style={{ animation: 'ticker 40s linear infinite' }}>
                    <p className="bg-zinc-950">This week in Sportsbook</p>
                    <p className="text-black bg-zinc-950">askdo</p>
                    {tickerItems.map((item) => {
                        const { url, text } = parseUtakmice(item.attributes.utakmice);
                        return (
                            <React.Fragment key={item.id} classname="bg-zinc-950">
                                <Image src={logoteterinjo} alt="asd" className="w-7 bg-zinc-950"/>
                                <a href={url} target="_blank" className="bg-zinc-950"  >
                                    <span className="inline-block px-4 py-2 rounded-md mr-2 bg-zinc-950">{text}</span>
                                </a>

                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default TickerComponent;
