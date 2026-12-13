import Hero from '../features/hero/Hero';
import LatestBlog from '../features/home/LatestBlog';
import FeaturedProjects from '../features/home/FeaturedProjects';
import Technologies from '../features/home/Technologies';
import SEO from '../components/SEO';
import { OrganizationJsonLd, WebsiteJsonLd } from '../components/JsonLd';

export default function Home() {
  return (
    <>
      <SEO
        title="Web Developer & IT Graduate"
        description="Jobel V. Golde — IT graduate and web developer from Sorsogon, Philippines. Writing and projects with React, Vue.js, and Laravel."
        canonical="https://jobelgolde.com/"
      />
      <OrganizationJsonLd />
      <WebsiteJsonLd />
      <Hero />
      <LatestBlog />
      <FeaturedProjects />
      <Technologies />
    </>
  );
}
