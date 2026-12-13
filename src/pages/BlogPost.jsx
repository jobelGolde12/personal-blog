import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Link, Navigate, useParams } from 'react-router-dom';
import { blogPosts, getBlogPostBySlug } from '../content/blogPosts';
import { formatDate } from '../utils/formatDate';
import SEO from '../components/SEO';
import PostList from '../components/PostList';
import { ArticleJsonLd } from '../components/JsonLd';

const toId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function ReadingProgress({ target }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function Contents({ sections }) {
  return (
    <ol className="space-y-1 text-sm">
      {sections.map((section) => (
        <li key={section.heading}>
          <a href={`#${toId(section.heading)}`} className="link-block text-text-secondary hover:text-accent">
            {section.heading}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Article({ post }) {
  const articleRef = useRef(null);
  const index = blogPosts.indexOf(post);
  const newer = blogPosts[index - 1];
  const older = blogPosts[index + 1];
  const related = blogPosts
    .filter((other) => ![post, newer, older].includes(other))
    .map((other) => ({
      other,
      shared: other.technologies.filter((tech) => post.technologies.includes(tech)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 2)
    .map(({ other }) => other);

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`https://jobelgolde.com/blog/${post.slug}`}
        ogType="article"
        article={{ publishedTime: post.date, author: post.author, tags: post.technologies }}
      />
      <ArticleJsonLd post={post} />
      <ReadingProgress target={articleRef} />

      <article ref={articleRef} className="wrap py-10 md:py-16">
        <Link to="/blog" className="link link-block">
          All writing
        </Link>

        <header className="mt-6 max-w-3xl">
          <p className="meta mb-4">
            <span>{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readTime}</span>
            <span>{post.author}</span>
          </p>
          <h1 className="display">{post.title}</h1>
          <p className="lead mt-6">{post.excerpt}</p>
        </header>

        <div className="mt-10 grid gap-10 border-t border-border pt-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <details className="rounded-lg border border-border px-4 py-2 lg:hidden">
            <summary className="min-h-11 cursor-pointer content-center text-sm">In this post</summary>
            <Contents sections={post.sections} />
          </details>

          <div className="article-body min-w-0">
            <p className="text-text">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading} aria-labelledby={toId(section.heading)}>
                <h2 id={toId(section.heading)}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            <section className="mt-12 border-l-2 border-accent pl-5" aria-labelledby="takeaways">
              <h2 id="takeaways" className="!mt-0 !text-2xl">Key takeaways</h2>
              <ul className="list-disc space-y-2 pl-5">
                {post.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            <p className="meta mt-10" aria-label="Topics">
              {post.technologies.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
          </div>

          <aside className="hidden lg:block">
            <nav aria-label="In this post" className="sticky top-24">
              <p className="meta mb-2">In this post</p>
              <Contents sections={post.sections} />
            </nav>
          </aside>
        </div>
      </article>

      <nav aria-label="More posts" className="section">
        <div className="wrap">
          <div className="grid gap-8 sm:grid-cols-2">
            {[
              ['Newer post', newer],
              ['Older post', older],
            ].map(
              ([label, other]) =>
                other && (
                  <Link key={label} to={`/blog/${other.slug}`} className="group block">
                    <span className="meta">{label}</span>
                    <span className="mt-2 block font-display text-xl group-hover:text-accent">{other.title}</span>
                  </Link>
                ),
            )}
          </div>
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="heading mb-6">Related</h2>
              <PostList posts={related} headingLevel={3} />
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  return post ? <Article key={post.slug} post={post} /> : <Navigate to="/blog" replace />;
}
