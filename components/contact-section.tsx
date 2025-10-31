'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function ContactSection() {
    // Testimonial images array with testimonial text
    const testimonials = [
        { id: 1, image: 'https://i.pravatar.cc/150?img=1', name: 'Sarah Johnson', alt: 'Sarah Johnson', testimonial: 'Jahanzaib Ali handled our complete digital transformation - new website, client portal, SEO, and digital marketing. The professional design elevated our firm\'s image, and the client portal improved our service delivery significantly.' },
        { id: 2, image: 'https://i.pravatar.cc/150?img=5', name: 'Jasveet Singh', alt: 'Jasveet Singh', testimonial: 'Working with Jahanzaib Ali was seamless. He delivered a modern, responsive website that perfectly captures our brand essence. He was professional, communicative, and delivered on time.' },
        { id: 3, image: 'https://i.pravatar.cc/150?img=12', name: 'Micheal', alt: 'Micheal', testimonial: 'Jahanzaib Ali exceeded our expectations. The website he built for us is not only beautiful but also highly functional. Our conversion rates have increased significantly since the launch.' },
        { id: 4, image: 'https://i.pravatar.cc/150?img=9', name: 'Sarah Wilson', alt: 'Sarah Wilson', testimonial: 'Outstanding service from Jahanzaib Ali. He took our outdated website and transformed it into a modern, user-friendly platform that our customers love. Highly recommend his expertise.' },
        { id: 5, image: 'https://i.pravatar.cc/150?img=33', name: 'Alex Rodriguez', alt: 'Alex Rodriguez', testimonial: 'Jahanzaib Ali delivered an exceptional e-commerce solution for our business. The platform is fast, secure, and user-friendly. Our online sales have tripled since the new site launched.' },
        { id: 6, image: 'https://i.pravatar.cc/150?img=47', name: 'Amina', alt: 'Amina', testimonial: 'Jahanzaib Ali helped us create a stunning portfolio website that showcases our work beautifully. The attention to detail and creative design has attracted many new clients to our business.' },
        { id: 7, image: 'https://i.pravatar.cc/150?img=20', name: 'Rachel Clark', alt: 'Rachel Clark', testimonial: 'Jahanzaib Ali is top-notch. He built us a custom web application that streamlines our operations. The project was completed on time and within budget.' },
        { id: 8, image: 'https://i.pravatar.cc/150?img=32', name: 'Emma Garcia', alt: 'Emma Garcia', testimonial: 'Jahanzaib Ali transformed our online presence completely. Our new website is not only visually stunning but also ranks well on search engines. His SEO strategies have been incredibly effective.' },
        { id: 9, image: 'https://i.pravatar.cc/150?img=44', name: 'Jessica Thompson', alt: 'Jessica Thompson', testimonial: 'Working with Jahanzaib Ali was a pleasure. He understood our vision and brought it to life with exceptional attention to detail. Our new website has become our best marketing tool.' },
        { id: 10, image: 'https://i.pravatar.cc/150?img=52', name: 'popylilly', alt: 'popylilly', testimonial: 'Jahanzaib Ali created an amazing website for our business. The modern design and excellent user experience have helped us attract and retain more customers. We couldn\'t be happier with the results.' },
        { id: 11, image: 'https://i.pravatar.cc/150?img=68', name: 'Robert Kim', alt: 'Robert Kim', testimonial: 'Jahanzaib Ali delivered a professional website that perfectly represents our brand. He was responsive, creative, and delivered exactly what we needed. Great collaboration from start to finish.' },
        { id: 12, image: 'https://i.pravatar.cc/150?img=27', name: 'Amanda Foster', alt: 'Amanda Foster', testimonial: 'Jahanzaib Ali built us a beautiful, responsive website that works flawlessly across all devices. The design is modern and our customers love the improved user experience.' },
        { id: 13, image: 'https://i.pravatar.cc/150?img=45', name: 'Lisa Chang', alt: 'Lisa Chang', testimonial: 'Jahanzaib Ali provided excellent service from concept to launch. Our new website is fast, secure, and beautifully designed. The project was managed professionally and completed ahead of schedule.' },
        { id: 14, image: 'https://i.pravatar.cc/150?img=57', name: 'Mark Johnson', alt: 'Mark Johnson', testimonial: 'Jahanzaib Ali exceeded our expectations with his web development services. He created a stunning website that has significantly increased our online visibility and customer engagement.' },
    ]

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    return (
        <>
            {/* Testimonials Section */}
            <section id="testimonials" className="py-20 md:py-32 overflow-visible bg-black relative">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-white text-center mx-auto text-3xl md:text-4xl font-semibold mb-10 md:mb-16 relative w-fit">
                        <span className="text-orange">What Our Clients Say</span>
                        <span> About Jahanzaib Ali</span>
                        <div className="text-neutral-900 text-center mx-auto text-6xl md:text-8xl font-black absolute -top-[60%] -z-10 left-1/2 -translate-x-1/2">Testimonials</div>
                    </div>
                    
                    <div className="relative pb-80">
                        {/* Left gradient overlay */}
                        <div 
                            className="absolute bottom-0 left-0 md:w-[100px] xmd:w-[200px] h-[600px] z-10" 
                            style={{background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)'}}
                        ></div>
                        
                        {/* Right gradient overlay */}
                        <div 
                            className="absolute bottom-0 right-0 md:w-[100px] xmd:w-[200px] h-[600px] z-10" 
                            style={{background: 'linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)'}}
                        ></div>
                        
                        {/* Testimonials Grid */}
                        <div className="grid grid-cols-4 xs:grid-cols-5 xsm:grid-cols-6 md:grid-cols-8 xmd:grid-cols-10 gap-4 md:gap-6 lg:gap-8 justify-items-center items-center relative min-h-[350px]">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={testimonial.id}
                                    className={`relative transition-all duration-300 ease-in-out cursor-pointer ${
                                        hoveredIndex !== null && hoveredIndex !== index ? 'opacity-30 blur-sm' : 'opacity-100'
                                    }`}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    <div className={`w-16 h-16 xmd:w-20 xmd:h-20 lg:w-24 lg:h-24 bg-gray rounded-full relative ${
                                        hoveredIndex === index ? 'scale-125 ring-2 ring-orange-500 ring-offset-2 ring-offset-black' : 'scale-100'
                                    } transition-all duration-300`}>
                                        <img 
                                            alt={testimonial.alt} 
                                            loading="lazy"
                                            src={testimonial.image}
                                            className="rounded-full object-cover absolute inset-0 w-full h-full"
                                        />
                        </div>

                                    {/* Hover Testimonial Popup */}
                                    {hoveredIndex === index && (
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-[320px] bg-gradient-to-b from-gray-900 via-black to-gray-900 border-2 border-orange-500/50 rounded-2xl p-6 z-50 shadow-[0_20px_60px_rgba(255,111,0,0.3)] backdrop-blur-sm">
                                            <div className="flex flex-col items-center text-center">
                                                <div className="text-orange-500 font-bold mb-3 text-xl">{testimonial.name}</div>
                                                <p className="text-gray-300 text-sm leading-relaxed italic">&ldquo;{testimonial.testimonial}&rdquo;</p>
                            </div>
                                            {/* Arrow pointing up */}
                                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 border-l border-t border-orange-500 rotate-45 shadow-lg"></div>
                                            {/* Glow effect */}
                                            <div className="absolute inset-0 bg-orange-500/5 rounded-2xl blur-xl -z-10"></div>
                            </div>
                                    )}
                            </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <div className="relative py-16 md:py-20 bg-gradient-to-b from-orange-500 to-orange-700">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex lg:items-center gap-7 lg:justify-between flex-col lg:flex-row mb-10">
                        <h2 className="max-w-[480px] w-full text-white text-3xl md:text-4xl font-bold">
                            Ready to launch your <br/>next website? Let&apos;s connect.
                        </h2>
                        <p className="max-w-96 text-white text-sm md:text-base leading-tight">
                            Jahanzaib Ali isn&apos;t just about building websites — it&apos;s about building the right solutions with the right approach. I listen, plan, design, and Build — fast.
                        </p>
                            </div>
                    
                    <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-7 xxl:gap-10 xxxl:gap-16">
                        <Link 
                            href="https://wa.me/+923084980219"
                            className="h-[150px] flex flex-col justify-between rounded-2xl border border-white/50 p-5 hover:bg-orange-600 hover:border-orange-400 transition-all duration-300"
                        >
                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white ml-auto text-right" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                            <p className="text-white text-lg xlg:text-xl whitespace-nowrap">Chat with us</p>
                        </Link>
                        
                        <Link 
                            href="https://wa.me/+923084980219"
                            className="h-[150px] flex flex-col justify-between rounded-2xl border border-white/50 p-5 hover:bg-orange-600 hover:border-orange-400 transition-all duration-300"
                        >
                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white ml-auto text-right" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                            <p className="text-white text-lg xlg:text-xl whitespace-nowrap">Talk to Foxy</p>
                        </Link>
                        
                        <Link 
                            href="https://wa.me/+923084980219"
                            className="h-[150px] flex flex-col justify-between rounded-2xl border border-white/50 p-5 hover:bg-orange-600 hover:border-orange-400 transition-all duration-300"
                        >
                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white ml-auto text-right" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                            <p className="text-white text-lg xlg:text-xl whitespace-nowrap">Message on WhatsApp</p>
                        </Link>
                        
                        <Link 
                            href="mailto:quickwebs3o0@gmail.com"
                            className="h-[150px] flex flex-col justify-between rounded-2xl border border-white/50 p-5 hover:bg-orange-600 hover:border-orange-400 transition-all duration-300"
                        >
                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white ml-auto text-right" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                            <p className="text-white text-lg xlg:text-xl whitespace-nowrap">Mail us</p>
                        </Link>
                            </div>
                </div>
            </div>

            {/* WhatsApp Floating Button */}
            <div className="fixed bottom-10 right-10 z-[999]">
                <button className="md:px-6 px-4 md:py-4 py-3 bg-[radial-gradient(ellipse_313.39%_313.39%_at_50.00%_50.00%,_rgba(255,_111,_0,_0)_0%,_#FF6F00_100%)] hover:bg-orange/20 rounded-[50px] border border-orange text-white text-base xsm:text-lg md:text-xl font-semibold transition-all duration-300 group backdrop-blur-3xl">
                    <div className="w-full">
                        <div className="flex items-center gap-2">
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-white text-2xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
                            </svg>
                            <p className="text-white text-sm font-semibold">Whatsapp</p>
                        </div>
                        <img src="/images/waqr.png" alt="qr code" className="!h-40 !w-40 absolute duration-700 bottom-14 left-0 max-h-0 group-hover:max-h-[600px] overflow-hidden flex-shrink-0 aspect-square"/>
                    </div>
                </button>
            </div>
        </>
    )
}
