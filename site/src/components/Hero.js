import React from 'react';

// A full-screen banner. The photo comes from hero-<id> in custom.css; the id
// defaults to the title, as in the Gatsby site.
export default function Hero({ title, subtitle, heroId }) {
  const id = heroId || String(title).split(' ').join('-').toLowerCase();
  return (
    <article className={`hero hero-${id}`}>
      <div className="pane">
        <header className="content">
          <h2>
            <span className="cpx-title">{title}</span>
          </h2>
        </header>
        <section className="content">
          <span className="cpx-title">{subtitle}</span>
        </section>
      </div>
    </article>
  );
}
