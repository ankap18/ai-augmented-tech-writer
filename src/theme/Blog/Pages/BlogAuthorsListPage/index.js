import React from 'react';
import Head from '@docusaurus/Head';
import {Redirect} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Docusaurus always builds /blog/authors, even when no author has a page
// (page: false in blog/authors.yml). I'm the only author, so the page sends
// visitors to About me instead. noindex keeps it out of search results.
export default function BlogAuthorsListPage() {
  const aboutMe = useBaseUrl('/docs/intro/intro-about-me');
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0; url=${aboutMe}`} />
      </Head>
      <Redirect to="/docs/intro/intro-about-me" />
    </>
  );
}
