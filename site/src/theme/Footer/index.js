import React from 'react';
import { translate } from '@docusaurus/Translate';

export default function Footer() {
  return (
    <footer className="footer-main">
      <div className="content">
        {translate({
          id: 'footer.message',
          message:
            'Thanks! We hope you found what you are looking for. Please feel free to contribute via',
        })}{' '}
        <a
          href="https://github.com/MorganStanley/cpx-training"
          target="_blank"
          rel="noreferrer"
        >
          {translate({ id: 'footer.github', message: 'GitHub' })}
        </a>
        .
      </div>
    </footer>
  );
}
