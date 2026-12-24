// The Gatsby site's MDX shortcodes: Hero, Link and SummaryCard.
import MDXComponents from '@theme-original/MDXComponents';
import Link from '@docusaurus/Link';
import Hero from '@site/src/components/Hero';
import SummaryCard from '@site/src/components/SummaryCard';

export default { ...MDXComponents, Hero, Link, SummaryCard };
