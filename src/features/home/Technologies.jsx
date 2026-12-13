import { technologies } from '../../data/site';

export default function Technologies() {
  return (
    <section className="section" aria-labelledby="tech-title">
      <div className="wrap">
        <h2 id="tech-title" className="heading mb-8">What I work with</h2>
        <dl>
          {technologies.map((group) => (
            <div key={group.title} className="entry py-5">
              <dt className="meta">{group.title}</dt>
              <dd className="font-display text-xl text-text-secondary">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
