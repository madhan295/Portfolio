import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, GraduationCap, Award, Compass } from 'lucide-react';

const education = [
    {
        school: 'Hindustan University',
        program: 'B.Tech, Electrical, Electronics and Communications Engineering',
        period: 'Aug 2023 – Jul 2027',
    },
    {
        school: 'Halo Design Academy',
        program: 'User Interface and User Experience',
        period: 'Apr 2023 – Aug 2023',
    },
];

const certifications = [
    'GIT',
    'Python Programming Masterclass',
    'MATLAB Onramp',
    'Webflow: No-Code Responsive Site',
    'Java Concepts',
];

const exploring = ['3D CAD Design', 'AI Space', 'Backend Development'];

const About = () => {
    return (
        <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16 items-start">
                {/* Left Column: Heading, Location & LinkedIn */}
                <div className="space-y-6 lg:sticky lg:top-28">
                    <div className="space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-xs font-ui font-semibold text-text-secondary uppercase tracking-widest"
                        >
                            About Me
                        </motion.h2>
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-3xl md:text-5xl font-brand font-medium text-text-primary leading-tight tracking-tight"
                        >
                            Madhan Kannan.
                        </motion.h3>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="text-base font-ui font-medium text-text-secondary"
                        >
                            UI/UX Designer &amp; Front-End Developer
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex items-center gap-2 text-sm font-ui text-text-secondary"
                    >
                        <MapPin size={16} className="shrink-0 text-text-secondary" />
                        <span>Chennai, Tamil Nadu, India</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                    >
                        <a
                            href="https://www.linkedin.com/in/madhankannan/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-primary/40 hover:bg-primary/70 border border-border text-text-primary text-sm font-ui font-medium transition-colors"
                        >
                            View LinkedIn Profile
                            <ArrowUpRight size={16} />
                        </a>
                    </motion.div>
                </div>

                {/* Right Column: Bio, Education, Certifications & Exploring */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="space-y-4 text-base md:text-lg font-ui text-text-secondary leading-relaxed"
                    >
                        <p className="text-text-primary">
                            I design and build digital experiences that are simple, functional, and
                            user-focused.
                        </p>
                        <p>
                            As a UI/UX Designer and Front-End Developer, I enjoy working across both
                            design and development to create seamless products. Currently, I&apos;m
                            deepening into 3D CAD design, the AI space, and backend development —
                            documenting that build process alongside my design and development work.
                        </p>
                    </motion.div>

                    {/* Education & Certifications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-surface border border-border rounded-[12px] p-6 space-y-5 shadow-[var(--shadow-card)]"
                        >
                            <div className="flex items-center gap-2 text-text-primary">
                                <GraduationCap size={18} className="text-text-secondary" />
                                <h4 className="font-brand font-medium text-lg">Education</h4>
                            </div>

                            <div className="space-y-4">
                                {education.map((item) => (
                                    <div key={item.school} className="space-y-1">
                                        <p className="font-ui font-semibold text-sm text-text-primary">
                                            {item.school}
                                        </p>
                                        <p className="font-ui text-sm text-text-secondary leading-snug">
                                            {item.program}
                                        </p>
                                        <p className="font-ui text-xs text-text-secondary/80">
                                            {item.period}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="bg-surface border border-border rounded-[12px] p-6 space-y-5 shadow-[var(--shadow-card)]"
                        >
                            <div className="flex items-center gap-2 text-text-primary">
                                <Award size={18} className="text-text-secondary" />
                                <h4 className="font-brand font-medium text-lg">Certifications</h4>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {certifications.map((cert) => (
                                    <span
                                        key={cert}
                                        className="px-3 py-1.5 rounded-full bg-background border border-border text-xs font-ui font-medium text-text-secondary"
                                    >
                                        {cert}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Currently Exploring */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-wrap items-center gap-3 pt-2 border-t border-border"
                    >
                        <span className="inline-flex items-center gap-2 text-xs font-ui font-semibold uppercase tracking-widest text-text-secondary mr-1">
                            <Compass size={14} />
                            Currently Exploring
                        </span>
                        {exploring.map((topic) => (
                            <span
                                key={topic}
                                className="px-3 py-1 rounded-full bg-primary/25 border border-primary/40 text-xs font-ui font-medium text-text-primary"
                            >
                                {topic}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
