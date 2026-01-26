import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import resumePdf from '../assets/resume.pdf';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

    const toggleMenu = () => setIsOpen(!isOpen);

    const navVariants = {
        hidden: { y: -100, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
    };

    const menuVariants = {
        closed: { x: '100%', transition: { type: 'spring', stiffness: 400, damping: 40 } },
        open: { x: 0, transition: { type: 'spring', stiffness: 400, damping: 40 } }
    };

    return (
        <motion.header
            className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'glass h-[70px]' : 'h-[100px] bg-transparent'}`}
            variants={navVariants}
            initial="hidden"
            animate="visible"
            style={{
                height: scrolled ? 'var(--nav-scroll-height)' : 'var(--nav-height)',
                padding: '0 40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'fixed',
                width: '100%',
                top: 0,
                zIndex: 100,
                background: scrolled ? 'var(--glass)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                boxShadow: scrolled ? '0 10px 30px -10px rgba(2,12,27,0.7)' : 'none',
                transition: 'var(--transition)'
            }}
        >
            <div className="logo">
                <a href="#" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 'bold', border: '2px solid var(--accent)', padding: '5px 10px', borderRadius: '4px', textDecoration: 'none' }}>SR</a>
            </div>


            <nav className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                <style>{`
          @media (max-width: 768px) {
            .desktop-menu { display: none !important; }
            .mobile-toggle { display: block !important; }
          }
          .mobile-toggle { display: none; }
        `}</style>

                {links.map((link, i) => (
                    <motion.div
                        key={link}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 * i }}
                    >
                        <a href={`#${link.toLowerCase()}`} className="nav-link" style={{ color: 'var(--text-primary)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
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
                    <a href={resumePdf} className="btn" target="_blank" rel="noreferrer" style={{ marginTop: 0, padding: '10px 20px' }}>Resume</a>
                </motion.div>
            </nav>


            <div className="mobile-toggle" onClick={toggleMenu} style={{ cursor: 'pointer', zIndex: 110, position: 'relative' }}>
                {isOpen ? <X size={32} color="var(--accent)" /> : <Menu size={32} color="var(--accent)" />}
            </div>


            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '75%',
                            maxWidth: '300px',
                            height: '100vh',
                            background: 'var(--bg-secondary)',
                            boxShadow: '-10px 0px 30px -15px rgba(2,12,27,0.7)',
                            zIndex: 100,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '50px'
                        }}
                    >
                        <ul style={{ listStyle: 'none', width: '100%', textAlign: 'center' }}>
                            {links.map((link, i) => (
                                <li key={link} style={{ marginBottom: '20px' }}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        onClick={() => setIsOpen(false)}
                                        style={{
                                            color: 'var(--text-primary)',
                                            fontSize: '18px',
                                            fontFamily: 'var(--font-mono)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <span style={{ color: 'var(--accent)', marginBottom: '5px', fontSize: '14px' }}>0{i + 1}.</span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a href={resumePdf} className="btn" target="_blank" rel="noreferrer" style={{ marginTop: '20px' }}>Resume</a>
                    </motion.div>
                )}
            </AnimatePresence>


            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100vh',
                        background: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 90
                    }}
                />
            )}
        </motion.header>
    );
}

export default Navbar;
