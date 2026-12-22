// The Gatsby 404 page: a message and a map of every exercise.
import React from 'react';
import { translate } from '@docusaurus/Translate';
import { SiteMap, useExercisePages } from '@site/src/components/exercises';

export const notFoundTitle = () =>
  translate({ id: 'notFound.title', message: '404 Not Found' });

export default function NotFound() {
  return (
    <main className="body-main">
      <div className="content">
        <h2>{notFoundTitle()}</h2>
        <p>
          {translate({
            id: 'notFound.message',
            message:
              "Sorry, the url you're looking for appears to be missing. Check out the sitemap below to find your expected page.",
          })}
        </p>
        <SiteMap pages={useExercisePages()} />
      </div>
    </main>
  );
}
