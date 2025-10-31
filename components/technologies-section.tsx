'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'

const technologies = [
    'REST APIs',
    'GraphQL',
    'MongoDB',
    'Node.js',
    'React',
    'Next.js',
    'Laravel',
    'MySQL',
    'Tailwind CSS',
    'TypeScript',
    'HTML',
    'CSS',
    'JavaScript',
    'jQuery',
    'Bootstrap',
    'PHP'
]

export default function TechnologiesSection() {
    const [isPaused, setIsPaused] = useState(false)
    const [manualScrollOffset, setManualScrollOffset] = useState(0)
    const [autoScrollProgress, setAutoScrollProgress] = useState(0)
    const scrollContainerRef = React.useRef<HTMLDivElement>(null)
    const motionDivRef = React.useRef<HTMLDivElement>(null)

    // Track auto-scroll progress - smoother and longer duration
    useEffect(() => {
        if (!isPaused) {
            let animationFrame: number
            const animate = () => {
                setAutoScrollProgress(prev => (prev + 0.0005) % 1) // Much slower scroll speed
                animationFrame = requestAnimationFrame(animate)
            }
            animationFrame = requestAnimationFrame(animate)
            return () => cancelAnimationFrame(animationFrame)
        }
    }, [isPaused])

    const handleMouseEnter = () => {
        setIsPaused(true)
    }

    const handleMouseLeave = () => {
        setIsPaused(false)
    }

    const techList = useMemo(() => [
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Next.js',
        'Laravel',
        'MySQL',
        'jQuery',
        'PHP',
        'Bootstrap',
        'Tailwind Css',
    ], [])

    const handleWheel = (e: React.WheelEvent) => {
        if (isPaused && scrollContainerRef.current) {
            e.preventDefault()
            const scrollDelta = e.deltaY * 1.5
            setManualScrollOffset(prev => prev + scrollDelta)
        }
    }

    // Calculate total scroll position based on tech list height
    const scrollHeight = useMemo(() => {
        const singleListHeight = techList.length * 100 // Each item is ~100px tall
        const totalListHeight = singleListHeight * 5 // We have 5 repeats
        return totalListHeight - 400 // Subtract container height for seamless loop
    }, [techList])
    
    const totalScrollPosition = isPaused 
        ? manualScrollOffset 
        : -(autoScrollProgress * scrollHeight)

    return (
        <section id="technologies" className="py-20 bg-black">
            <div className="bg-orange-500 rounded-xl relative overflow-hidden min-h-[600px]">
                <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col lg:flex-row items-center gap-12">
                    {/* Left Side - Title and Description */}
                    <div className="lg:w-1/2 w-full">
                        <motion.h2 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-white text-3xl md:text-4xl font-semibold mb-5"
                        >
                            Technologies <span className="text-black">I Leverage</span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-white text-sm md:text-base font-normal w-full max-w-[420px]"
                        >
                            As A Website Developer, I harness the power of revolutionary technologies, employing a diverse range of programming languages and platforms to create custom solutions that perfectly align with the unique needs of our clients.
                        </motion.p>
                    </div>

                    {/* Right Side - Moving Technologies */}
                    <div 
                        ref={scrollContainerRef}
                        className="lg:w-1/2 w-full relative h-[400px] overflow-hidden cursor-pointer"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onWheel={handleWheel}
                    >
                        <motion.div
                            ref={motionDivRef}
                            className="absolute inset-0"
                            style={{
                                transform: `perspective(1000px) rotateY(-10deg) translateY(${totalScrollPosition}px)`
                            }}
                        >
                            {/* Repeat technologies multiple times for seamless infinite scroll */}
                            {[0, 1, 2, 3, 4].map((repeatNum) => 
                                techList.map((tech, index) => (
                                    <div 
                                        key={`${repeatNum}-${index}`}
                                        className="infinite-scroll-item mb-4" 
                                        style={{ 
                                            transform: 'rotateX(20deg) rotateZ(20deg) skewX(-20deg)',
                                            height: '100px',
                                            marginTop: '-10px',
                                            boxSizing: 'border-box'
                                        }}
                                    >
                                        <div className="xxl:px-20 py-5 px-5 md:px-10 md:py-10 xxl:py-20 border border-white rounded-lg w-full max-w-[200px] xsm:max-w-[300px] md:max-w-[500px] text-white text-center text-base xsm:text-lg xmd:text-xl md:text-2xl xxl:text-3xl flex items-center justify-center">
                                            <p className="-mt-5">{tech}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
