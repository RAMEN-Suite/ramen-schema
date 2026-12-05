import type { ReactNode } from 'react';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

/** Card content, resolved inside render so each locale build gets its own strings. */
function getTools() {
  return [
    {
      title: translate({ id: 'cards.nori.title', message: 'Model with Nori' }),
      description: translate({
        id: 'cards.nori.description',
        message: 'Define the types, properties, relationships, and validation rules your project needs.',
      }),
      image: '/images/cards/card_nori.svg',
      alt: translate({
        id: 'cards.nori.alt',
        message: 'Text has an Annotation, used directly from RAMEN, which refers to a Person in Nori',
      }),
      to: '/tools/nori',
    },
    {
      title: translate({ id: 'cards.miso.title', message: 'Annotate with Miso' }),
      description: translate({
        id: 'cards.miso.description',
        message: 'Capture content, annotate passages and image regions, and link them to entities.',
      }),
      image: '/images/cards/card_miso.svg',
      alt: translate({
        id: 'cards.miso.alt',
        message:
          'The Miso editor with a selected phrase, a menu of annotation types, and a panel linking the new annotation to Antje Brons',
      }),
      to: '/tools/miso',
    },
    {
      title: translate({ id: 'cards.shoyu.title', message: 'Publish with Shoyu' }),
      description: translate({
        id: 'cards.shoyu.description',
        message: 'Publish an edition whose content, annotations, and connections readers can explore.',
      }),
      image: '/images/cards/card_shoyu.svg',
      alt: translate({
        id: 'cards.shoyu.alt',
        message:
          'A public edition website built with Shoyu, showing a person page with related letters and a graph of connected records',
      }),
      to: '/tools/shoyu',
    },
  ];
}

type CardsProps = {
  /** Renders the cards inside a docs page instead of the full-width home page section. */
  inDocs?: boolean;
};

export default function Cards({ inDocs = false }: CardsProps): ReactNode {
  return (
    <section
      className={inDocs ? styles.docCards : styles.cards}
      aria-label={translate({ id: 'cards.label', message: 'RAMEN tools' })}
    >
      <div className={inDocs ? styles.grid : `container ${styles.grid}`}>
        {getTools().map(({ title, description, image, alt, to }) => (
          <Link className={styles.card} to={to} key={title}>
            <div className={styles.imageWrap}>
              <img className={styles.image} src={image} alt={alt} width={1200} height={800} loading="lazy" />
            </div>
            <div className={styles.copy}>
              <Heading as="h2" className={styles.title}>
                {title}
              </Heading>
              <p className={styles.description}>{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
