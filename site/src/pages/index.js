import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import { ButtonLink, Section } from '@morganstanley/docusaurus-preset-ms-gh-pages/components';
import PageHero from '@site/src/components/PageHero';

function Panel({ image, title, to, children }) {
  return (
    <Section title={title} image={useBaseUrl(image)}>
      <p>{children}</p>
      <ButtonLink href={to} text={title} />
    </Section>
  );
}

export default function Home() {
  return (
    <Layout
      description={translate({ id: 'home.description', message: 'Learn to code with Circuit Playground Express' })}
    >
      <main className="container ms-page home-main">
        <PageHero
          heroId="home"
          title={translate({ id: 'home.title', message: 'Building Community Through Code' })}
          subtitle={translate({ id: 'home.subtitle', message: 'Intro to Programming' })}
        />
        <div className="mk-panels">
          <Panel image="/images/student-computer.jpg" title="Learn to code" to="/exercises/">
            An interactive introduction to coding. Learn the basics through simple exercises designed
            to inspire.
          </Panel>
          <Panel
            image="/images/chelci-beth.jpg"
            title={translate({ id: 'home.teach.title', message: 'Teach' })}
            to="/teach/"
          >
            Learn how to encourage and inspire young coders as a volunteer in a CPX Training Workshop.
          </Panel>
          <Panel
            image="/images/teacher-student.jpg"
            title={translate({ id: 'home.makerspace.title', message: 'Make a Makerspace' })}
            to="/makerspace/"
          >
            Learn what it takes to create a Makerspace for your community.
          </Panel>
        </div>
      </main>
    </Layout>
  );
}
