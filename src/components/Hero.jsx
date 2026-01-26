import { motion } from 'framer-motion';
import { personalInfo } from '../data';

function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut'
            }
        },
    };

    return (
        <section
            className="section container"
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: '0'
            }}
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={itemVariants}>
                    <span className="text-accent" style={{ fontSize: '16px', display: 'block', marginBottom: '20px' }}>
                        Hi, my name is
                    </span>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <h1 style={{ color: 'var(--white)' }}>{personalInfo.name}.</h1>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <h2 style={{ color: 'var(--text-secondary)' }}>I build things for the web & hardware.</h2>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <p style={{ marginTop: '20px', maxWidth: '540px' }}>
                        {personalInfo.bio}
                    </p>
                </motion.div>

                <motion.div variants={itemVariants} style={{ marginTop: '50px' }}>
                    <a href="#projects" className="btn">Check out my projects!</a>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default Hero;
