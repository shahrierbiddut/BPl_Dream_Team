import React from 'react';

const Newsletter = () => {
    return (
        <div className="relative px-4 py-12">
            <div className="container mx-auto max-w-4xl -mb-44 md:-mb-32 relative z-10">
                <div className="bg-gradient-to-r from-blue-100 via-blue-50 to-orange-100 rounded-3xl px-8 md:px-12 py-10 border-4 border-white/20 shadow-2xl">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Subscribe to our Newsletter</h2>
                        <p className="text-gray-700 mb-8 text-sm md:text-base">Get the latest updates and news right in your inbox!</p>
                        
                        <div className="flex flex-col md:flex-row gap-3 justify-center items-center max-w-2xl mx-auto">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="flex-1 px-6 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-400 border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E7FE29] min-w-0"
                            />
                            <button className="px-8 py-3 bg-gradient-to-r from-pink-400 to-[#E7FE29] text-gray-900 font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;
