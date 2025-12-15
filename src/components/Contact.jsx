import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="section-container">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-title"
            >
                Get In Touch
            </motion.h2>

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="card glass text-center"
                >
                    <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                        I'm currently looking for new opportunities and my inbox is always open.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="space-y-8">
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <motion.a
                                href="mailto:shivanraj30032003@gmail.com"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                <FaEnvelope />
                                Send Email
                            </motion.a>

                            <motion.a
                                href="tel:7667649610"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                <FaPhone />
                                Call Me
                            </motion.a>
                        </div>

                        <div className="pt-8 border-t border-slate-700/50">
                            <p className="text-slate-400 mb-6">Or find me on</p>
                            <div className="flex gap-8 justify-center">
                                <motion.a
                                    href="https://linkedin.com/in/shivam-raj-a00514285/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-blue-400 transition-colors"
                                    whileHover={{ y: -5, scale: 1.1, color: '#0077b5' }}
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedin className="w-8 h-8" />
                                </motion.a>
                                <motion.a
                                    href="https://github.com/ShivamRaj003"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-blue-400 transition-colors"
                                    whileHover={{ y: -5, scale: 1.1, color: '#333' }}
                                    aria-label="GitHub"
                                >
                                    <FaGithub className="w-8 h-8" />
                                </motion.a>
                            </div>
                        </div>

                        <div className="pt-4 text-sm text-slate-500 flex items-center justify-center gap-2">
                            <FaMapMarkerAlt className="text-blue-500/50" /> Dehradun, India
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;

