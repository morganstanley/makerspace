// The exercise lists of the Gatsby templates: the side nav on exercise pages
// (ExerciseNav) and the list on index pages (SiteMap).
import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { translate } from '@docusaurus/Translate';

export function useExercisePages() {
  return usePluginData('exercise-index').pages;
}

const levelLabel = (level) =>
  `${translate({ id: 'exercise.level', message: 'Level' })} ${level}`;

function distinct(values) {
  return values.filter((v, i) => values.indexOf(v) === i);
}

export function ExerciseNav({ pages, current, toc }) {
  const levels = distinct(pages.map((p) => p.level));
  return (
    <nav className="nav exercise-nav">
      {levels.map((level) => (
        <div key={`level-${level}`}>
          {level !== null && <h3>{levelLabel(level)}</h3>}
          <ul>
            {pages
              .filter((p) => p.level === level && p.exercise !== null)
              .map((p) => {
                const isCurrent = p.permalink === current;
                return (
                  <li className={isCurrent ? 'current' : ''} key={p.permalink}>
                    <Link to={p.permalink}>
                      {p.exercise} ) {p.title}
                    </Link>
                    {isCurrent && toc.length > 0 && (
                      <nav className="nav exercise-content-nav">
                        <ul>
                          {toc.map((item) => (
                            <li key={item.id}>
                              <Link to={`#${item.id}`}>{item.text}</Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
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

export function SiteMap({ pages }) {
  const categories = distinct(
    pages.map((p) => p.category).filter((c) => c !== null)
  );
  return categories.map((category) => {
    const inCategory = pages.filter((p) => p.category === category);
    const levels = distinct(inCategory.map((p) => p.level));
    return (
      <React.Fragment key={category}>
        <h2>{category}</h2>
        <nav className="nav exercise-nav">
          {levels.map((level) => (
            <div key={`level-${level}`}>
              {level !== null && <h3>{levelLabel(level)}</h3>}
              <ul>
                {inCategory
                  .filter((p) => p.level === level)
                  .map((p) => (
                    <li key={p.permalink}>
                      <Link to={p.permalink}>
                        {p.exercise !== null ? `${p.exercise} ) ` : ''}
                        {p.title}
                      </Link>
                      <nav className="nav exercise-content-nav">
                        <ul>
                          {p.headings.map((h) => (
                            <li key={h.id}>
                              <Link to={`${p.permalink}#${h.id}`}>
                                {h.text}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
      </React.Fragment>
    );
  });
}
