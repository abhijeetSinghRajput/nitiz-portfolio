'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { logoFor } from '@/lib/data';
import { WORKS } from '@/lib/works';
import { setScrollLocked } from '@/components/ui/SmoothScroll';

const EASE = [0.16, 1, 0.3, 1] as const;
const src = (id: string) => `/works/${id}.jpg`;

/** Design work as a colour gallery; each piece opens into a full-size view with its brief. */
export default function Works() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + WORKS.length) % WORKS.length)), []);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    setScrollLocked(true);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      setScrollLocked(false);
    };
  }, [isOpen, close, go]);

  const w = open !== null ? WORKS[open] : null;

  return (
    <section className="works" id="works">
      <header className="sec-head">
        <h2>
          Selected <span>works</span>
        </h2>
        <p className="sec-sub">{WORKS.length} packaging and label designs, from die-line to 3D mockup. Open any piece to see the full brief.</p>
      </header>

      <div className="wk-grid">
        {WORKS.map((it, i) => (
          <motion.button
            key={it.id}
            type="button"
            className="wk-card"
            data-hot
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 }}
          >
            <span className="wk-img">
              <img src={src(it.id)} width={it.w} height={it.h} alt={`${it.title}, ${it.category.toLowerCase()} by Nitiz Sharma`} loading="lazy" decoding="async" />
            </span>
            <span className="wk-cap">
              <b>{it.title}</b>
              <em>{it.category}</em>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {w && (
          <motion.div
            className="wk-box"
            role="dialog"
            aria-modal="true"
            aria-label={w.title}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <motion.div
              className="wk-panel"
              key={w.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="wk-view">
                <img src={src(w.id)} width={w.w} height={w.h} alt={`${w.title} by Nitiz Sharma`} />
              </div>
              <aside className="wk-info">
                <h3>{w.title}</h3>
                <p className="wk-cat">{w.category}</p>
                <p className="wk-desc">{w.desc}</p>

                <dl className="wk-specs">
                  <div>
                    <dt>Size</dt>
                    <dd>{w.size}</dd>
                  </div>
                  <div>
                    <dt>Typography</dt>
                    <dd>{w.type}</dd>
                  </div>
                  <div>
                    <dt>Print</dt>
                    <dd>{w.print}</dd>
                  </div>
                </dl>

                <h4>Colour palette</h4>
                <ul className="wk-palette">
                  {w.palette.map((c) => (
                    <li key={c.hex + c.name}>
                      <i style={{ background: c.hex }} />
                      <span>
                        {c.name}
                        <small>{c.hex}</small>
                      </span>
                    </li>
                  ))}
                </ul>

                <h4>Tools</h4>
                <ul className="wk-tools">
                  {w.tools.map((t) => (
                    <li key={t} className="hi-chip">
                      {logoFor(t) && <img className="tool-logo" src={logoFor(t)} alt="" />}
                      {t}
                    </li>
                  ))}
                </ul>

                <h4>Techniques</h4>
                <ul className="wk-tech">
                  {w.techniques.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </aside>

              <div className="wk-nav">
                <span className="wk-count">
                  {open! + 1} / {WORKS.length}
                </span>
                <button type="button" onClick={() => go(-1)} aria-label="Previous work">
                  ←
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next work">
                  →
                </button>
                <button type="button" className="wk-close" onClick={close} aria-label="Close">
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
