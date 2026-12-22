// Teach, About, Make a Makerspace and Continue: the Gatsby page template,
// a full-screen Hero with the title and subtitle, then the content.
import React from 'react';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import Hero from '@site/src/components/Hero';

export default function MDXPage({ content: MDXPageContent }) {
  const { metadata, assets } = MDXPageContent;
  const { title, description, frontMatter } = metadata;
  return (
    <HtmlClassNameProvider className={ThemeClassNames.wrapper.mdxPages}>
      <PageMetadata
        title={title}
        description={description}
        image={assets.image ?? frontMatter.image}
      />
      <Layout>
        <main className="body-main">
          <Hero
            title={frontMatter.title}
            subtitle={frontMatter.subtitle ?? ''}
            heroId={frontMatter.heroId}
          />
          <div className="content">
            <MDXContent>
              <MDXPageContent />
            </MDXContent>
          </div>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
