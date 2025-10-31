'use client'

import React, { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const stats = [
    { title: 'Clients', value: '10+', subtitle: 'Satisfied Clients' },
    { title: 'Returning Clients', value: '100%', subtitle: 'Returning Clients' },
    { title: 'Projects', value: '10+', subtitle: 'Unique Projects' }
]

const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'jQuery',
    'Bootstrap',
    'Tailwind',
    'React JS',
    'Next.js',
    'Laravel',
    'MySQL'
]

const experience = [
    {
        title: 'Senior Website Developer',
        company: 'SolutionHawks Inc.',
        period: '04/2025 - Present',
        location: 'Bahawalpur, Pakistan',
        achievements: [
            'Built responsive web applications using React, Node.js, and PostgreSQL',
            'Developed RESTful APIs and integrated third-party services',
            'Optimized database queries improving performance by 40%'
        ]
    },
    {
        title: 'Junior Website Developer',
        company: 'Global Institute Of Information And Technology',
        period: '04/2024 - Previous',
        location: 'Sheikhupura',
        achievements: [
            'Led development of microservices architecture for 100K+ users',
            'Implemented CI/CD pipelines reducing deployment time by 60%',
            'Mentored 3 junior developers and conducted code reviews'
        ]
    }
]

// Interactive Card Component with unique animations
interface InteractiveCardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    animationType?: 'tilt' | 'float' | 'rotate' | 'bounce' | 'wave' | 'pulse';
}

const InteractiveCard = ({ children, className = '', delay = 0, animationType = 'tilt' }: InteractiveCardProps) => {
    const [isHovered, setIsHovered] = useState(false)
    const cardRef = useRef<HTMLDivElement>(null)
    
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    
    const mouseXSpring = useSpring(x, {
        stiffness: 300,
        damping: 30,
        mass: 0.8
    })
    const mouseYSpring = useSpring(y, {
        stiffness: 300,
        damping: 30,
        mass: 0.8
    })
    
    // All useTransform hooks must be called at top level
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"])
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"])
    const floatY = useTransform(mouseYSpring, [-0.5, 0.5], [8, -8])
    const floatX = useTransform(mouseXSpring, [-0.5, 0.5], [-4, 4])
    const rotate = useTransform(mouseXSpring, [-0.5, 0.5], [-3, 3])
    const bounceY = useTransform(mouseYSpring, [-0.5, 0.5], [0, -12])
    const waveRotateZ = useTransform(mouseXSpring, [-0.5, 0.5], [-2, 2])
    const waveY = useTransform(mouseYSpring, [-0.5, 0.5], [0, -6])
    const pulseRotate = useTransform(mouseXSpring, [-0.5, 0.5], [-1.5, 1.5])
    
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return
        
        const rect = cardRef.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5
        
        x.set(xPct)
        y.set(yPct)
    }
    
    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
        setIsHovered(false)
    }
    
    // Different animation styles based on type - now just selects which transforms to use
    const getAnimationStyle = () => {
        switch (animationType) {
            case 'tilt':
                return {
                    rotateY,
                    rotateX,
                }
            case 'float':
                return {
                    y: floatY,
                    x: floatX,
                    scale: isHovered ? 1.03 : 1,
                }
            case 'rotate':
                return {
                    rotate,
                    scale: isHovered ? 1.05 : 1,
                }
            case 'bounce':
                return {
                    y: bounceY,
                    scale: isHovered ? 1.08 : 1,
                }
            case 'wave':
                return {
                    rotateZ: waveRotateZ,
                    y: waveY,
                }
            case 'pulse':
                return {
                    scale: isHovered ? 1.04 : 1,
                    rotate: pulseRotate,
                }
            default:
                return {}
        }
    }
    
    const getParticleEffect = () => {
        if (animationType === 'tilt') {
            return [...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: Math.random() * 100 + '%',
                        y: Math.random() * 100 + '%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: Math.random() * 100 + '%',
                        y: Math.random() * 100 + '%',
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0]
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-1 h-1 bg-orange-500 rounded-full"
                />
            ))
        }
        
        if (animationType === 'float') {
            return [...Array(4)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: '50%',
                        y: '50%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: Math.random() * 100 + '%',
                        y: Math.random() * 100 + '%',
                        opacity: [0, 0.8, 0],
                        scale: [0, 1.5, 0]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-2 h-2 bg-orange-400 rounded-full"
                />
            ))
        }
        
        if (animationType === 'rotate') {
            return [...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: '50%',
                        y: '50%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: 50 + Math.cos(i * 45 * Math.PI / 180) * 30 + '%',
                        y: 50 + Math.sin(i * 45 * Math.PI / 180) * 30 + '%',
                        opacity: [0, 1, 0],
                        scale: [0, 0.8, 0]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-1 h-1 bg-orange-500 rounded-full"
                />
            ))
        }
        
        if (animationType === 'bounce') {
            return [...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: Math.random() * 100 + '%',
                        y: '100%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: Math.random() * 100 + '%',
                        y: Math.random() * 100 + '%',
                        opacity: [0, 1, 0],
                        scale: [0, 1.2, 0]
                    }}
                    transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-1.5 h-1.5 bg-orange-400 rounded-full"
                />
            ))
        }
        
        if (animationType === 'wave') {
            return [...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: '0%',
                        y: '50%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: '100%',
                        y: 30 + Math.sin(i * 60 * Math.PI / 180) * 20 + '%',
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0]
                    }}
                    transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-1 h-1 bg-orange-500 rounded-full"
                />
            ))
        }
        
        if (animationType === 'pulse') {
            return [...Array(7)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: '50%',
                        y: '50%',
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        x: 50 + Math.cos(i * 51.4 * Math.PI / 180) * 40 + '%',
                        y: 50 + Math.sin(i * 51.4 * Math.PI / 180) * 40 + '%',
                        opacity: [0, 0.6, 0],
                        scale: [0, 0.6, 0]
                    }}
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    className="absolute w-1 h-1 bg-orange-300 rounded-full"
                />
            ))
        }
        
        return null
    }
    
    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                ...getAnimationStyle(),
                transformStyle: "preserve-3d"
            }}
            className={`relative ${className}`}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                    duration: 0.8, 
                    delay,
                    ease: [0.25, 0.46, 0.45, 0.94]
                }}
                viewport={{ once: true }}
                className="relative bg-black border border-white rounded-lg p-6 h-full"
            >
                {/* Glow effect */}
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{
                            duration: 0.4,
                            ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-500/20 via-orange-400/10 to-orange-500/20 blur-xl -z-10"
                    />
                )}
                
                {/* Unique particle effects */}
                {isHovered && (
                    <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none">
                        {getParticleEffect()}
                    </div>
                )}
                
                {children}
            </motion.div>
        </motion.div>
    )
}

export default function AboutSection() {
    return (
        <section id="about" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16 relative">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        About <span className="text-orange-500">Me</span>
                    </h2>
                    <div className="text-neutral-900 text-6xl md:text-8xl font-black absolute -top-[60%] -z-10 left-0">ABOUT</div>
                </motion.div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Top Row - Stats with unique animations */}
                    <InteractiveCard delay={0.1} animationType="tilt">
                        <h3 className="text-lg font-semibold text-white mb-4">{stats[0].title}</h3>
                        <div className="text-4xl font-bold text-white mb-2">{stats[0].value}</div>
                        <p className="text-gray-400 text-sm">{stats[0].subtitle}</p>
                    </InteractiveCard>

                    <InteractiveCard delay={0.2} animationType="float">
                        <h3 className="text-lg font-semibold text-white mb-4">{stats[1].title}</h3>
                        <div className="text-4xl font-bold text-white mb-2">{stats[1].value}</div>
                        <p className="text-gray-400 text-sm">{stats[1].subtitle}</p>
                    </InteractiveCard>

                    <InteractiveCard delay={0.3} animationType="rotate">
                        <h3 className="text-lg font-semibold text-white mb-4">{stats[2].title}</h3>
                        <div className="text-4xl font-bold text-white mb-2">{stats[2].value}</div>
                        <p className="text-gray-400 text-sm">{stats[2].subtitle}</p>
                    </InteractiveCard>

                    {/* Who I Am - Large Block with bounce animation */}
                    <InteractiveCard className="md:col-span-2 lg:col-span-1" delay={0.4} animationType="bounce">
                        <h3 className="text-lg font-semibold text-white mb-4">Who I Am</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            I am a passionate web developer with expertise in modern technologies and a commitment to delivering high-quality digital solutions. With experience in both front-end and back-end development, I bring comprehensive skills to every project.
                        </p>
                        
                        <div className="mb-4">
                            <h4 className="text-lg font-semibold text-white mb-2">Founder</h4>
                            <p className="text-orange-500 font-medium">Jahanzaib Ali</p>
                        </div>
                        
                        <div className="mb-4">
                            <h4 className="text-lg font-semibold text-white mb-2">My Skills:</h4>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill, index) => (
                                    <span key={index} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                </div>
                    </InteractiveCard>

                    {/* Experience - Large Block with wave animation */}
                    <InteractiveCard className="md:col-span-2 lg:col-span-2" delay={0.5} animationType="wave">
                        <h3 className="text-lg font-semibold text-white mb-6">Professional Experience</h3>
                        
                        <div className="space-y-6">
                        {experience.map((job, index) => (
                                <div key={index} className="border-b border-gray-700 pb-4 last:border-b-0">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                                    <div>
                                            <h4 className="text-lg font-semibold text-white mb-1">
                                            {job.title}
                                        </h4>
                                        <p className="text-orange-400 font-medium">
                                            {job.company}
                                        </p>
                                    </div>
                                    <div className="text-right mt-2 md:mt-0">
                                        <p className="text-gray-300 text-sm">
                                            {job.period}
                                        </p>
                                        <p className="text-gray-400 text-sm">
                                            {job.location}
                                        </p>
                                    </div>
                                </div>
                                    <ul className="space-y-1">
                                    {job.achievements.map((achievement, achIndex) => (
                                        <li key={achIndex} className="text-gray-300 text-sm flex items-start">
                                            <span className="text-orange-500 mr-2">•</span>
                                            {achievement}
                                        </li>
                                    ))}
                                </ul>
                                </div>
                            ))}
                        </div>
                    </InteractiveCard>
                </div>
            </div>
        </section>
    )
}
