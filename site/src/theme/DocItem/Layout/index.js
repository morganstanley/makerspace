// The Gatsby templates for pages under /exercises/:
// - exercise (frontmatter `exercise`): side nav of the category's exercises,
//   the page, and previous/next links
// - index (an index.md/mdx file): Hero, the page, and the list of its
//   category and level's exercises
// - any other page: Hero and the page
import React from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { PageMetadata } from '@docusaurus/theme-common';
import MDXContent from '@theme/MDXContent';
import Hero from '@site/src/components/Hero';
import {
  ExerciseNav,
  SiteMap,
  useExercisePages,
} from '@site/src/components/exercises';

function ExerciseLayout({ children, metadata, frontMatter, pages }) {
  const inCategory = pages.filter(
    (p) => p.category === (frontMatter.category ?? null)
  );
  const index = inCategory.findIndex((p) => p.permalink === metadata.permalink);
  const previous = index > 0 ? inCategory[index - 1] : null;
  const next =
    index >= 0 && index < inCategory.length - 1 ? inCategory[index + 1] : null;
  const current = pages.find((p) => p.permalink === metadata.permalink);
  const exerciseWord = translate({
    id: 'exercise.exercise',
    message: 'Exercise',
  });
  const label = (p) => `${exerciseWord} ${p.exercise ?? ''} | ${p.title}`;
  const levelWord = translate({ id: 'exercise.level', message: 'Level' });
  return (
    <>
      <PageMetadata
        title={`${metadata.title} | ${levelWord} ${frontMatter.level ?? ''} | ${exerciseWord} ${frontMatter.exercise}`}
      />
      <article className="exercise-main content">
        <ExerciseNav
          pages={inCategory}
          current={metadata.permalink}
          toc={current?.headings ?? []}
        />
        <div className="exercise-content">
          <header>
            <h2>{metadata.title}</h2>
          </header>
          <MDXContent>{children}</MDXContent>
        </div>
      </article>
      <nav className="content">
        <ul className="exercise-nav">
          <li>
            {previous && (
              <Link to={previous.permalink} rel="prev">
                ← {label(previous)}
              </Link>
            )}
          </li>
          <li>
            {next && (
              <Link to={next.permalink} rel="next">
                {label(next)} →
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </>
  );
}

export default function DocItemLayout({ children }) {
  const { metadata, frontMatter } = useDoc();
  const pages = useExercisePages();
  if (frontMatter.exercise != null) {
    return (
      <ExerciseLayout
        metadata={metadata}
        frontMatter={frontMatter}
        pages={pages}
      >
        {children}
      </ExerciseLayout>
    );
  }
  const isIndex = /(^|\/)index$/.test(metadata.id);
  const listed = isIndex
    ? pages.filter(
        (p) =>
          p.category === (frontMatter.category ?? null) &&
          p.level === (frontMatter.level ?? null) &&
          p.exercise !== null
      )
    : [];
  return (
    <>
      <Hero title={metadata.title} subtitle={frontMatter.subtitle ?? ''} />
      <div className="content">
        <MDXContent>{children}</MDXContent>
      </div>
      {listed.length > 0 && (
        <div className="content">
          <SiteMap pages={listed} />
        </div>
      )}
    </>
  );
}
