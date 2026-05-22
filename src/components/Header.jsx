import { useState, useEffect } from 'react';
import { Link } from 'react-router';

export default function Header()
{
    const [cartCount, setCartCount] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    // Optional: Subtle shadow effect when user scrolls down
    useEffect(() =>
    {
        const handleScroll = () =>
        {
            if (window.scrollY > 10)
            {
                setIsScrolled(true);
            } else
            {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`w-full bg-white text-slate-800 border-b border-slate-100 sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-md h-16' : 'shadow-sm h-20'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">

                {/* Left Side: Logo & API Subtitle */}
                <Link to={'/'}>   <div className="flex items-center space-x-3 group cursor-pointer">
                    <div className="bg-orange-500 text-white p-2.5 rounded-xl shadow-md shadow-orange-200 group-hover:scale-105 transition-transform duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4h12m0 0a2 2 0 100-4m0 4a2 2 0 110-4M6 20h12a2 2 0 002-2v-6H4v6a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-orange-500 transition-colors duration-200">
                            Recipe<span className="text-orange-500">Scout</span>
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 -mt-1">
                            Endpoint Docs
                        </span>
                    </div>
                </div>
                </Link>

                {/* Right Side: Navigation & Cart */}
                <nav className="flex items-center space-x-8">
                    {/* Nav Links */}
                    <ul className="hidden md:flex items-center space-x-8 font-medium text-sm text-slate-600">
                        {['About', 'Team', 'Contact'].map((item) => (
                            <li key={item}>
                                <Link to={"/" + item.toLocaleLowerCase()}
                                    href={`#${item.toLowerCase()}`}
                                    className="hover:text-orange-500 transition-colors duration-200 relative py-2 block after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Divider line */}
                    <span className="h-6 w-px bg-slate-200 hidden md:block"></span>

                    {/* Cart Button */}
                    <button
                        onClick={() => setCartCount(prev => prev + 1)}
                        className="relative flex items-center justify-center p-2.5 rounded-full text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                        aria-label="Shopping Cart"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>

                        {/* Badge Indicator (only shows if item count > 0) */}
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-scaleUp">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </nav>

            </div>
        </header>
    );
}