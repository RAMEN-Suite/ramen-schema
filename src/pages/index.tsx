import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Cards from '../components/Cards';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout
      description={translate({
        id: 'home.meta.description',
        message:
          "RAMEN connects content, collections, annotations, and entities in a shared model for digital scholarship, adapted to each project's needs.",
      })}
    >
      <main>
        <header className={`hero-banner ${styles.hero}`}>
          <div className="container">
            <Heading as="h1" className={styles.title}>
              RAMEN Schema
            </Heading>
            <p className={styles.subtitle}>
              <Translate id="home.subtitle">A shared model for digital scholarship</Translate>
            </p>
            <p className={styles.description}>
              <Translate id="home.description">
                RAMEN connects content, collections, annotations, and entities in a model that projects adapt to their research
                needs.
              </Translate>
            </p>
            <div className={styles.actions}>
              <Link className="button button--secondary" to="/concepts">
                <Translate id="home.actions.concepts">What is RAMEN?</Translate>
              </Link>
              <Link className="button button--secondary" to="/specification">
                <Translate id="home.actions.specification">Specification</Translate>
              </Link>
              <Link className="button button--secondary" to="/tools">
                <Translate id="home.actions.tools">RAMEN Tools</Translate>
              </Link>
            </div>
          </div>
          <div className={styles.heroFade} aria-hidden="true" />
        </header>
        <Cards />
      </main>
    </Layout>
  );
}
