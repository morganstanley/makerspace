// /404/, which the Gatsby site also served.
import React from 'react';
import Layout from '@theme/Layout';
import NotFound, { notFoundTitle } from '@site/src/components/NotFound';

export default function NotFoundPage() {
  return (
    <Layout title={notFoundTitle()}>
      <NotFound />
    </Layout>
  );
}
