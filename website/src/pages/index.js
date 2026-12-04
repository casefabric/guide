import React from 'react';
import { Redirect } from '@docusaurus/router';

// The guide has no landing page of its own: / opens the first doc.
// (The Docker image redirects / in nginx already; this covers `yarn start`.)
export default function Home() {
  return <Redirect to="/docs" />;
}
