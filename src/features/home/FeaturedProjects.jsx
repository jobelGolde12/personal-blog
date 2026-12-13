import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';

export default function FeaturedProjects() {
  return (
    <section className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-title" className="heading">Selected projects</h2>
          <Link to="/projects" className="link link-block">
            All projects
          </Link>
        </div>
        <ul>
          {projects.slice(0, 3).map((project) => (
            <li key={project.title} className="entry">
              <p className="meta">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </p>
              <div className="min-w-0">
                <h3 className="entry-title">{project.title}</h3>
                <p className="mt-2 max-w-2xl text-text-secondary">{project.summary}</p>
                <div className="flex flex-wrap gap-x-6">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="link link-block">
                    {project.repo ? 'Source on GitHub' : 'GitHub profile'}
                  </a>
                  {project.post && (
                    <Link to={`/blog/${project.post}`} className="link link-block">
                      Read the write-up
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
