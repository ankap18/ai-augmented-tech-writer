import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import TOCItems from '@theme/TOCItems';
import styles from './styles.module.css';

// Replaces the theme's TOC (the right-hand "On this page" column) to add a
// title above the headings and a "Scroll to top" link below them. The rail
// and the active-heading styles live in src/css/custom.css.
// "Scroll to top" takes over from the theme's floating back-to-top button,
// which custom.css hides while this column is on screen. Like that button,
// it appears only once the page is scrolled past SCROLL_THRESHOLD.
const SCROLL_THRESHOLD = 300;

// Same class names as the original. The custom highlight class keeps
// TOCInline and TOCCollapsible from being highlighted by mistake.
const LINK_CLASS_NAME = 'table-of-contents__link toc-highlight';
const LINK_ACTIVE_CLASS_NAME = 'table-of-contents__link--active';

export default function TOC({className, ...props}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'});
  };

  return (
    <div className={clsx(styles.tableOfContents, 'thin-scrollbar', className)}>
      <p className={styles.title}>On this page</p>
      <TOCItems
        {...props}
        linkClassName={LINK_CLASS_NAME}
        linkActiveClassName={LINK_ACTIVE_CLASS_NAME}
      />
      <button
        type="button"
        className={clsx(styles.scrollToTop, scrolled && styles.scrollToTopShown)}
        onClick={scrollToTop}>
        Scroll to top
        <svg
          className={styles.arrow}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
