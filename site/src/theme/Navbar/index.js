// The Makerspace header: site name, page links and a language menu that
// switches to the same page in the chosen language.
import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useLocation } from '@docusaurus/router';
import { translate } from '@docusaurus/Translate';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';

export default function Navbar() {
  const { i18n } = useDocusaurusContext();
  const { pathname } = useLocation();
  const alternatePage = useAlternatePageUtils();
  const links = [
    {
      label: translate({ id: 'nav.learn', message: 'Learn' }),
      path: '/exercises/',
    },
    {
      label: translate({ id: 'nav.teach', message: 'Teach' }),
      path: '/teach/',
    },
    {
      label: translate({ id: 'nav.makerspace', message: 'Make a Makerspace' }),
      path: '/makerspace/',
    },
    {
      label: translate({ id: 'nav.about', message: 'About' }),
      path: '/about/',
    },
  ];
  // The Make a Makerspace page is /makerspace/, the same as the base URL, so
  // Docusaurus would treat it as already prefixed and link to the home page.
  // Always prepend the base URL, and stop Link from adding it again.
  const linkPaths = links.map((l) =>
    useBaseUrl(l.path, { forcePrependBaseUrl: true })
  );

  function onLocaleChange(event) {
    window.location.assign(
      alternatePage.createUrl({
        locale: event.target.value,
        fullyQualified: false,
      })
    );
  }

  return (
    <header className="header-main">
      <div className="content">
        <h1>
          <Link className="logo-link" to="/">
            Makerspace
          </Link>
        </h1>
        <div className="header-nav">
          <div className="header-nav-controls">
            <ul>
              {links.map(({ label, path }, i) => (
                <li key={path}>
                  <Link
                    className={
                      linkPaths[i] === pathname
                        ? 'nav-link-current'
                        : 'nav-link'
                    }
                    to={linkPaths[i]}
                    autoAddBaseUrl={false}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <label className="language-selector">
              <select
                value={i18n.currentLocale}
                onChange={onLocaleChange}
                aria-label={translate({
                  id: 'nav.language',
                  message: 'Language',
                })}
              >
                {i18n.locales.map((locale) => (
                  <option key={locale} value={locale}>
                    {i18n.localeConfigs[locale].label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}
