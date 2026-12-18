import React, {useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export interface PageMapArea {
  /** Distance from the top of the screenshot, in % of its height. */
  top: number;
  /** Height of the area, in % of the screenshot's height. */
  height: number;
  /** Section name shown on the marker and in the legend. */
  label: string;
  /** Docs page that describes the section. */
  href: string;
}

interface PageMapProps {
  src: string;
  alt: string;
  areas: PageMapArea[];
}

/**
 * A full-page screenshot with clickable areas: each area outlines one section
 * and links to the article about it. A numbered legend below repeats the links.
 */
export default function PageMap({src, alt, areas}: PageMapProps) {
  const [active, setActive] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const areaRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const resolvedSrc = useBaseUrl(src);

  const reveal = (index: number) => {
    const scroller = scrollerRef.current;
    const area = areaRefs.current[index];
    if (!scroller || !area) return;
    scroller.scrollTo({top: area.offsetTop - 16, behavior: 'smooth'});
    setActive(index);
  };

  return (
    <div className={styles.pageMap}>
      <div className={styles.scroller} ref={scrollerRef}>
        <div className={styles.canvas}>
          <img src={resolvedSrc} alt={alt} className={styles.image} loading="lazy" />
          {areas.map((area, i) => (
            <Link
              key={i}
              to={area.href}
              ref={(el) => {
                areaRefs.current[i] = el;
              }}
              className={`${styles.area} ${active === i ? styles.areaActive : ''}`}
              style={{top: `${area.top}%`, height: `${area.height}%`}}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              aria-label={`${i + 1}. ${area.label}`}>
              <span className={styles.marker}>
                <span className={styles.number}>{i + 1}</span>
                <span className={styles.label}>{area.label}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <ol className={styles.legend}>
        {areas.map((area, i) => (
          <li
            key={i}
            className={active === i ? styles.legendActive : undefined}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}>
            <button
              type="button"
              className={styles.locate}
              onClick={() => reveal(i)}
              aria-label={`Show ${area.label} on the screenshot`}>
              {i + 1}
            </button>
            <Link to={area.href}>{area.label}</Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
