import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

export default function NotFound(): ReactNode {
  return (
    <Layout title="Page not found | php-ci">
      <main className="container margin-vert--xl">
        <div className="row">
          <div className="col col--6 col--offset-3">
            <Heading as="h1">Page not found</Heading>
            <p>
              The page you are looking for does not exist or may have moved. Try
              one of these popular pages or use the search bar in the navbar.
            </p>
            <ul>
              <li>
                <Link to="/docs/quick-start">Quick Start</Link>
              </li>
              <li>
                <Link to="/docs/intro">Introduction</Link>
              </li>
              <li>
                <Link to="/docs/reference/docker-tags">Docker Tags</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/search">Search documentation</Link>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </Layout>
  );
}
