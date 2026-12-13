import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function PostList({ posts, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug} className="entry entry-linked">
          <p className="meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.category}</span>
            <span>{post.readTime}</span>
          </p>
          <div className="min-w-0">
            <Heading className="entry-title">
              <Link to={`/blog/${post.slug}`} className="stretched">
                {post.title}
              </Link>
            </Heading>
            <p className="mt-2 max-w-2xl text-text-secondary">{post.excerpt}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}