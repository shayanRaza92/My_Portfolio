import { motion } from 'framer-motion';
import { projects } from '../data';
import { Folder, Github, ExternalLink } from 'lucide-react';

function Projects() {
    return (
        <section id="projects" className="section container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
                    <span className="text-accent" style={{ fontSize: '24px', marginRight: '10px' }}>03.</span>
                    Some Things I've Built
                    <span style={{ height: '1px', background: 'var(--bg-tertiary)', flex: 1, marginLeft: '20px', display: 'block', maxWidth: '300px' }}></span>
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -7 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                background: 'var(--bg-tertiary)',
                                padding: '30px 25px',
                                borderRadius: '4px',
                                transition: 'var(--transition)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                <Folder size={40} color="var(--accent)" />
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}><Github size={20} /></a>
                                    <a href={project.link || "#"} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}><ExternalLink size={20} /></a>
                                </div>
                            </div>

                            <h3 style={{ marginBottom: '10px', fontSize: '22px' }}>{project.title}</h3>

                            <div style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '20px' }}>
                                <ul style={{ listStyle: 'none' }}>
                                    {(project.description ? [project.description] : project.points.slice(0, 3)).map((point, k) => (
                                        <li key={k} style={{ marginBottom: '8px' }}>{point}</li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ marginTop: 'auto' }}>
                                <ul style={{ display: 'flex', flexWrap: 'wrap', listStyle: 'none', gap: '15px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                                    {project.tech.map((tech, t) => (
                                        <li key={t}>{tech}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

export default Projects;
