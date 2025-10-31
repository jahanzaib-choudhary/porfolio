'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
    const currentYear = new Date().getFullYear()
    
    return (
        <footer className="bg-black py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center">
                    
                    {/* Logo and Name */}
                    <div className="mb-8">
                        <Link href="/" className="flex items-center justify-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl font-bold">JA</span>
                            </div>
                            <span className="text-white text-2xl font-bold">Jahanzaib Ali</span>
                        </Link>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Experienced Laravel Developer with 2+ years of expertise in building scalable web applications. 
                            Passionate about clean code, modern technologies, and delivering exceptional user experiences.
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-6 mb-8">
                        <motion.a
                            href="https://github.com/jahanzaib0300"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors duration-300">
                            <span className="text-xl">📱</span>
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/in/jahanzaib-ali"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors duration-300">
                            <span className="text-xl">💼</span>
                        </motion.a>
                        <motion.a
                            href="mailto:ch.jahanzaib0300@gmail.com"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors duration-300">
                            <span className="text-xl">📧</span>
                        </motion.a>
                    </div>

                    {/* Copyright */}
                    <div className="pt-8 border-t border-white/10">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span>© {currentYear} Jahanzaib Ali. Made with</span>
                                <span className="text-red-500">❤️</span>
                                <span>and lots of coffee.</span>
                            </div>
                            <div className="text-sm text-gray-400">
                                Built with Next.js & Tailwind CSS
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}
