import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import IconHome from '@theme/Icon/Home';
import styles from './styles.module.css';

/*
 * Home link at the start of the doc breadcrumbs. Same as Docusaurus's
 * HomeBreadcrumbItem, plus a "Home" tooltip (the title attribute), like
 * the footer's icon links. The aria-label stays "Home page" for screen
 * readers. The icon itself is src/theme/Icon/Home.
 */
export default function HomeBreadcrumbItem() {
  const homeHref = useBaseUrl('/');
  return (
    <li className="breadcrumbs__item">
      <Link
        aria-label={translate({
          id: 'theme.docs.breadcrumbs.home',
          message: 'Home page',
          description: 'The ARIA label for the home page in the breadcrumbs',
        })}
        title={translate({
          id: 'theme.docs.breadcrumbs.homeTooltip',
          message: 'Home',
          description: 'The tooltip for the home page link in the breadcrumbs',
        })}
        className="breadcrumbs__link"
        href={homeHref}>
        <IconHome className={styles.breadcrumbHomeIcon} />
      </Link>
    </li>
  );
}
