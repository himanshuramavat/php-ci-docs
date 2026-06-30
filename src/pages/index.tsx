import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import {
  buildSoftwareApplicationSchema,
  jsonLdScript,
} from '@site/src/seo/structuredData';
import CodeBlock from '@theme/CodeBlock';
import Heading from '@theme/Heading';
import {SiTypo3, SiLaravel} from 'react-icons/si';
import {
  FaCodePullRequest,
  FaBookOpen,
  FaShieldHalved,
  FaCircleCheck,
  FaLock,
} from 'react-icons/fa6';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

const HERO_PILLS = [
  'GitHub Actions',
  'GitLab CI',
  'Bitbucket',
  'TYPO3',
  'Laravel',
] as const;

function HomepageHero() {
  return (
    <header className={clsx('hero', styles.hero)}>
      <div className="container">
        <p className={styles.heroEyebrow}>Reusable PHP CI Docker image</p>
        <Heading as="h1" className={styles.heroTitle}>
          php-ci
        </Heading>
        <p className={styles.heroLead}>
          Pull one image, run your test suite. PHP 8.1–8.4 and Composer 2 are
          already inside — skip <code>setup-php</code> and long{' '}
          <code>apt-get install</code> blocks in every pipeline.
        </p>
        <ul className={styles.heroPills} aria-label="Supported platforms">
          {HERO_PILLS.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro">
            Get Started →
          </Link>
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/himanshuramavat/php-ci">
            GitHub Repository
          </Link>
        </div>

        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <span
              className={styles.terminalDot}
              style={{background: '#ff5f56'}}
            />
            <span
              className={styles.terminalDot}
              style={{background: '#ffbd2e'}}
            />
            <span
              className={styles.terminalDot}
              style={{background: '#27c93f'}}
            />
          </div>
          <pre className={styles.terminalBody}>
            <span className={styles.comment}># Pull the image</span>
            {'\n'}
            <span className={styles.prompt}>$ </span>
            docker pull himanshuramavat/php-ci:8.3
            {'\n\n'}
            <span className={styles.comment}># Run your test suite</span>
            {'\n'}
            <span className={styles.prompt}>$ </span>
            docker run --rm -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 ./vendor/bin/phpunit
          </pre>
        </div>
      </div>
    </header>
  );
}

function QuickStartSection() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Ready in under a minute
        </Heading>
        <p className={styles.sectionLead}>
          New to php-ci? Start with the Quick Start guide, or jump straight to
          your CI provider and framework docs.
        </p>
        <div className={styles.ctaGrid}>
          <Link className={styles.ctaCard} to="/docs/quick-start">
            <strong>Quick Start</strong>
            <span>Pull, install, run PHPUnit locally</span>
          </Link>
          <Link
            className={styles.ctaCard}
            to="/docs/guides/migrate-from-setup-php">
            <strong>From setup-php</strong>
            <span>Side-by-side migration examples</span>
          </Link>
          <Link className={styles.ctaCard} to="/docs/ci-providers/github-actions">
            <strong>GitHub Actions</strong>
            <span>Matrix jobs, caching, services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

type VersionRow = {version: string; tag: string; status: ReactNode};

const activeStatus = (label: string) => (
  <span className={styles.statusActive}>
    <FaCircleCheck aria-hidden="true" /> {label}
  </span>
);
const securityStatus = (
  <span className={styles.statusSecurity}>
    <FaLock aria-hidden="true" /> Security fixes
  </span>
);

const VERSIONS: VersionRow[] = [
  {
    version: 'PHP 8.4',
    tag: 'himanshuramavat/php-ci:8.4',
    status: activeStatus('Active — newest'),
  },
  {
    version: 'PHP 8.4 deploy',
    tag: 'himanshuramavat/php-ci:8.4-deploy',
    status: activeStatus('Opt-in — rsync + SSH'),
  },
  {
    version: 'PHP 8.3',
    tag: 'himanshuramavat/php-ci:8.3 (:latest)',
    status: activeStatus('Active — recommended'),
  },
  {
    version: 'PHP 8.2',
    tag: 'himanshuramavat/php-ci:8.2',
    status: securityStatus,
  },
  {
    version: 'PHP 8.1',
    tag: 'himanshuramavat/php-ci:8.1',
    status: securityStatus,
  },
];

function VersionsSection() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Supported Versions
        </Heading>
        <div className="table-responsive">
          <table className={styles.versionTable}>
            <thead>
              <tr>
                <th>PHP version</th>
                <th>Image tag</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {VERSIONS.map((row) => (
                <tr key={row.version}>
                  <td>{row.version}</td>
                  <td>
                    <code>{row.tag}</code>
                  </td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.centerLink}>
          <Link to="/docs/reference/docker-tags">See all Docker tags →</Link>
          {' · '}
          <Link to="/docs/reference/deploy-variant">Deploy variant →</Link>
        </div>
      </div>
    </section>
  );
}

function FrameworkSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.frameworkGrid}>
          <div className={styles.frameworkCard}>
            <Heading as="h3" className={styles.cardHeading}>
              <SiTypo3 style={{color: '#FF8700'}} aria-hidden="true" /> TYPO3
            </Heading>
            <p>
              Run unit and functional tests with SQLite, MySQL or PostgreSQL.
              The database drivers and common prerequisites are already in the
              image. Use <code>:8.4-deploy</code> for rsync-based deploy jobs.
            </p>
            <Link
              className="button button--outline button--primary"
              to="/docs/frameworks/typo3">
              TYPO3 guide →
            </Link>
          </div>
          <div className={styles.frameworkCard}>
            <Heading as="h3" className={styles.cardHeading}>
              <SiLaravel style={{color: '#FF2D20'}} aria-hidden="true" /> Laravel
            </Heading>
            <p>
              Run <code>php artisan test</code>, PHPUnit or Pest against an
              in-memory SQLite database or a MySQL service — every extension
              Laravel needs is enabled out of the box.
            </p>
            <Link
              className="button button--outline button--primary"
              to="/docs/frameworks/laravel">
              Laravel guide →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function GitHubActionsSection() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          GitHub Actions in seconds
        </Heading>
        <p className={styles.sectionLead}>
          A complete, working workflow — checkout, install, test. No{' '}
          <code>setup-php</code> step required.
        </p>
        <CodeBlock language="yaml" title=".github/workflows/ci.yml">
          {`name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction --no-progress --prefer-dist
      - run: ./vendor/bin/phpunit`}
        </CodeBlock>
        <div className={styles.centerLink}>
          <Link to="/docs/ci-providers/github-actions">
            More CI examples (matrix, caching, services) →
          </Link>
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Join the community
        </Heading>
        <div className={styles.communityGrid}>
          <div className={styles.communityCard}>
            <Heading as="h3" className={styles.cardHeading}>
              <FaCodePullRequest
                style={{color: 'var(--ifm-color-primary)'}}
                aria-hidden="true"
              />{' '}
              Contributing
            </Heading>
            <p>Found a bug or want a new extension? Here's how to help.</p>
            <Link to="/docs/community/contributing">Contributing guide →</Link>
          </div>
          <div className={styles.communityCard}>
            <Heading as="h3" className={styles.cardHeading}>
              <FaBookOpen
                style={{color: 'var(--ifm-color-primary)'}}
                aria-hidden="true"
              />{' '}
              Code of Conduct
            </Heading>
            <p>We follow the Contributor Covenant. Be kind and constructive.</p>
            <Link to="/docs/community/code-of-conduct">Read it →</Link>
          </div>
          <div className={styles.communityCard}>
            <Heading as="h3" className={styles.cardHeading}>
              <FaShieldHalved
                style={{color: 'var(--ifm-color-primary)'}}
                aria-hidden="true"
              />{' '}
              Security
            </Heading>
            <p>Report vulnerabilities privately via GitHub Security.</p>
            <Link to="/docs/community/security-policy">Security policy →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Reusable PHP CI Docker Image | GitHub Actions, GitLab CI, PHPUnit"
      description="Production-ready reusable PHP CI Docker image for GitHub Actions, GitLab CI, and Bitbucket Pipelines. PHP 8.1-8.4, Composer 2, PHPUnit, TYPO3 and Laravel testing.">
      <Head>
        <meta name="twitter:title" content="php-ci | Reusable PHP CI Docker Image for GitHub Actions & GitLab" />
        <meta property="og:url" content="https://himanshuramavat.github.io/php-ci-docs/" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {jsonLdScript(buildSoftwareApplicationSchema())}
        </script>
      </Head>
      <HomepageHero />
      <main>
        <HomepageFeatures />
        <GitHubActionsSection />
        <FrameworkSection />
        <VersionsSection />
        <QuickStartSection />
        <CommunitySection />
      </main>
    </Layout>
  );
}
