import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import PostList from '../components/PostList';
import SEO from '../components/SEO';
import { blogPosts } from '../content/blogPosts';

const topics = [...new Set(blogPosts.map((post) => post.category))];

export default function Blog() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const needle = query.trim().toLowerCase();

  const results = blogPosts.filter(
    (post) =>
      (!topic || post.category === topic) &&
      [post.title, post.excerpt, post.category, ...post.technologies]
        .join(' ')
        .toLowerCase()
        .includes(needle),
  );

  const reset = () => {
    setQuery('');
    setTopic('');
  };

  return (
    <>
      <SEO
        title="Writing"
        description="Practical notes on React, Tailwind CSS, code quality, and full-stack development, written to be useful in real projects."
        canonical="https://jobelgolde.com/blog"
      />
      <PageHeader
        title="Writing"
        lead="Practical notes on React, Tailwind CSS, code quality and full-stack development, written to be useful in real projects."
      />

      <div className="wrap pb-20">
        <form role="search" className="mb-6 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            className="field sm:flex-1"
            placeholder="Search posts"
            aria-label="Search posts"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="field sm:w-56" aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">All topics</option>
            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </form>

        <p className="meta mb-3" role="status">
          {results.length} of {blogPosts.length} posts
        </p>

        {results.length > 0 ? (
          <PostList posts={results} />
        ) : (
          <div className="border-t border-border py-10">
            <p className="text-text-secondary">No posts match that search.</p>
            <button type="button" className="btn btn-quiet mt-4" onClick={reset}>
              Show all posts
            </button>
          </div>
        )}
      </div>
    </>
  );
}
