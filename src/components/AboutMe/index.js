import React, {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import clsx from 'clsx';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';

// Every component here takes its text as Markdown children, never as props.
// docusaurus-plugin-llms strips JSX tags but keeps the text between them, so
// the .md copy, llms-full.txt and "Copy for LLM" still get the whole page.

/** Plain text of a React node, for chip labels built from Markdown headings. */
function textOf(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement(node)) return textOf(node.props.children);
  return '';
}

/** Splits MDX children into the first element (a heading) and the rest. */
function splitHeading(children) {
  const items = Children.toArray(children);
  const index = items.findIndex(isValidElement);
  if (index === -1) return {heading: null, body: items};
  return {heading: items[index], body: items.filter((_, i) => i !== index)};
}

/* ---------- Hero ---------- */

/** Intro paragraph in a light blue band, like the closing box. */
export function Hero({children}) {
  return <section className={styles.hero}>{children}</section>;
}

/* ---------- Principles ---------- */

/**
 * Principles as equal-size tiles. The selected principle's text opens in a
 * panel right under the selected tile's row, with a notch pointing up at
 * the tile. Tiles never change size. Every principle's text stays in the
 * DOM, so search engines and Ctrl+F can still reach it.
 *
 * The page writes each principle as <PrincipleCard icon="…"> with a Markdown
 * heading and body. PrincipleGrid reads those cards and renders them itself.
 */
export function PrincipleGrid({children, tags = false}) {
  const baseId = useId();
  const {withBaseUrl} = useBaseUrlUtils();
  const brokenLinks = useBrokenLinks();
  const gridRef = useRef(null);
  const tileRefs = useRef([]);
  const panelRef = useRef(null);
  const notchRef = useRef(null);
  // Index of the open principle, or null when all are closed (the default).
  const [selected, setSelected] = useState(null);
  const prevSelected = useRef(null);
  // Tiles per row. 4 matches the desktop layout, which is also what the
  // server renders; the real value is measured once the page loads.
  const [columns, setColumns] = useState(4);

  const principles = Children.toArray(children)
    .filter(isValidElement)
    .map((card) => {
      const {heading, body} = splitHeading(card.props.children);
      return {
        icon: card.props.icon,
        title: heading?.props.children,
        id: heading?.props.id,
        body,
      };
    });

  // The panel headings replace the theme's Heading, so register their
  // anchors the way Heading does; otherwise the build reports links to
  // them as broken.
  principles.forEach((p) => p.id && brokenLinks.collectAnchor(p.id));

  // Select the principle that a link (such as #keep-it-simple) targets.
  useEffect(() => {
    const selectIfTargeted = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const index = principles.findIndex((p) => p.id === hash);
      if (index === -1) return;
      setSelected(index);
      // The target was hidden, so the browser couldn't scroll to it.
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({block: 'center'}));
    };
    selectIfTargeted();
    window.addEventListener('hashchange', selectIfTargeted);
    return () => window.removeEventListener('hashchange', selectIfTargeted);
    // The ids come from the page source and never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Count the grid's columns now and whenever its width changes.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const measure = () => {
      const count = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      setColumns((prev) => (prev === count ? prev : count));
    };
    measure();
    if (!('ResizeObserver' in window)) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  // Point the notch at the center of the selected tile.
  useEffect(() => {
    const wasClosed = prevSelected.current === null;
    prevSelected.current = selected;
    if (selected === null) return undefined;
    const placeNotch = () => {
      const tile = tileRefs.current[selected];
      const panel = panelRef.current;
      const notch = notchRef.current;
      if (!tile || !panel || !notch) return;
      const x = tile.offsetLeft + tile.offsetWidth / 2 - panel.offsetLeft;
      notch.style.left = `${x}px`;
    };
    // When the panel opens from closed, put the notch in place at once
    // instead of sliding it in from wherever it last was.
    const notch = notchRef.current;
    if (wasClosed && notch) {
      notch.style.transition = 'none';
      placeNotch();
      notch.getBoundingClientRect(); // apply the position before re-enabling
      notch.style.transition = '';
    } else {
      placeNotch();
    }
    window.addEventListener('resize', placeNotch);
    return () => window.removeEventListener('resize', placeNotch);
  }, [selected, columns]);

  // The panel goes after the last tile in the selected tile's row. When all
  // are closed, it stays hidden after the last tile, so every principle's
  // text is still in the page for search engines and Ctrl+F.
  const last = principles.length - 1;
  const rowEnd =
    selected === null ? last : Math.min((Math.floor(selected / columns) + 1) * columns - 1, last);
  const panelId = `${baseId}-panel`;

  const items = [];
  principles.forEach((p, i) => {
    items.push(
      <button
        key={`tile-${i}`}
        ref={(el) => {
          tileRefs.current[i] = el;
        }}
        type="button"
        aria-expanded={selected === i}
        aria-controls={panelId}
        className={clsx(styles.principleTile, selected === i && styles.principleTileSelected)}
        onClick={() => setSelected((current) => (current === i ? null : i))}>
        {p.icon && <img className={styles.icon} src={withBaseUrl(p.icon)} alt="" />}
        <span>{p.title}</span>
      </button>,
    );
    if (i === rowEnd) {
      items.push(
        <div
          key="panel"
          ref={panelRef}
          id={panelId}
          className={styles.principlePanel}
          hidden={selected === null}>
          <span ref={notchRef} className={styles.notch} aria-hidden="true" />
          {principles.map((q, j) => (
            <div key={q.id ?? j} hidden={selected !== j} className={styles.principleText}>
              <h3 className={styles.principleTitle} id={q.id}>
                {q.icon && <img className={styles.icon} src={withBaseUrl(q.icon)} alt="" />}
                {q.title}
              </h3>
              {q.body}
            </div>
          ))}
        </div>,
      );
    }
  });

  return (
    // data-no-zoom: the icons are decorative, so the image lightbox skips them.
    <div ref={gridRef} className={clsx(styles.principleGrid, tags && styles.tagGrid)} data-no-zoom>
      {items}
    </div>
  );
}

/** Holds one principle's icon and Markdown; PrincipleGrid renders it. */
export function PrincipleCard({children}) {
  return children;
}

/* ---------- Timeline ---------- */

/** Vertical timeline, newest first. Each TimelineItem opens on click. */
export function Timeline({children}) {
  return <ol className={styles.timeline}>{children}</ol>;
}

/**
 * One timeline entry. The page writes it as a Markdown heading,
 * "<dates> · <role>, <company>", followed by the description. The dates
 * become a pill on the line; the role and company become a row that opens
 * the description. The description stays in the DOM when closed, so search
 * engines and Ctrl+F still reach it.
 */
export function TimelineItem({children}) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  const brokenLinks = useBrokenLinks();
  const {heading, body} = splitHeading(children);
  const headingId = heading?.props.id;
  // This h3 replaces the theme's Heading, so register its anchor the way
  // Heading does; otherwise the build reports links to it as broken.
  if (headingId) brokenLinks.collectAnchor(headingId);

  const text = textOf(heading?.props.children).trim();
  const [dates, rest = text] = text.includes(' · ') ? text.split(' · ') : ['', text];
  const comma = rest.lastIndexOf(', ');
  const role = comma === -1 ? rest : rest.slice(0, comma);
  const company = comma === -1 ? '' : rest.slice(comma + 2);

  // Open the entry when a link targets it.
  useEffect(() => {
    if (!headingId) return undefined;
    const openIfTargeted = () => {
      if (decodeURIComponent(window.location.hash.slice(1)) === headingId) setOpen(true);
    };
    openIfTargeted();
    window.addEventListener('hashchange', openIfTargeted);
    return () => window.removeEventListener('hashchange', openIfTargeted);
  }, [headingId]);

  // When open, the pill is selected and the row and description share one
  // outlined box, with an arrow on its left edge pointing at the pill.
  return (
    <li className={clsx(styles.timelineItem, open && styles.timelineItemOpen)}>
      {/* The pill toggles the entry too. It's a mouse shortcut only: the
          role row is the real control, so the pill stays out of the tab
          order and away from screen readers to avoid a duplicate. */}
      {dates && (
        <button
          type="button"
          className={styles.yearPill}
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen((v) => !v)}>
          {dates}
        </button>
      )}
      <div className={styles.timelineCard}>
        <span className={styles.timelineArrow} aria-hidden="true" />
        <h3 className={styles.timelineHeading} id={headingId}>
          <button
            type="button"
            className={styles.timelineToggle}
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((v) => !v)}>
            {/* Screen readers hear the dates too, since the pill is outside the button. */}
            {dates && <span className={styles.srOnly}>{dates}: </span>}
            <span className={styles.timelineText}>
              <span className={styles.timelineRole}>{role}</span>
              {company && (
                <span className={styles.timelineCompany}>
                  <span aria-hidden="true"> · </span>
                  <span className={styles.srOnly}>, </span>
                  {company}
                </span>
              )}
            </span>
          </button>
        </h3>
        <div id={bodyId} className={styles.timelineBody} hidden={!open}>
          {body}
        </div>
      </div>
    </li>
  );
}

/* ---------- Skills ---------- */

/**
 * Skills use the principles layout: equal tiles, and the selected group
 * opens in a box under its row with a pointer at its tile. Each group's
 * Markdown list shows as tags. On the page, write each group as
 * <SkillGroup icon="…"> with a heading, a one-line lead-in, and a list.
 */
export function SkillGrid({children}) {
  return <PrincipleGrid tags>{children}</PrincipleGrid>;
}

export const SkillGroup = PrincipleCard;

/* ---------- Call to action ---------- */

export function CallToAction({children}) {
  return <section className={styles.cta}>{children}</section>;
}
