import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import type {RelatedLink} from '@site/src/seo/relatedLinks';
import styles from './styles.module.css';

type Props = {
  links: RelatedLink[];
};

export default function RelatedPages({links}: Props): ReactNode {
  if (links.length === 0) {
    return null;
  }

  return (
    <section className={styles.related} aria-label="Related pages">
      <h2 className={styles.heading}>Related pages</h2>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
