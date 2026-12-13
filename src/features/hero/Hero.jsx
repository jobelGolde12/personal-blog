import { Link } from 'react-router-dom';
import { site } from '../../data/site';

export default function Hero() {
  return (
    <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[7fr_5fr] md:gap-16 md:py-20">
      <div className="min-w-0">
        <p className="meta mb-5">
          <span>Sorsogon, Philippines</span>
          <span>Open to opportunities</span>
        </p>
        <h1 className="display">I’m Jobel. I build web applications and write down what I learn.</h1>
        <p className="lead mt-6">
          IT graduate from Sorsogon State University – Bulan Campus, working with React,
          Vue.js, Laravel and Next.js.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/blog" className="btn btn-primary">
            Read the writing
          </Link>
          <Link to="/projects" className="btn btn-quiet">
            See projects
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="link link-block">
            GitHub
          </a>
          <a href={`mailto:${site.email}`} className="link link-block">
            Email
          </a>
        </div>
      </div>

      <figure className="w-full max-w-sm justify-self-center md:justify-self-end">
        <img
          src="/images/me.jpg"
          alt="Portrait of Jobel V. Golde"
          width="400"
          height="500"
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-lg object-cover"
        />
        <figcaption className="meta mt-3">
          <span>{site.name}</span>
          <span>IT graduate, web developer</span>
        </figcaption>
      </figure>
    </section>
  );
}
