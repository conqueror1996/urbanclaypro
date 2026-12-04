'use client';
import { optimizeImage } from '@/lib/image-utils';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Project } from '@/lib/products';

interface ProjectsProps {
    projects?: Project[];
    showLink?: boolean;
    layoutMode?: 'default' | 'mixed';
    range?: 'clay' | 'hybrid';
}

const ParallaxProjectCard = ({ project, index, isMixed, isLarge, range }: { project: Project, index: number, isMixed: boolean, isLarge: boolean, range?: 'clay' | 'hybrid' }) => {
    const ref = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <Link
            href={`/projects/${project.slug || '#'}${range === 'hybrid' ? '?range=hybrid' : ''}`}
            className={`
                ${isMixed
                    ? `block h-full ${isLarge ? 'md:col-span-2' : 'md:col-span-1'}`
                    : 'block min-w-[75vw] sm:min-w-0 snap-center h-full'
                }
            `}
        >
            <motion.article
                ref={ref}
                className="relative group cursor-pointer h-full flex flex-col bg-transparent rounded-3xl p-0 transition-all duration-700 border-none hover:-translate-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
                <div className="aspect-[4/3] bg-[#e7dbd1] rounded-2xl overflow-hidden relative transition-all duration-500 transform-gpu">
                    {project.imageUrl ? (
                        <motion.div style={{ y, scale: 1.1 }} className="absolute inset-0 w-full h-full">
                            <Image
                                src={optimizeImage(project.imageUrl, 800)}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </motion.div>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#a89f99] bg-[#f5f0eb]">
                            <span className="font-serif italic font-normal">Project Image</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>

                    {/* Floating Tag */}
                    <div className="absolute top-4 left-4">
                        <span className="text-[10px] uppercase tracking-wider font-semibold px-3 py-1 bg-[var(--background)]/90 backdrop-blur-sm text-[var(--foreground)] rounded-full shadow-sm">
                            {project.type}
                        </span>
                    </div>
                </div>

                <div className="mt-4 flex-grow">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-[clamp(1.25rem,1.1rem+0.7vw,1.5rem)] font-serif text-[var(--foreground)] group-hover:text-[var(--terracotta)] transition-colors duration-300 font-normal">
                            {project.title}
                        </h3>
                    </div>
                    <p className="text-sm font-semibold text-[var(--foreground)]/70 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <svg className="w-4 h-4 text-[var(--terracotta)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {project.location}
                    </p>
                    <p className="text-[var(--foreground)]/70 line-clamp-2 leading-relaxed text-sm opacity-80 group-hover:opacity-100 transition-opacity font-normal">
                        {project.description}
                    </p>

                    <div className="mt-6 flex items-center text-sm font-semibold text-[var(--terracotta)] opacity-0 group-hover:opacity-100 transition-all duration-300">
                        View Project <span className="ml-2">→</span>
                    </div>
                </div>
            </motion.article>
        </Link>
    );
};

export default function Projects({ projects = [], showLink = true, layoutMode = 'default', range }: ProjectsProps) {
    // Mixed Layout: 1 Large (2 cols), 2 Small (1 col each)
    // Pattern repeats every 3 items.
    const isMixed = layoutMode === 'mixed';

    return (
        <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
            {/* HEADER */}
            <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <span className="text-[var(--terracotta)] font-semibold tracking-widest uppercase text-[10px] md:text-xs mb-2 md:mb-4 block">Project Validation</span>
                <h2 className="mb-4 font-extrabold text-[#2A1E16]">Technical Benchmarks & <br className="hidden md:block" /> Signature Projects</h2>
            </motion.div>

            <div className={`
                mt-12 
                ${isMixed
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8' // Mixed: Stacked on mobile, 2-col on desktop
                    : 'flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0 scrollbar-hide lg:gap-8' // Default: Carousel on mobile
                }
            `}>
                {projects.map((p, index) => {
                    // Calculate span for mixed layout
                    const isLarge = isMixed && (index % 3 === 0);
                    return <ParallaxProjectCard key={index} project={p} index={index} isMixed={isMixed} isLarge={isLarge} range={range} />;
                })}
            </div>

            {showLink && (
                <div className="text-center mt-16">
                    <Link href={`/projects${range === 'hybrid' ? '?range=hybrid' : ''}`} className="btn-link-dotted text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em]">
                        View All Projects
                        <span>→</span>
                    </Link>
                </div>
            )}
        </section>
    );
}
