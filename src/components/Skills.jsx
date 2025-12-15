import { motion } from 'framer-motion';
import { FaCode, FaReact, FaDatabase, FaTools } from 'react-icons/fa';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Languages',
            skills: ['JavaScript', 'Java'],
            icon: <FaCode />
        },
        {
            title: 'Frameworks & Libraries',
            skills: ['HTML', 'CSS', 'Tailwind CSS', 'React.js', 'Node.js'],
            icon: <FaReact />
        },
        {
            title: 'Databases',
            skills: ['MongoDB'],
            icon: <FaDatabase />
        },
        {
            title: 'Tools & Platforms',
            skills: ['GitHub', 'VS Code'],
            icon: <FaTools />
        }
    ];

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
        <section id="skills" className="section-container">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-title"
            >
                Skills & Technologies
            </motion.h2>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            >
                {skillCategories.map((category, idx) => (
                    <motion.div
                        key={idx}
                        variants={itemVariants}
                        className="card glass group hover:-translate-y-2"
                    >
                        <div className="text-4xl mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300">
                            {category.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-slate-200 mb-4">
                            {category.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {category.skills.map((skill, skillIdx) => (
                                <span
                                    key={skillIdx}
                                    className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-300 group-hover:border-blue-500/40 transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
