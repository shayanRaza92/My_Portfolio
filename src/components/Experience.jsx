import { motion } from 'framer-motion';
import { experience, education } from '../data';

function Experience() {
    return (
        <section id="experience" className="section container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '24px', marginRight: '10px' }}>02.</span>
                    Where I've Worked
                    <span style={{ height: '1px', background: 'var(--bg-secondary)', width: '300px', marginLeft: '20px', display: 'block' }}></span>
                </h2>

                <div style={{ marginTop: '50px' }}>
                    {experience.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{ marginBottom: '40px', borderLeft: '2px solid var(--bg-secondary)', paddingLeft: '20px', position: 'relative' }}
                        >
                            <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent)' }}></div>
                            <h3 style={{ marginBottom: '5px' }}>{job.role} <span style={{ color: 'var(--accent)' }}>@ {job.company}</span></h3>
                            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '20px' }}>{job.period} | {job.location}</p>
                            <ul style={{ listStyle: 'none' }}>
                                {job.points.map((point, j) => (
                                    <li key={j} style={{ marginBottom: '10px', display: 'flex' }}>
                                        <span style={{ color: 'var(--accent)', marginRight: '10px' }}>▹</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <h2 style={{ display: 'flex', alignItems: 'center', marginTop: '80px' }}>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '24px', marginRight: '10px' }}>02b.</span>
                    Education
                    <span style={{ height: '1px', background: 'var(--bg-secondary)', width: '300px', marginLeft: '20px', display: 'block' }}></span>
                </h2>
                <div style={{ marginTop: '30px' }}>
                    {education.map((edu, i) => (
                        <div key={i} style={{ marginBottom: '30px' }}>
                            <h3 style={{ marginBottom: '5px' }}>{edu.school}</h3>
                            <p style={{ color: 'var(--text-primary)', marginBottom: '5px' }}>{edu.degree} {edu.gpa && <span>(GPA: {edu.gpa})</span>}</p>
                            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '10px' }}>{edu.period} | {edu.location}</p>
                            {edu.highlights.length > 0 && (
                                <ul style={{ listStyle: 'none' }}>
                                    {edu.highlights.map((h, k) => (
                                        <li key={k} style={{ marginBottom: '5px', display: 'flex', fontSize: '14px' }}>
                                            <span style={{ color: 'var(--accent)', marginRight: '10px' }}>▹</span>
                                            {h}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

export default Experience;
