'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const menuItems = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Technologies', href: '#technologies' },
    { name: 'Testimonials', href: '#testimonials' },
]

export const Navbar = () => {
    const [menuState, setMenuState] = useState(false)

    return (
        <div className="fixed top-0 left-0 w-full z-9999">
            <div className="bg-black/60 border-b border-white/10 backdrop-blur-[20px] py-6 relative">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-7">
                    {/* Logo Section */}
                    <div className="flex gap-4 items-center">
                        <p className="text-white text-lg md:text-xl font-semibold whitespace-nowrap">JAHANZAIB ALI</p>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden xl:flex gap-10 items-center">
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index}
                                href={item.href}
                                className="text-white text-lg font-medium md:text-xl"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button - Desktop */}
                    <div className="hidden xl:block">
                        <Link 
                            href="https://wa.me/+923084980219"
                            className="md:px-6 px-4 md:py-4 py-3 bg-[radial-gradient(ellipse_313.39%_313.39%_at_50.00%_50.00%,_rgba(255,_111,_0,_0)_0%,_#FF6F00_100%)] hover:bg-orange/20 rounded-[50px] border border-orange text-white text-base xsm:text-lg md:text-xl font-semibold transition-all duration-300"
                        >
                            Let&apos;s connect!
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="block xl:hidden">
                        <div 
                            onClick={() => setMenuState(!menuState)}
                            className="inline-flex items-center justify-center rounded-md border border-white/20 p-2 text-white hover:text-white/90 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500 cursor-pointer"
                        >
                            <span className="sr-only">Open menu/close menu</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <motion.div
                    initial={{ opacity: 0, pointerEvents: 'none' }}
                    animate={{ opacity: menuState ? 1 : 0, pointerEvents: menuState ? 'auto' : 'none' }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 xl:hidden"
                >
                    <div className="absolute inset-0"></div>
                    <div className="absolute top-[102px] left-0 w-[99vw] h-screen bg-black/90 backdrop-blur-3xl shadow-lg">
                        <div className="p-6 h-full flex flex-col">
                            <nav className="">
                                <div className="space-y-2">
                                    {menuItems.map((item, index) => (
                                        <Link key={index} href={item.href} onClick={() => setMenuState(false)}>
                                            <div className="text-white text-lg font-medium py-3 px-4 rounded-lg hover:bg-white/10 transition-colors">
                                                {item.name}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </nav>
                            <div className="mt-10">
                                <Link 
                                    href="https://wa.me/+923084980219"
                                    className="md:px-6 px-4 md:py-4 py-3 bg-[radial-gradient(ellipse_313.39%_313.39%_at_50.00%_50.00%,_rgba(255,_111,_0,_0)_0%,_#FF6F00_100%)] hover:bg-orange/20 rounded-[50px] border border-orange text-white text-base xsm:text-lg md:text-xl font-semibold transition-all duration-300"
                                >
                                    Let&apos;s connect!
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
