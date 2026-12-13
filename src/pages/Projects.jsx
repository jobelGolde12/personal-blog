import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { projects } from '../data/projects';
import { site } from '../data/site';

function List({ title, items }) {
  return (
    <div>
      <h3 className="mb-2 text-lg">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-text-secondary marker:text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <SEO
        title="Projects"
        description="Projects by Jobel V. Golde built with React Native, Next.js, Laravel and Vue.js: the problem, the approach and what was learned."
        canonical="https://jobelgolde.com/projects"
      />
      <PageHeader title="Projects" lead="What each one was for, how I built it and what I learned.">
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="link link-block mt-4">
          GitHub profile
        </a>
      </PageHeader>

      <div className="wrap pb-20">
        {projects.map((project) => (
          <article key={project.title} className="entry py-12">
            <p className="meta">
              <span className="text-text-secondary">{project.role}</span>
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </p>
            <div className="min-w-0 max-w-3xl">
              <h2 className="heading">{project.title}</h2>
              <p className="lead mt-2">{project.tagline}</p>
              <h3 className="mb-2 mt-8 text-lg">Problem</h3>
              <p className="text-text-secondary">{project.problem}</p>
              <h3 className="mb-2 mt-6 text-lg">Approach</h3>
              <p className="text-text-secondary">{project.approach}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <List title="Challenges" items={project.challenges} />
                <List title="Outcomes" items={project.outcomes} />
              </div>
              <h3 className="mb-2 mt-8 text-lg">What I learned</h3>
              <p className="border-l-2 border-accent pl-4 font-display text-lg text-text">{project.learned}</p>
              <div className="mt-4 flex flex-wrap gap-x-6">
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
          </article>
        ))}
      </div>
    </>
  );
}
