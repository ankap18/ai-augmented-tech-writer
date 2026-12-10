import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useThemeConfig} from '@docusaurus/theme-common';
import AiHeadIcon from '@site/src/components/AiHeadIcon';

/*
 * Navbar logo, in place of Docusaurus's <img> logo. Same props and the
 * same link, alt and title logic as the original (theme-classic Logo),
 * but the image is the inline, animated AiHeadIcon, so it can move on
 * hover. It is drawn in currentColor, so one drawing serves both themes.
 * The static files (navbar.logo.src and srcDark) remain as the favicon
 * and as the logo for anything that reads the config.
 */
export default function Logo(props) {
  const {
    siteConfig: {title},
  } = useDocusaurusContext();
  const {
    navbar: {title: navbarTitle, logo},
  } = useThemeConfig();
  const {imageClassName, titleClassName, ...propsRest} = props;
  const logoLink = useBaseUrl(logo?.href || '/');
  // With a visible title, the icon is decorative, as in the original.
  const fallbackAlt = navbarTitle ? '' : title;
  const alt = logo?.alt ?? fallbackAlt;
  const icon = <AiHeadIcon label={alt || undefined} />;
  return (
    <Link
      to={logoLink}
      {...propsRest}
      {...(logo?.target && {target: logo.target})}>
      {imageClassName ? <div className={imageClassName}>{icon}</div> : icon}
      {navbarTitle != null && <b className={titleClassName}>{navbarTitle}</b>}
    </Link>
  );
}
