import { motion } from 'framer-motion';
import { skills } from '../data';

function Skills() {
    return (
        <section id="skills" className="section container" style={{ maxWidth: '900px' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 style={{ display: 'flex', alignItems: 'center', marginBottom: '40px', justifyContent: 'center' }}>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '24px', marginRight: '10px' }}>04.</span>
                    Technical Skills
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
                    {Object.entries(skills).map(([category, items], i) => (
                        <div key={i}>
                            <h3 style={{ fontSize: '18px', color: 'var(--accent)', marginBottom: '15px', fontFamily: 'var(--font-mono)' }}>{category}</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {items.map((skill, k) => (
                                    <li key={k} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        marginBottom: '10px',
                                        color: 'var(--text-secondary)',
                                        fontSize: '14px'
                                    }}>
                                        <span style={{ color: 'var(--accent)', marginRight: '10px', fontSize: '12px' }}>▹</span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

export default Skills;
