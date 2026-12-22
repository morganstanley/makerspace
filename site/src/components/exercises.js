// The exercise lists of the Gatsby templates: the side nav on exercise pages
// (ExerciseNav) and the list on index pages (SiteMap). Which pages appear,
// and in what order, is decided in src/utils/exercises.mjs.
import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { translate } from '@docusaurus/Translate';
import {
  categories,
  groupByLevel,
  pagesInCategory,
} from '@site/src/utils/exercises.mjs';

export function useExercisePages() {
  return usePluginData('exercise-index').pages;
}

const levelLabel = (level) =>
  `${translate({ id: 'exercise.level', message: 'Level' })} ${level}`;

function HeadingLinks({ headings, permalink = '' }) {
  return (
    <nav className="nav exercise-content-nav">
      <ul>
        {headings.map((h) => (
          <li key={h.id}>
            <Link to={`${permalink}#${h.id}`}>{h.text}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The exercises of a category by level, with the current page's headings under it. */
export function ExerciseNav({ pages, current, toc }) {
  return (
    <nav className="nav exercise-nav">
      {groupByLevel(pages).map(({ level, pages: inLevel }) => (
        <div key={`level-${level}`}>
          {level !== null && <h3>{levelLabel(level)}</h3>}
          <ul>
            {inLevel
              .filter((p) => p.exercise !== null)
              .map((p) => {
                const isCurrent = p.permalink === current;
                return (
                  <li className={isCurrent ? 'current' : ''} key={p.permalink}>
                    <Link to={p.permalink}>
                      {p.exercise} ) {p.title}
                    </Link>
                    {isCurrent && toc.length > 0 && (
                      <HeadingLinks headings={toc} />
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** Every page by category and level, each with its headings. */
export function SiteMap({ pages }) {
  return categories(pages).map((category) => (
    <React.Fragment key={category}>
      <h2>{category}</h2>
      <nav className="nav exercise-nav">
        {groupByLevel(pagesInCategory(pages, category)).map(
          ({ level, pages: inLevel }) => (
            <div key={`level-${level}`}>
              {level !== null && <h3>{levelLabel(level)}</h3>}
              <ul>
                {inLevel.map((p) => (
                  <li key={p.permalink}>
                    <Link to={p.permalink}>
                      {p.exercise !== null ? `${p.exercise} ) ` : ''}
                      {p.title}
                    </Link>
                    <HeadingLinks
                      headings={p.headings}
                      permalink={p.permalink}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </nav>
    </React.Fragment>
  ));
}
