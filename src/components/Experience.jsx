import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCaretRight } from 'react-icons/fa';

const Experience = () => {
    const experiences = [
        {
            title: 'Web Developer Intern',
            company: 'Urgent It Solution',
            location: 'Remote',
            period: 'Feb 2025 – Sep 2025',
            achievements: [
                'Worked on existing web application for Spark Tech Solutions, a live website promoting IT and marketing related services.',
                'Built responsive front-end interfaces, ensuring a seamless user experience and reliable site performance.'
            ]
        },
        {
            title: 'Web Dev Intern',
            company: 'CodSoft',
            location: 'Remote',
            period: 'June 2024 – July 2024',
            achievements: [
                'Developed responsive landing pages, tribute pages, and interactive calculator applications',
                'Designed ensuring clean UI design and smooth user experience'
            ]
        }
    ];

    return (
        <section id="experience" className="section-container">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-title"
            >
                Work Experience
            </motion.h2>

            <div className="max-w-4xl mx-auto space-y-6">
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.01 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="card glass relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-500"></div>

                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                                    <FaBriefcase className="text-blue-400 text-lg" />
                                    {exp.title}
                                </h3>
                                <p className="text-lg text-blue-400 font-semibold mt-1">
                                    {exp.company}
                                </p>
                            </div>
                            <div className="text-slate-400 text-sm sm:text-right mt-2 sm:mt-0 space-y-1">
                                <p className="flex items-center sm:justify-end gap-2">
                                    <FaCalendarAlt className="text-blue-500/70" /> {exp.period}
                                </p>
                                <p className="flex items-center sm:justify-end gap-2">
                                    <FaMapMarkerAlt className="text-blue-500/70" /> {exp.location}
                                </p>
                            </div>
                        </div>

                        <ul className="space-y-3">
                            {exp.achievements.map((achievement, achIdx) => (
                                <li
                                    key={achIdx}
                                    className="flex items-start gap-3 text-slate-300"
                                >
                                    <FaCaretRight className="text-blue-400 mt-1 flex-shrink-0" />
                                    <span>{achievement}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;

