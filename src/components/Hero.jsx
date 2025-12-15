import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const roles = [
        "Full-Stack Developer",
        "React.js Specialist",
        "UI/UX Enthusiast",
        "Problem Solver"
    ];

    useEffect(() => {
        const currentRole = roles[textIndex];

        const timer = setTimeout(() => {
            if (!isDeleting) {
                setDisplayText(currentRole.slice(0, displayText.length + 1));
                if (displayText === currentRole) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setDisplayText(currentRole.slice(0, displayText.length - 1));
                if (displayText === '') {
                    setIsDeleting(false);
                    setTextIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, isDeleting ? 50 : 150);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, textIndex]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float top-20 -left-20"></div>
                <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float bottom-20 -right-20" style={{ animationDelay: '3s' }}></div>
            </div>

            <motion.div
                className="section-container text-center relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="space-y-8">
                    <motion.div variants={itemVariants}>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                            Hi, I'm <span className="gradient-text">Shivam Raj</span>
                        </h1>
                    </motion.div>

                    <motion.div variants={itemVariants} className="h-12 sm:h-16">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-blue-400">
                            {displayText}
                            <span className="animate-pulse ml-1">|</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
                    >
                        Aspiring Full-Stack Developer specializing in building scalable and high-performance web applications.
                        Proficient in React.js, Node.js, Express.js, and Firebase, with hands-on experience across the full development lifecycle.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center pt-8">
                        <motion.a
                            href="#contact"
                            className="btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get In Touch
                        </motion.a>
                        <motion.a
                            href="#projects"
                            className="btn-secondary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Projects
                        </motion.a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex gap-8 justify-center pt-8">
                        <motion.a
                            href="mailto:shivanraj30032003@gmail.com"
                            className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
                            whileHover={{ y: -5, color: '#60a5fa' }}
                            aria-label="Email"
                        >
                            <FaEnvelope className="w-8 h-8" />
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/in/shivam-raj-a00514285/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
                            whileHover={{ y: -5, color: '#60a5fa' }}
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin className="w-8 h-8" />
                        </motion.a>
                        <motion.a
                            href="https://github.com/shivanraj"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
                            whileHover={{ y: -5, color: '#60a5fa' }}
                            aria-label="GitHub"
                        >
                            <FaGithub className="w-8 h-8" />
                        </motion.a>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
