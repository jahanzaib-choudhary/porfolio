'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const projects = [
  {
    id: 1,
    title: 'Lead Generation Office Erp',
    image: '/Workhub.png',
    description:
      'A complete office and lead management ERP built with Laravel, enabling seamless lead tracking, customer handling, workflow automation, and real-time performance monitoring for business efficiency.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Dairy Farm Erp',
    image: '/DairyFarmErp.png',
    description:
      'A full-featured dairy farm ERP built with Laravel, offering tools for livestock tracking, milk production monitoring, expense control, and streamlined daily operations for farm owners.',
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery'],
  },
  {
    id: 3,
    title: 'Leads Elevate Landing Page',
    image: '/LeadsElevate.png',
    description:
      'A sleek, conversion-focused lead generation landing page built with React and Tailwind CSS, designed for high responsiveness, modern animations, and optimized user engagement results.',
    tech: ['React', 'Tailwind CSS'],
  },
]


export default function ProjectCarousel() {
  const [index, setIndex] = useState(0)
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState(1)

  const nextProject = (dir = 1) => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(dir)
    setIndex((prev) => (prev + dir + projects.length) % projects.length)
    setTimeout(() => setIsAnimating(false), 700)
  }

  // Auto advance every 5 seconds
  useEffect(() => {
    if (isAutoplayPaused) return
    const interval = setInterval(() => {
      nextProject(1)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoplayPaused])

  const currentProject = projects[index]

  // Helper function to split description into words for animation
  const words = currentProject.description.split(' ')

  // Animation variants for top card
  const cardVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? -500 : 500,
      opacity: 0,
      scale: 0.8,
      rotate: direction > 0 ? -15 : 15,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
    },
    exit: (direction: number) => ({
      y: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8,
      rotate: direction > 0 ? 15 : -15,
      zIndex: 0,
    }),
  }

  // Calculate transform styles for stacked cards
  const getCardStyles = (projectIndex: number) => {
    if (projectIndex === index) {
      return {
        opacity: 1,
        transform: 'none',
        zIndex: 40,
      }
    }
    
    const offset = (projectIndex - index + projects.length) % projects.length
    
    if (offset === 0) return { opacity: 1, transform: 'none', zIndex: 40 }
    
    // Random rotation for each card in the stack
    const rotations = [-3, -3, -5, 6, 2]
    const rotation = rotations[offset % rotations.length]
    
    return {
      opacity: 0.7,
      transform: `translateZ(-100px) scale(0.95) rotate(${rotation}deg)`,
      zIndex: 40 - offset,
    }
  }

  return (
    <section
      id="portfolio"
      className="width py-16 md:py-20 overflow-hidden bg-black text-white"
      onMouseEnter={() => setIsAutoplayPaused(true)}
      onMouseLeave={() => setIsAutoplayPaused(false)}
    >
      <div className="relative grid grid-cols-1 gap-20 md:grid-cols-2 items-center max-w-7xl mx-auto px-6">
        {/* Left Side - Card Stack */}
        <div>
          <div className="relative h-80 w-full">
            {/* Top card with animation */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  y: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                  rotate: { duration: 0.3 },
                }}
                className="absolute inset-0 origin-bottom z-40"
              >
                <Image
                  alt={projects[index].title}
                  draggable={false}
                  loading="lazy"
                  width={560}
                  height={500}
                  decoding="async"
                  className="h-full rounded-3xl object-cover object-center max-w-[560px] w-full cursor-pointer"
                  src={projects[index].image}
                  style={{ color: 'transparent' }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Stack of 5 cards behind */}
            {Array.from({ length: 5 }).map((_, offset) => {
              const proj = projects[(index + offset + 1) % projects.length]
              const rotations = [-3, -3, -5, 6, 2]
              const zIndexes = [7, 6, 5, 4, 3]
              const style = {
                opacity: 0.7,
                transform: `translateZ(-100px) scale(0.95) rotate(${rotations[offset]}deg)`,
                zIndex: zIndexes[offset],
              }

              return (
                <div
                  key={`${proj.id}-${offset}`}
                  className="absolute inset-0 origin-bottom transition-all duration-700 ease-out"
                  style={style}
                >
                  <Image
                    alt={proj.title}
                    draggable={false}
                    loading="lazy"
                    width={560}
                    height={500}
                    decoding="async"
                    className="h-full rounded-3xl object-cover object-center max-w-[560px] w-full cursor-pointer"
                    src={proj.image}
                    style={{ color: 'transparent' }}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Side - Project Details */}
        <div className="flex flex-col justify-between py-4">
          <div className="transition-opacity duration-500" style={{ opacity: 1, transform: 'none' }}>
            {/* Navigation arrows */}
            <div className="flex gap-4 pb-10">
              <button
                onClick={() => nextProject(-1)}
                className="group/button flex p-1.5 items-center justify-center rounded-full bg-gray-100 dark:bg-neutral-800"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  className="text-2xl text-white transition-transform duration-300 group-hover/button:rotate-[190deg] dark:text-white rotate-180"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill="none" d="M0 0h24v24H0V0z"></path>
                  <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
                </svg>
              </button>
              <button
                onClick={() => nextProject(1)}
                className="group/button flex p-1.5 items-center justify-center rounded-full bg-gray-100 dark:bg-neutral-800"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  className="text-2xl text-black transition-transform duration-300 group-hover/button:-rotate-12 dark:text-white"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill="none" d="M0 0h24v24H0V0z"></path>
                  <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
                </svg>
              </button>
            </div>

            {/* Project Title */}
            <h3 className="text-3xl md:text-4xl font-semibold text-black dark:text-white">
              {currentProject.title}
            </h3>

            {/* Animated Description */}
            <p className="mt-8 text-lg text-gray-500 dark:text-neutral-300">
              {words.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block"
                  style={{
                    filter: 'blur(0px)',
                    opacity: 1,
                    transform: 'none',
                  }}
                >
                  {word}&nbsp;
                </span>
              ))}
            </p>

            {/* Tech Stack Icons */}
            <div className="flex gap-4 py-8">
              {currentProject.tech.map((tech, idx) => {
                // Map tech names to icon files
                const getIconPath = (techName: string) => {
                  const techMap: { [key: string]: string } = {
                    'Next.js': '/next.svg',
                    'React': '/React.png',
                    'Tailwind CSS': '/Tailwind.png',
                    'Framer Motion': '/file.svg', // fallback icon
                    'Laravel': '/Laravel.png',
                    'MySQL': '/Mysql.png',
                    'Bootstrap': '/Bootstrap.png',
                    'jQuery': '/Jquery.png'
                  }
                  return techMap[techName] || '/file.svg'
                }

                return (
                <div key={idx} className="flex items-center gap-2 text-white">
                    <Image
                      src={getIconPath(tech)}
                      alt={tech}
                      width={60}
                      height={60}
                      className="w-15 h-15 object-contain"
                    />
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
