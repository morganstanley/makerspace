// The Gatsby home template: the title Hero, then three full-screen panels.
import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { translate } from '@docusaurus/Translate';
import Hero from '@site/src/components/Hero';

function Panel({ className, title, to, children }) {
  return (
    <article className={`hero ${className}`}>
      <div className="pane">
        <header className="content">
          <h2>
            <span className="cpx-title">
              <Link to={to}>{title}</Link>
            </span>
          </h2>
        </header>
        <section className="content">
          <span className="cpx-title">{children}</span>
        </section>
      </div>
    </article>
  );
}

export default function Home() {
  const title = translate({
    id: 'home.title',
    message: 'Building Community Through Code',
  });
  return (
    <Layout
      title={title}
      description={translate({
        id: 'home.description',
        message: 'Learn to code with Circuit Playground Express',
      })}
    >
      <main className="body-main">
        <div className="home-main">
          <Hero
            title={title}
            subtitle={translate({
              id: 'home.subtitle',
              message: 'Intro to Programming',
            })}
          />
          <Panel
            className="hero-learn"
            title={translate({
              id: 'home.learn.title',
              message: 'Learn to code',
            })}
            to="/exercises/"
          >
            {translate({
              id: 'home.learn.text',
              message:
                'An interactive introduction to coding. Learn the basics through simple exercises designed to inspire.',
            })}
          </Panel>
          <Panel
            className="hero-teach"
            title={translate({ id: 'home.teach.title', message: 'Teach' })}
            to="/teach/"
          >
            {translate({
              id: 'home.teach.text',
              message:
                'Learn how to encourage and inspire young coders as a volunteer in a CPX Training Workshop.',
            })}
          </Panel>
          <Panel
            className="hero-make-a-makerspace"
            title={translate({
              id: 'home.makerspace.title',
              message: 'Make a Makerspace',
            })}
            to="/makerspace/"
          >
            {translate({
              id: 'home.makerspace.text',
              message:
                'Learn what it takes to create a Makerspace for your community.',
            })}
          </Panel>
        </div>
      </main>
    </Layout>
  );
}
