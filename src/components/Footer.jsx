import { Link } from 'react-router-dom';
import { navItems, RESUME_URL, site, socials } from '../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-2 max-w-xs text-sm text-text-secondary">
            IT graduate and web developer from Sorsogon, Philippines
          </p>
          <a href={`mailto:${site.email}`} className="link link-block mt-3 break-all">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-block text-text-secondary hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            {RESUME_URL && (
              <li>
                <a href={RESUME_URL} className="link-block text-text-secondary hover:text-accent">
                  Resume (PDF)
                </a>
              </li>
            )}
          </ul>
        </nav>

        <ul aria-label="Elsewhere">
          {socials
            .filter((social) => social.label !== 'Email')
            .map((social) => {
              const external = social.href.startsWith('http');
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="link-block text-text-secondary hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              );
            })}
        </ul>
      </div>
      <p className="meta wrap pb-8">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
