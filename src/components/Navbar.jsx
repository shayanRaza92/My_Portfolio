import { motion } from 'framer-motion';

import resumePdf from '../assets/resume.pdf';

function Navbar() {
    const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

    return (
        <nav style={{
            display: 'flex',
            gap: '30px',
            alignItems: 'center'
        }}>
            {links.map((link, i) => (
                <motion.div
                    key={link}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * i }}
                >
                    <a href={`#${link.toLowerCase()}`}
                        style={{
                            color: 'var(--text-primary)',
                            fontSize: '13px',
                            fontFamily: 'var(--font-mono)'
                        }}
                        onMouseOver={(e) => e.target.style.color = 'var(--accent)'}
                        onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}
                    >
                        <span style={{ color: 'var(--accent)', marginRight: '5px' }}>0{i + 1}.</span>
                        {link}
                    </a>
                </motion.div>
            ))}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
            >
                <a href={resumePdf} className="btn" target="_blank" rel="noreferrer">Resume</a>
            </motion.div>
        </nav>
    );
}

export default Navbar;
