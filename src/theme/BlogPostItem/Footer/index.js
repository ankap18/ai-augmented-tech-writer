import React from 'react';
import Footer from '@theme-original/BlogPostItem/Footer';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import AuthorCard from '@site/src/components/AuthorCard';

// Adds an "About the author" card after the tags on a single post's page,
// but not on the blog list, where it would repeat on every card.
export default function FooterWrapper(props) {
  const {isBlogPostPage} = useBlogPost();
  return (
    <>
      <Footer {...props} />
      {isBlogPostPage && <AuthorCard />}
    </>
  );
}
