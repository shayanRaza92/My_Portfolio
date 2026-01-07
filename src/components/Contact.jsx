import { motion } from 'framer-motion';
import { personalInfo } from '../data';

function Contact() {
    return (
        <section id="contact" className="section container" style={{ textAlign: 'center', marginBottom: '100px' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: '20px' }}>05. What's Next?</p>
                <h2 style={{ fontSize: '50px', marginBottom: '30px' }}>Get In Touch</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto 50px auto' }}>
                    I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                    <a href={`mailto:${personalInfo.email}`} className="btn" style={{ fontSize: '16px', padding: '15px 30px' }}>Say Hello</a>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <p style={{ color: 'var(--text-primary)', marginBottom: 0, fontFamily: 'var(--font-mono)' }}>{personalInfo.email}</p>
                        <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{ fontSize: '13px', color: 'var(--accent)' }}
                        >
                            Open in Gmail
                        </a>
                    </div>
                </div>

                <div style={{ marginTop: '100px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                    <p>Designed & Built by {personalInfo.name}</p>
                </div>
            </motion.div>
        </section>
    );
}

export default Contact;
