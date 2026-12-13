import { Link } from 'react-router-dom';
import AboutProjects from '../components/about/AboutProjects';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../utils/cn';
import PageHeader from '../components/PageHeader';
import PhotoStrip from '../components/PhotoStrip';
import SEO from '../components/SEO';
import journeyImage from '../assets/images/web/journey.webp';
import outingPoster from '../assets/images/web/outing-poster.jpg';
import outingVideo from '../assets/videos/outing_video.mp4';

const toPhotos = (files, label) =>
  Object.keys(files)
    .sort()
    .map((path, i) => ({ src: files[path], alt: `${label} ${i + 1}` }));

const internshipPhotos = toPhotos(
  import.meta.glob('../assets/images/web/internship-*.webp', { eager: true, import: 'default' }),
  'Internship photo',
);
const galleryPhotos = toPhotos(
  import.meta.glob('../assets/images/web/gallery-*.webp', { eager: true, import: 'default' }),
  'Personal photo',
);

const sections = [
  ['journey', 'My journey'],
  ['expertise', 'Technical expertise'],
  ['projects', 'Academic projects'],
  ['internship', 'Internship'],
  ['strengths', 'Strengths'],
  ['interests', 'Interests'],
  ['frames', 'Captured frames'],
  ['career', 'Career objectives'],
];
const sectionIds = sections.map(([id]) => id);

function Section({ id, children }) {
  const title = sections.find(([key]) => key === id)[1];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border pt-10">
      <h2 id={`${id}-title`} className="heading mb-6">{title}</h2>
      {children}
    </section>
  );
}

const aboutContent = {
  intro: (
    <>
      <p>
        Technology has always been more than a field of study for me—it is a platform for innovation, problem-solving, and continuous learning. My name is <strong>Jobel V. Golde</strong>, and I hold a <strong>Bachelor of Science in Information Technology (BSIT)</strong> from <a
  href="https://www.facebook.com/SorSUBulan"
  target="_blank"
  rel="noopener noreferrer"
  className="text-accent hover:text-[#e6c98a] transition-colors duration-300 font-semibold focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
>
  Sorsogon State University – Bulan Campus
</a>.
      </p>
      <p>
        Throughout my academic journey and hands-on experience, I developed a strong foundation in <span className="linkable-text">software development</span>, <span className="linkable-text">web technologies</span>, <span className="linkable-text">database management</span>, <span className="linkable-text">networking</span>, and <span className="linkable-text">IT support</span>. I enjoy transforming ideas into practical digital solutions that improve efficiency, simplify processes, and deliver meaningful value to users.
      </p>
      <p>
        I believe technology is not simply about writing code. It is about understanding challenges, designing effective solutions, and creating systems that positively impact individuals and organizations. This philosophy continues to guide my professional growth as I pursue opportunities in the ever-evolving field of Information Technology.
      </p>
    </>
  ),
  journeyIntro: (
    <>
      <p>
        My interest in technology began with a simple curiosity about how websites, applications, and computer systems worked behind the scenes. That curiosity eventually grew into a passion for designing, developing, and maintaining software solutions.
      </p>
      <p>During my university years, I studied core areas of Information Technology, including:</p>
      <ul>
        <li><span className="linkable-text">Software Development</span></li>
        <li><span className="linkable-text">Web Development</span></li>
        <li><span className="linkable-text">Database Management</span></li>
        <li><span className="linkable-text">Computer Networking</span></li>
        <li><span className="linkable-text">System Analysis and Design</span></li>
        <li>Information Systems</li>
        <li><span className="linkable-text">Software Engineering</span></li>
      </ul>
    </>
  ),
  journeyClosing: (
    <>
      <p>
        Each project and academic challenge strengthened not only my technical abilities but also my analytical thinking, problem-solving skills, communication, and teamwork.
      </p>
      <p>
        I came to understand that successful software development extends beyond programming. It requires careful planning, collaboration, testing, documentation, and continuous improvement to create reliable and user-centered solutions.
      </p>
    </>
  ),
  strengths: (
    <>
      <p>In addition to my technical skills, I value the professional qualities that contribute to successful collaboration and continuous improvement.</p>
      <p>My strengths include:</p>
      <ul>
        <li>Problem-solving and analytical thinking</li>
        <li>Continuous learning and adaptability</li>
        <li>Attention to detail</li>
        <li>Effective communication</li>
        <li>Team collaboration</li>
        <li>Time management</li>
        <li>Professional responsibility</li>
        <li>Critical thinking</li>
        <li>Strong work ethic</li>
      </ul>
      <p>
        I enjoy learning new technologies and embracing challenges that allow me to grow both personally and professionally.
      </p>
    </>
  ),
  technicalExpertise: (
    <>
      <div className="space-y-8">
        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Programming Languages</h3>
          <p>
            I have built experience with a variety of programming languages, frameworks, databases, and development tools used in modern software development.
          </p>
          <ul>
            <li><span className="linkable-text">JavaScript</span></li>
            <li><span className="linkable-text">PHP</span></li>
            <li><span className="linkable-text">Java</span></li>
            <li><span className="linkable-text">C++</span></li>
          </ul>
          <p className="text-text-secondary mt-4">
            These languages have enabled me to build applications across different environments while strengthening my understanding of programming principles and software architecture.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Web Development</h3>
          <p>
            Web development is my primary area of interest. I enjoy building responsive, scalable, and user-friendly applications that combine intuitive interfaces with efficient backend functionality.
          </p>
          <p>Technologies I work with include:</p>
          <ul>
            <li><span className="linkable-text">HTML5</span></li>
            <li><span className="linkable-text">CSS3</span></li>
            <li><span className="linkable-text">Tailwind CSS</span></li>
            <li><span className="linkable-text">Bootstrap</span></li>
            <li><span className="linkable-text">Laravel</span></li>
            <li><span className="linkable-text">React.js</span></li>
            <li><span className="linkable-text">Vue.js</span></li>
            <li><span className="linkable-text">Inertia.js</span></li>
          </ul>
          <p className="text-text-secondary mt-4">
            My experience covers both frontend and backend development, allowing me to build complete web applications from concept to deployment.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Database Management</h3>
          <p>I have experience designing and managing relational databases using:</p>
          <ul>
            <li><span className="linkable-text">MySQL</span></li>
            <li>phpMyAdmin</li>
          </ul>
          <p className="text-text-secondary mt-4">
            My database experience includes schema design, query optimization, data management, and integration with web applications.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Development Tools</h3>
          <p>My development workflow regularly involves:</p>
          <ul>
            <li><span className="linkable-text">Visual Studio Code</span></li>
            <li><span className="linkable-text">Git</span></li>
            <li><span className="linkable-text">GitHub</span></li>
            <li><span className="linkable-text">Postman</span></li>
            <li><span className="linkable-text">XAMPP</span></li>
            <li><span className="linkable-text">Figma</span></li>
          </ul>
          <p className="text-text-secondary mt-4">
            These tools support efficient development, version control, API testing, interface design, and collaborative software development.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Additional Technical Skills</h3>
          <p>Beyond programming, I have practical knowledge in:</p>
          <ul>
            <li><span className="linkable-text">REST API Development and Integration</span></li>
            <li>CRUD Application Development</li>
            <li><span className="linkable-text">Authentication and Authorization</span></li>
            <li>JSON Data Handling</li>
            <li><span className="linkable-text">Version Control using Git</span></li>
            <li>Responsive Web Design</li>
            <li>Debugging and Troubleshooting</li>
            <li><span className="linkable-text">Linux Fundamentals</span></li>
            <li>Basic LAN/WAN Networking</li>
            <li>IP Addressing</li>
            <li><span className="linkable-text">Wireshark</span></li>
            <li>Basic UI/UX Design Principles</li>
            <li>AI-assisted Software Development</li>
            <li>Technical Documentation</li>
          </ul>
          <p className="text-text-secondary mt-4">
            I continuously expand my knowledge by exploring new technologies, development practices, and industry trends.
          </p>
        </div>
      </div>
    </>
  ),
  projects: (
    <>
      <div className="space-y-8">
        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Bulan Lost and Found System</h3>
          <p>
            A web-based platform designed to help manage lost-and-found items within the community. The system focused on efficient record management, user interaction, and secure information handling.
          </p>
          <p><strong>Technologies:</strong> <span className="linkable-text">Laravel</span>, <span className="linkable-text">Vue.js</span>, <span className="linkable-text">Inertia.js</span>, <span className="linkable-text">Bootstrap</span>, <span className="linkable-text">MySQL</span></p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">DUGTONG (Dugo Ko, Tulong Ko)</h3>
          <p>
            A Blood Donor Profiling and Management System developed to help organize donor information and streamline blood donation management for the Province of Sorsogon.
          </p>
          <p>
            This project emphasized <span className="linkable-text">database management</span>, user accessibility, and efficient record keeping.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-text mb-4">Personal Portfolio and Web Applications</h3>
          <p>
            I have also developed personal and academic web applications to strengthen my experience with modern web technologies, responsive design, API integration, and frontend development using <span className="linkable-text">React.js</span> and <span className="linkable-text">Laravel</span>.
          </p>
          <p>
            These projects allowed me to apply best practices in software architecture, database integration, debugging, testing, and user experience design.
          </p>
        </div>
      </div>
    </>
  ),
  internship: (
    <>
      <p>
        My internship provided valuable industry exposure where I was able to apply classroom knowledge in a professional environment while supporting daily institutional operations.
      </p>
      <p>During my internship, I contributed to several technical and administrative initiatives, including:</p>
      <ul>
        <li>Developed an internal <strong>Account Code System</strong> using <span className="linkable-text">Next.js</span>, <span className="linkable-text">Tailwind CSS</span>, and <span className="linkable-text">Turso</span> to manage accounting categories for various school transactions.</li>
        <li>Assisted in organizing and managing digital student records, including SF10 documentation.</li>
        <li>Provided technical assistance and supported office operations involving information management.</li>
        <li>Designed digital materials and promotional content for institutional events, including graduation and alumni activities.</li>
        <li>Collaborated with staff to improve workflow efficiency through digital solutions.</li>
      </ul>
      <p>
        These experiences strengthened my technical competence while reinforcing the importance of communication, professionalism, adaptability, and delivering quality work within deadlines.
      </p>
    </>
  ),
  interests: (
    <>
      <p>
        Outside of work and academics, I enjoy activities that encourage creativity and lifelong learning.
      </p>
      <p>
        <strong>Coding</strong> is both my profession and one of my favorite hobbies. I enjoy exploring new frameworks, experimenting with emerging technologies, and building personal projects that expand my skills.
      </p>
      <p>
        I also enjoy <strong>playing the guitar</strong>, which provides a creative balance and allows me to relax while developing patience, discipline, and creativity.
      </p>
    </>
  ),
  career: (
    <>
      <p>
        My goal is to establish a successful career in Information Technology by contributing to organizations that embrace innovation, collaboration, and continuous improvement.
      </p>
      <p>I am particularly interested in opportunities involving:</p>
      <ul>
        <li><span className="linkable-text">Software Development</span></li>
        <li><span className="linkable-text">Web Development</span></li>
        <li>IT Support</li>
        <li>Technical Support</li>
        <li><span className="linkable-text">System Administration</span></li>
        <li>Business Systems</li>
        <li>Information Systems</li>
        <li>Office and Technology Operations</li>
      </ul>
      <p>
        As technology continues to evolve, I remain committed to expanding my expertise in modern software development, cloud technologies, artificial intelligence, and emerging digital solutions.
      </p>
      <p>
        I aspire to become a versatile IT professional capable of delivering practical, scalable, and impactful solutions across different industries.
      </p>
    </>
  ),
};

export default function About() {
  const [activeId, selectSection] = useActiveSection(sectionIds);

  return (
    <>
      <SEO
        title="About Me"
        description="Jobel V. Golde — IT graduate and web developer: background, technical skills, internship experience and goals."
        canonical="https://jobelgolde.com/about"
      />
      <PageHeader title="About me" lead="My journey, what I work with and what I’m working toward." />

      <div className="wrap grid gap-12 pb-20 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24">
            {sections.map(([id, title]) => (
              <li key={id}>
                <Link
                  to={`#${id}`}
                  onClick={() => selectSection(id)}
                  aria-current={activeId === id ? 'location' : undefined}
                  className={cn(
                    'link-block w-full border-l-2 pl-3 text-sm transition-colors',
                    activeId === id
                      ? 'border-accent font-semibold text-accent'
                      : 'border-border text-text-secondary hover:text-accent',
                  )}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-14">
          <div className="editorial-content">{aboutContent.intro}</div>

          <Section id="journey">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_16rem] md:items-start">
              <div className="editorial-content">
                {aboutContent.journeyIntro}
                {aboutContent.journeyClosing}
              </div>
              <figure className="max-w-xs">
                <img
                  src={journeyImage}
                  alt="Early curiosity about web development"
                  width="256"
                  height="320"
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-lg object-cover"
                />
                <figcaption className="mt-3 text-sm text-muted">
                  Every developer starts with curiosity. Mine began by exploring how websites are
                  designed and eventually grew into building complete web applications.
                </figcaption>
              </figure>
            </div>
          </Section>

          <Section id="expertise">
            <div className="editorial-content">{aboutContent.technicalExpertise}</div>
          </Section>

          <Section id="projects">
            <AboutProjects />
          </Section>

          <Section id="internship">
            <div className="editorial-content">{aboutContent.internship}</div>
            <h3 className="mb-2 mt-10 text-xl">Internship gallery</h3>
            <PhotoStrip photos={internshipPhotos} label="Internship gallery" />
          </Section>

          <Section id="strengths">
            <div className="editorial-content">{aboutContent.strengths}</div>
          </Section>

          <Section id="interests">
            <div className="editorial-content">{aboutContent.interests}</div>
            <video
              className="mt-8 aspect-video w-full max-w-2xl rounded-lg object-cover"
              src={outingVideo}
              poster={outingPoster}
              preload="none"
              aria-label="Outing video"
              controls
              muted
              loop
              playsInline
            />
          </Section>

          <Section id="frames">
            <PhotoStrip photos={galleryPhotos} label="Captured frames" stamp />
          </Section>

          <Section id="career">
            <div className="editorial-content">{aboutContent.career}</div>
          </Section>
        </div>
      </div>
    </>
  );
}
