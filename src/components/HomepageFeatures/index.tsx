import type {ReactNode} from 'react';
import type {IconType} from 'react-icons';
import Link from '@docusaurus/Link';
import {SiPhp, SiComposer, SiGithubactions, SiTypo3} from 'react-icons/si';
import {FaGears, FaFlaskVial} from 'react-icons/fa6';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Icon: IconType;
  color: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'PHP 8.1 – 8.4',
    Icon: SiPhp,
    color: '#777BB4',
    description: (
      <>
        Every supported PHP minor line as its own pinnable tag. Run the same job
        matrix across <code>:8.1</code>, <code>:8.2</code>, <code>:8.3</code> and{' '}
        <code>:8.4</code>.
      </>
    ),
  },
  {
    title: 'Composer 2 built in',
    Icon: SiComposer,
    color: '#885630',
    description: (
      <>
        Composer 2 is preinstalled and tuned for non-interactive CI, with cache
        directory overrides for fast, repeatable dependency installs.
      </>
    ),
  },
  {
    title: 'CI/CD ready',
    Icon: FaGears,
    color: 'var(--ifm-color-primary)',
    description: (
      <>
        Extensions and tools are baked in, so jobs spend their time testing — not
        running <code>apt-get install</code> on every pipeline.
      </>
    ),
  },
  {
    title: 'GitHub Actions friendly',
    Icon: SiGithubactions,
    color: '#2088FF',
    description: (
      <>
        Use as a job <code>container</code> — no <code>setup-php</code> step.{' '}
        <Link to="/docs/guides/migrate-from-setup-php">Migrating from setup-php?</Link>
      </>
    ),
  },
  {
    title: 'TYPO3 testing',
    Icon: SiTypo3,
    color: '#FF8700',
    description: (
      <>
        Includes the database drivers (including SQLite) and common extensions
        TYPO3 unit and functional tests expect out of the box.
      </>
    ),
  },
  {
    title: 'PHPUnit & quality tools',
    Icon: FaFlaskVial,
    color: 'var(--ifm-color-primary)',
    description: (
      <>
        Install PHPUnit, PHPStan and friends via Composer, then run{' '}
        <code>./vendor/bin/*</code>. See the{' '}
        <Link to="/docs/guides/phpstan">PHPStan guide</Link> to get started.
      </>
    ),
  },
];

function Feature({title, Icon, color, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <Icon
          className={styles.featureIcon}
          style={{color}}
          aria-hidden="true"
          focusable="false"
        />
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureBody}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
