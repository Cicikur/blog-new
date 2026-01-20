"use client"
import React, { useState } from 'react';

const Subscribe = ({ isMobileFriendly = false }) => {
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');

    const formAction = "https://eu.customerioforms.com/forms/submit_action";
    const siteId = process.env.NEXT_PUBLIC_CUSTOMERIO_SITE_ID;
    const formId = process.env.NEXT_PUBLIC_CUSTOMERIO_FORM_ID;
    const successUrl = "https://blog.tether.bet/thank-you";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('Subscribing to newsletter...');

        try {
            setStatus('success');
            setMessage('Successfully subscribed! Thank you for joining our newsletter. Redirecting...');

            setTimeout(() => {
                const form = document.createElement('form');
                form.method = 'POST';
                form.action = `${formAction}?site_id=${siteId}&form_id=${formId}&success_url=${encodeURIComponent(successUrl)}`;


                const emailInput = document.createElement('input');
                emailInput.type = 'hidden';
                emailInput.name = 'email';
                emailInput.value = e.target.email.value;
                form.appendChild(emailInput);


                document.body.appendChild(form);
                form.submit();
                document.body.removeChild(form);

                setTimeout(() => {
                    setStatus('idle');
                    setMessage('');
                    e.target.reset();
                }, 1000);
            }, 2000);

        } catch (error) {
            setStatus('error');
            setMessage('Failed to subscribe. Please try again.');
        }
    };

    return (
        <div className={`w-full flex flex-col bg-zinc-950 justify-center items-center rounded-lg ${isMobileFriendly ? 'p-4' : 'p-4'}`}>
            <div className={`my-8 space-y-8 bg-zinc-950 flex items-center flex-col text-center ${isMobileFriendly ? 'lg:space-y-6' : ''}`}>
                <p className="bg-zinc-950 font-bold text-xl">
                    Wanna Stay on top of the Game? Join our free Newsletter
                </p>
                <form
                    onSubmit={handleSubmit}
                    className={`bg-zinc-950 flex flex-col justify-center w-full ${isMobileFriendly ? 'space-y-6' : 'lg:flex-row space-y-4 lg:space-y-0'}`}
                >
                    <input
                        id="email_input"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        required
                        disabled={status === 'loading' || status === 'success'}
                        className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-teterboja ${isMobileFriendly ? '' : 'md:w-64'} ${(status === 'loading' || status === 'success') ? 'opacity-50' : ''}`}
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading' || status === 'success'}
                        className={`bg-gradient-to-r from-green-500 to-green-900 hover:from-green-600 hover:to-green-800 text-white font-bold py-3 px-6 rounded-md transition duration-300 ease-in-out transform hover:scale-105 ${isMobileFriendly ? 'w-full' : 'lg:ml-4'} ${(status === 'loading' || status === 'success') ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {status === 'loading' ? 'Subscribing...' :
                            status === 'success' ? 'Subscribed!' :
                                'Subscribe'}
                    </button>
                </form>
                {message && (
                    <p
                        className={`text-sm bg-zinc-950 ${
                            status === 'success' ? 'text-green-500' :
                                status === 'error' ? 'text-red-500' :
                                    'text-white'
                        } transition-all duration-300 ease-in-out`}
                    >
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Subscribe;