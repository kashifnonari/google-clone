import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router'
import axios from 'axios'

const Home = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const [queryInputed, setQueryInputed] = useState(false);

    const startLinks = [
        { name: 'About', link: '' },
        { name: 'Advertising', link: '' },
        { name: 'Business', link: '' },
        { name: 'How Search Works', link: '' },
    ];
    const endLinks = [
        { name: 'Privacy', link: '' },
        { name: 'Terms', link: '' },
        { name: 'Settings', link: '' },
    ];


    const handleSearch = async (e) => {
        e.preventDefault();
        setQueryInputed(!queryInputed);
        if (!query.trim()) return;
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }


    return (
        <>
            <div className='flex flex-col justify-between min-h-screen'>
                <div>
                    <Navbar />
                    <main className='flex flex-col gap-9 text-center justify-center items-center py-1'>
                        <img
                            src="/image.png"
                            alt="Google Logo"
                            className="w-16 w-40 sm:w-50 md:w-60 lg:w-70 h-auto"
                        />
                        {/* Search Bar */}
                        <section className=''>
                            <form
                                onSubmit={handleSearch}
                                className="relative flex items-center w-80 sm:w-100 md:w-140 px-4 py-2 border border-gray-300 rounded-3xl bg-white hover:shadow-md focus-within:ring-2 focus-within:ring-gray-200">
                                {/* Search Icon */}
                                <i className="fa-solid fa-magnifying-glass text-gray-400 text-sm md:text-md mr-3 pointer-events-none" />

                                {/* Input Field */}
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search Google"
                                    className="flex-grow focus:outline-none text-sm md:text-base"
                                />

                                {/* Right-side Icons */}
                                <span className="flex items-center gap-3 ml-3">
                                    <i className="fa-solid fa-microphone text-gray-700 text-sm md:text-md" />
                                    <i className="fa-solid fa-camera-retro text-gray-700 text-sm md:text-md" />
                                </span>
                            </form>

                        </section>
                        {/* Second Part */}
                        <section className='flex items-center text-md text-gray-700 gap-3'>
                            <button
                                onClick={handleSearch}
                                className='p-1 px-2 hover:border hover:border-gray-200 hover:shadow text-sm md:text-md bg-[#F8F9FA]'>
                                Google Search
                            </button>
                            <a href="#" className='p-1 px-2 hover:border hover:border-gray-200 hover:shadow text-sm md:text-md bg-[#F8F9FA]'>
                                I'm Feeling Lucky
                            </a>
                        </section>
                        {/* Languages */}
                        <section className='flex items-center gap-1 text-sm tracking-tight text-gray-700'>
                            <p>Google offered in:</p>
                            <span className='flex gap-1 items-center'>
                                <a href="#" className='text-blue-900 hover:border-b-1'>اردو</a>
                                <a href="#" className='text-blue-900 hover:border-b-1'>پښتو</a>
                                <a href="#" className='text-blue-900 hover:border-b-1'>سنڌي</a>
                            </span>
                        </section>
                    </main>
                </div>
                <footer className='flex flex-col bg-gray-100'>
                    <p className='w-full p-2 px-7'>Country</p>
                    <hr className='text-gray-300' />
                    <div className='flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between w-full p-3 px-7 text-sm'>
                        <span className='flex items-center flex-wrap gap-5'>
                            {
                                startLinks.map((link, index) => (
                                    <a key={index} href={link.link} className='hover:border-b-1'>
                                        {link.name}
                                    </a>
                                ))
                            }
                        </span>
                        <span className='flex items-center gap-5'>
                            {
                                endLinks.map((link, index) => (
                                    <a key={index} href={link.link} className='hover:border-b-1'>
                                        {link.name}
                                    </a>
                                ))
                            }
                        </span>
                    </div>
                </footer>
            </div>
        </>
    )
}

export default Home
