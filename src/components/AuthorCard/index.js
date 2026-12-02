import React from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import styles from './styles.module.css';

// "About the author" card at the end of each blog post. Name, title, and
// photo come from the post's author in blog/authors.yml, so they stay in
// one place. Readers who arrive from search or LinkedIn can find out who
// wrote the post and go on to the portfolio.
export default function AuthorCard() {
  const {metadata} = useBlogPost();
  // Tell the build's link checker this id exists, so the byline links to
  // #about-the-author don't show up as broken anchors.
  useBrokenLinks().collectAnchor('about-the-author');
  const author = metadata.authors[0];
  if (!author) return null;

  return (
    // id: the "by Anna Korolivska" byline under the title links here.
    <aside id="about-the-author" className={styles.card} aria-label="About the author">
      {author.imageURL && (
        <img
          className={styles.photo}
          src={author.imageURL}
          alt=""
          width={64}
          height={64}
        />
      )}
      <div>
        <p className={styles.name}>
          {author.name}
          {author.title && <span className={styles.title}>, {author.title}</span>}
        </p>
        <p className={styles.bio}>
          I write about AI-assisted documentation, docs-as-code, and the craft
          of technical writing.
        </p>
        <p className={styles.links}>
          <Link to="/docs/intro/intro-about-me">About me</Link>
          <span aria-hidden="true">·</span>
          <Link to="/docs/portfolio/about-portfolio">Portfolio</Link>
        </p>
      </div>
    </aside>
  );
}
