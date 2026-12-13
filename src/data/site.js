export const site = {
  name: 'Jobel V. Golde',
  email: 'jobelgolde43@gmail.com',
  phone: '09930543293',
  phoneHref: 'tel:+639930543293',
  github: 'https://github.com/jobelGolde12',
};

// TODO: add public/resume-jobel-golde.pdf, then set this to '/resume-jobel-golde.pdf'.
export const RESUME_URL = null;

export const navItems = [
  { to: '/blog', label: 'Writing' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const socials = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jobel-golde-6a8822411/' },
  { label: 'Facebook', href: 'https://www.facebook.com/jobelGolde' },
  { label: 'Instagram', href: 'https://www.instagram.com/jobelgolde/' },
  { label: 'Phone', href: site.phoneHref },
];

export const technologies = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'C++'] },
  { title: 'Frontend', items: ['React', 'Vue.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend and data', items: ['Laravel', 'Node.js', 'MySQL', 'REST APIs'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'XAMPP'] },
];