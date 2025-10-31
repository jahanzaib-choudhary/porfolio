'use client'

import React from 'react'
import { motion } from 'framer-motion'

const services = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-terminal-2">
                <path d="M8 9l3 3l-3 3"></path>
                <path d="M13 15l3 0"></path>
                <path d="M3 4m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"></path>
            </svg>
        ),
        title: 'Website Development',
        description: 'Building responsive and high-performing websites with modern technologies.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-palette">
                <path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"></path>
                <path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
                <path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
                <path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
            </svg>
        ),
        title: 'Website Designing',
        description: 'Creating visually stunning and user-friendly website designs that captivate and convert.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-palette">
                <path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"></path>
                <path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
                <path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
                <path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
            </svg>
        ),
        title: 'UI/UX Design',
        description: 'Designing intuitive and engaging user interfaces for websites and mobile apps.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-database">
                <path d="M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0"></path>
                <path d="M4 6v6a8 3 0 0 0 16 0v-6"></path>
                <path d="M4 12v6a8 3 0 0 0 16 0v-6"></path>
            </svg>
        ),
        title: 'CRM Creation',
        description: 'Building custom Customer Relationship Management systems to streamline your business operations.'
    }
]

export default function ServicesSection() {
    return (
        <section id="services" className="relative z-10 width py-16 md:py-20">
            <div className="text-white text-3xl md:text-4xl font-semibold mb-10 md:mb-16 relative mx-auto max-w-7xl px-6">
                What <span className="text-orange">Services</span> I Provide
                <div className="text-neutral-900 text-6xl md:text-8xl font-black absolute -top-[60%] -z-10 left-0">SERVICES</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mx-auto max-w-7xl px-6">
                    {services.map((service, index) => (
                    <div 
                            key={index}
                        className="flex flex-col lg:border-r py-10 relative group/feature dark:border-white lg:border-l dark:border-white lg:border-b dark:border-white"
                    >
                        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none"></div>
                        
                        <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
                                    {service.icon}
                                </div>
                        
                        <div className="text-lg font-bold mb-2 relative z-10 px-10">
                            <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-white group-hover/feature:bg-orange transition-all duration-200 origin-center"></div>
                            <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
                                    {service.title}
                            </span>
                        </div>
                        
                        <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
                                    {service.description}
                                </p>
                            </div>
                    ))}
            </div>
        </section>
    )
}
