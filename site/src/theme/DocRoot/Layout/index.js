// The exercise pages draw their own navigation, so the docs area is just
// the page body (no Docusaurus sidebar).
import React from 'react';

export default function DocRootLayout({ children }) {
  return <main className="body-main">{children}</main>;
}
