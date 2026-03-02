import ProjectCard from '@components/projects/ProjectCard';
import BaseLayout from '@components/base/base-layout/BaseLayout';
import { projects } from '@data/projects';
import './Projects.css';

const Projects = () => {
  return (
    <BaseLayout>
      <div className="projects-page">
        <h1>Projects</h1>
        <p className="projects-description">
          Things I'm currently working on and building. Check out the demos and feel free to explore the code.
        </p>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};

export default Projects;
