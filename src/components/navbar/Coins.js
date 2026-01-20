"use client"

import React, {useState, useEffect} from "react";
import axios from "axios";
import bnbIcon from "../../../public/assets/CoinsAssets/bnb.svg"
import btcIcon from "../../../public/assets/CoinsAssets/btc.svg"
import ethIcon from "../../../public/assets/CoinsAssets/ethereum.svg"
import solIcon from "../../../public/assets/CoinsAssets/solana.svg"
import usdtIcon from "../../../public/assets/CoinsAssets/tether.svg"
import Image from "next/image";
import "../../app/globals.css"

const CryptoPrices = () => {
    const [cryptoData, setCryptoData] = useState([]);

    useEffect(() => {
        const fetchCryptoData = async () => {
            try {
                const response = await axios.get(
                    "https://api.coinpaprika.com/v1/tickers"
                );

                // Filter data for specific cryptocurrencies
                const symbols = ['BTC', 'ETH', 'USDT', 'BNB', 'SOL'];
                const filteredData = response.data.filter(crypto =>
                    symbols.includes(crypto.symbol) &&
                    crypto.rank !== 1812 &&
                    !crypto.name.toLowerCase().includes("ticker") &&
                    !crypto.name.toLowerCase().includes("binance-peg")
                );

                setCryptoData(filteredData);
            } catch (error) {
                console.error("Error fetching crypto data:", error);
            }
        };

        // Fetch data when component mounts
        fetchCryptoData();
    }, []);

    const getPriceChange = (percentChange) => {
        if (percentChange >= 0) {
            return <span style={{color: "green"}}>+{percentChange.toFixed(2)}%</span>;
        } else if (percentChange < 0) {
            return <span style={{color: "red"}}>{percentChange.toFixed(2)}%</span>;
        } else {
            return <span>{percentChange.toFixed(2)}%</span>;
        }
    };

    const getCoinIcon = (symbol) => {
        switch (symbol) {
            case 'BTC':
                return btcIcon;
            case 'ETH':
                return ethIcon;
            case 'USDT':
                return usdtIcon;
            case 'BNB':
                return bnbIcon;
            case 'SOL':
                return solIcon;
            default:
                return null;
        }
    };

    return (
        <div
            className=" mx-[16px] md:mx-10 rounded-lg max-w-[1360px]  lg:mx-auto flex flex-col flex-wrap lg:flex-row items-center justify-center bg-zinc-950 mt-10 p-5 text-white">
            <ul className="flex flex-col xl:flex-row justify-between items-start w-full bg-zinc-950 ">
                <div className=" flex flex-col xl:flex-row xl:items-baseline xl:justify-between w-full space-y-6 xl:space-y-0 bg-zinc-950   ">
                    {cryptoData.map((crypto, index) => (
                        <li key={index} className="flex flex-row justify-between items-start xl:space-x-7 bg-zinc-950   ">
                            <div className="flex flex-row space-x-3 bg-zinc-950 ">
                                <Image src={getCoinIcon(crypto.symbol)} alt={crypto.name} className="w-10 bg-zinc-950 "/>
                                <div className="flex flex-col bg-zinc-950 ">
                                    <strong className="bg-zinc-950 "> {crypto.name}</strong>
                                    <p className="bg-zinc-950 ">{crypto.symbol}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end bg-zinc-950 ">
                                <div className="flex flex-col items-end bg-zinc-950  ">
                                    <p className="font-bold bg-zinc-950 "> $ {crypto.quotes.USD.price.toLocaleString(undefined, {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })} </p>
                                    <p className="bg-zinc-950 ">{getPriceChange(crypto.quotes.USD.percent_change_24h)} </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </div>
            </ul>
        </div>
    );
};

export default CryptoPrices;
