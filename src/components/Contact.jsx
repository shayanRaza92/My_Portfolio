import { motion } from 'framer-motion';
import { personalInfo } from '../data';

function Contact() {
    return (
        <section id="contact" className="section container" style={{ textAlign: 'center', marginBottom: '100px', maxWidth: '600px' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <p className="text-accent" style={{ fontFamily: 'var(--font-mono)', marginBottom: '20px' }}>05. What's Next?</p>
                <h2 style={{ fontSize: 'clamp(40px, 5vw, 60px)', marginBottom: '30px', color: 'var(--white)' }}>Get In Touch</h2>
                <p style={{ margin: '0 auto 50px auto', color: 'var(--text-secondary)' }}>
                    I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                    <a href={`mailto:${personalInfo.email}`} className="btn" style={{ fontSize: '16px', padding: '15px 30px', marginTop: '0' }}>Say Hello</a>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                        <p style={{ color: 'var(--text-primary)', marginBottom: 0, fontFamily: 'var(--font-mono)' }}>{personalInfo.email}</p>
                        <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-accent"
                            style={{ fontSize: '13px' }}
                        >
                            Open in Gmail
                        </a>
                    </div>
                </div>

                <div style={{ marginTop: '100px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
                        {/* Social links could actally go here if they were in data.js, but keeping it simple as per original */}
                    </div>
                    <p>Designed & Built by {personalInfo.name}</p>
                </div>
            </motion.div>
        </section>
    );
}

export default Contact;
