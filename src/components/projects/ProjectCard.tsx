import Card from '@components/base/card/Card';
import Button from '@components/base/button/Button';
import type { Project } from '@types';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card>
      <article className="project-card">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-technologies">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {project.demoUrl && (
            <Button href={project.demoUrl} variant="primary">
              View Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button href={project.githubUrl} variant="secondary">
              GitHub
            </Button>
          )}
        </div>
      </article>
    </Card>
  );
};

export default ProjectCard;
