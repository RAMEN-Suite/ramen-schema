import type { ReactNode } from 'react';
import styles from './styles.module.css';

/** Position of a numbered marker, in percent of the image width and height. */
type MarkerPosition = { x: number; y: number };

type ScreenshotProps = {
  src: string;
  alt: string;
  /** Largest display width in CSS pixels; defaults to the full content width. */
  width?: number;
  /** Numbered markers, numbered from 1 in the given order. Refer to them in the text with `<Marker n={…} />`. */
  markers?: MarkerPosition[];
};

/** A framed tool screenshot that scales down with the page but never beyond its intended size. */
export default function Screenshot({ src, alt, width, markers = [] }: ScreenshotProps): ReactNode {
  return (
    <div className={styles.screenshot} style={{ maxWidth: width ?? '100%' }}>
      <img className={styles.image} src={src} alt={alt} loading="lazy" />
      {markers.map(({ x, y }, index) => (
        <span
          key={index}
          className={`${styles.marker} ${styles.placed}`}
          style={{ left: `${x}%`, top: `${y}%` }}
          aria-hidden="true"
        >
          {index + 1}
        </span>
      ))}
    </div>
  );
}

/**
 * A numbered marker in running text or tables that refers to a marker on a screenshot.
 * With children, the marker and its label stay on one line, centred on each other.
 */
export function Marker({ n, children }: { n: number; children?: ReactNode }): ReactNode {
  if (children === undefined) {
    return <span className={styles.marker}>{n}</span>;
  }
  return (
    <span className={styles.labelled}>
      <span className={styles.marker}>{n}</span>
      {children}
    </span>
  );
}
