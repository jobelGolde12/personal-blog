import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="min-h-[60vh]">
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist."
        canonical="https://jobelgolde.com/404"
      />
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageHeader title="Page not found" lead="Error 404. The page may have moved, or the address has a typo.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Go home
          </Link>
          <Link to="/contact" className="btn btn-quiet">
            Report a broken link
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
