import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-black text-gray-300 pt-40 pb-20 px-4">
                <div className="container mx-auto">
                    
                    {/* Cricket Logo - Centered */}
                    <div className="flex justify-center mb-18">
                        <img 
                            src="/assets/logo-footer.png" 
                            alt="Cricket Logo" 
                            className="h-20 w-auto object-contain"
                        />
                    </div>

                    {/* Three Columns Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-12">
                        
                        {/* About Us */}
                        <div className="flex flex-col">
                            <h3 className="text-white font-bold text-lg mb-6">About Us</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                We are a passionate team dedicated to providing the best services to our customers.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="flex flex-col">
                            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                            <ul className="space-y-3 text-sm">
                                <li>
                                    <a href="#home" className="text-gray-400 hover:text-[#E7FE29] transition-colors">
                                        • Home
                                    </a>
                                </li>
                                <li>
                                    <a href="#services" className="text-gray-400 hover:text-[#E7FE29] transition-colors">
                                        • Services
                                    </a>
                                </li>
                                <li>
                                    <a href="#about" className="text-gray-400 hover:text-[#E7FE29] transition-colors">
                                        • About
                                    </a>
                                </li>
                                <li>
                                    <a href="#contact" className="text-gray-400 hover:text-[#E7FE29] transition-colors">
                                        • Contact
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Subscribe Form */}
                        <div className="flex flex-col">
                            <h3 className="text-white font-bold text-lg mb-6">Subscribe</h3>
                            <p className="text-gray-400 text-sm mb-4">
                                Subscribe to our newsletter for the latest updates.
                            </p>
                            <div className="flex gap-2">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className="flex-1 px-4 py-2 rounded bg-gray-200 text-gray-800 placeholder-gray-500 text-sm outline-none focus:ring-2 focus:ring-[#E7FE29]"
                                />
                                <button className="px-6 py-2 bg-gradient-to-r from-pink-400 to-[#E7FE29] text-gray-900 font-semibold rounded hover:opacity-90 transition-opacity whitespace-nowrap">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Copyright Line */}
                    <div className="border-t border-gray-700 pt-8">
                        <p className="text-center text-gray-500 text-sm">
                            @2024 Your Company All Rights Reserved.
                        </p>
                    </div>
                </div>
            </footer>
    );
};

export default Footer;