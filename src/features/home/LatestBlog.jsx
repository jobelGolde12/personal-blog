import { Link } from 'react-router-dom';
import PostList from '../../components/PostList';
import { blogPosts } from '../../content/blogPosts';

export default function LatestBlog() {
  return (
    <section className="section" aria-labelledby="writing-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="writing-title" className="heading">Recent writing</h2>
          <Link to="/blog" className="link link-block">
            All {blogPosts.length} posts
          </Link>
        </div>
        <PostList posts={blogPosts.slice(0, 3)} headingLevel={3} />
      </div>
    </section>
  );
}
