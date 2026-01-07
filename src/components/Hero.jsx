import { motion } from 'framer-motion';
import { personalInfo } from '../data';

function Hero() {
    return (
        <section className="section container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '16px' }}>Hi, my name is</span>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <h1 style={{ marginTop: '20px', color: 'var(--text-primary)' }}>{personalInfo.name}.</h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <h2 style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>I build things for the web & hardware.</h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <p style={{ marginTop: '20px', maxWidth: '540px' }}>
                    {personalInfo.bio}
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                style={{ marginTop: '50px' }}
            >
                <a href="#projects" className="btn">Check out my projects!</a>
            </motion.div>
        </section>
    );
}

export default Hero;
