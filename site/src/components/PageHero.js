// The banner at the top of each page: the Morgan Stanley Hero with a
// makerspace photo behind it (chosen in custom.css by heroId).
import React from 'react';
import { Hero } from '@morganstanley/docusaurus-preset-ms-gh-pages/components';

export default function PageHero({ title, subtitle, heroId }) {
  const id = heroId || String(title).split(' ').join('-').toLowerCase();
  return (
    <div className={`mk-hero mk-hero-${id}`}>
      <Hero title={title}>
        {subtitle ? <p>{subtitle}</p> : null}
      </Hero>
    </div>
  );
}
