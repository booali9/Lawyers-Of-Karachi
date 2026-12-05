'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './NcciaHighlight.module.css';

const KEYWORDS = [
  'NCCIA Inquiry Replies',
  'Pre-Arrest & Post-Arrest Bail',
  'PECA Trials',
  'Online Defamation',
  'Cyber Stalking',
  'Electronic Fraud',
  'Digital Harassment',
  'Data Protection',
];

export default function NcciaHighlight() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const track = [...KEYWORDS, ...KEYWORDS];

  return (
    <section
      ref={ref}
      className={`${styles.section} ${isVisible ? styles.visible : ''}`}
      aria-label="Cyber Crime and NCCIA Matters"
    >
      <div className="container">
        <div className={styles.inner}>
          <p className={`${styles.eyebrow} ${styles.reveal}`} style={{ transitionDelay: '0ms' }}>
            <span className={styles.eyebrowLine} />
            Cyber Crime &amp; NCCIA Matters
            <span className={styles.eyebrowLine} />
          </p>
          <h2 className={`${styles.title} ${styles.reveal}`} style={{ transitionDelay: '120ms' }}>
            Received an NCCIA Notice?
          </h2>
          <p className={`${styles.body} ${styles.reveal}`} style={{ transitionDelay: '240ms' }}>
            Shams Law Chamber regularly represents clients in cases investigated by the National Cyber
            Crime Investigation Agency (NCCIA) under the Prevention of Electronic Crimes Act (PECA),
            from inquiry and bail to trial.
          </p>
          <div className={`${styles.actions} ${styles.reveal}`} style={{ transitionDelay: '360ms' }}>
            <Link href="/blog/received-an-nccia-notice-what-it-means-and-what-to-do-next" className={styles.primary}>
              Read the NCCIA Guide <ArrowRight size={16} />
            </Link>
            <Link href="/services/cyber-crime" className={styles.ghost}>
              Cyber Crime &amp; NCCIA Practice
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.marquee} role="region" aria-label="NCCIA and PECA services">
        <div className={styles.track}>
          {track.map((word, i) => (
            <span className={styles.item} key={`${word}-${i}`} aria-hidden={i >= KEYWORDS.length}>
              {word}
              <span className={styles.dot} aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
