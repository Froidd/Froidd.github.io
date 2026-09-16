import React, { useState, useEffect } from 'react';
import { PROJECTS, YOUTUBE_VIDEO_ID } from '../../data/projects';
import { useLang } from '../../i18n/context';
import SectionHeader from '../UI/SectionHeader';
import ProjectCard from '../UI/ProjectCard';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

function formatViews(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace('.0', '') + 'K';
  return n.toString();
}

const ProjectsSection = () => {
  const { t, pick } = useLang();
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

  // Resolve link labels to the active language, appending the view count where requested.
  const projects = PROJECTS.map((p) => ({
    ...p,
    links: p.links.map((l) => ({
      ...l,
      label: l.showViews && views
        ? `${pick(l.label)} · ${formatViews(views)} ${t.projects.views}`
        : pick(l.label),
    })),
  }));

  return (
    <section id="proyectos" className="container">
      <div className="section">
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
