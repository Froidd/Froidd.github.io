import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { stagger, staggerItem, viewportOnce } from '../../styles/animations';
import { PROJECTS, YOUTUBE_VIDEO_ID } from '../../data/projects';
import SectionHeader from '../UI/SectionHeader';
import ProjectCard from '../UI/ProjectCard';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

function formatViews(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace('.0', '') + 'K';
  return n.toString();
}

const ProjectsSection = () => {
  const [views, setViews] = useState(null);

  useEffect(() => {
    if (!API_KEY) return;
    fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${YOUTUBE_VIDEO_ID}&key=${API_KEY}`)
      .then((r) => r.json())
      .then((data) => {
        const count = data?.items?.[0]?.statistics?.viewCount;
        if (count) setViews(Number(count));
      })
      .catch(() => {}); // falla silenciosamente, el enlace queda sin visitas
  }, []);

  const projects = PROJECTS.map((p) => ({
    ...p,
    links: p.links.map((l) =>
      l.showViews && views ? { ...l, label: `${l.label} · ${formatViews(views)} visitas` } : l
    ),
  }));

  return (
    <section id="proyectos" className="container">
      <div className="section">
        <SectionHeader
          eyebrow="Proyectos"
          title="Trabajo seleccionado."
          subtitle="Proyectos publicados y personales desarrollados con Unreal Engine."
        />

        <motion.div
          className="projects-grid"
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
