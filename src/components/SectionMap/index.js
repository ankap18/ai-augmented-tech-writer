import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useCurrentSidebarCategory} from '@docusaurus/plugin-content-docs/client';
import styles from './styles.module.css';

/*
 * A branching map of the current sidebar category, read from the sidebar
 * itself, so new pages show up without editing this component.
 *
 * - The category is the root node on the left.
 * - Its items branch to the right, and their items one level further.
 * - Deeper categories (like an API reference) show their pages as small
 *   chips inside their node, so the map stays three columns wide.
 *
 * It's a nested list underneath, so screen readers get a normal outline.
 * Connector lines are drawn in CSS (styles.module.css).
 */

const MAX_COLUMN_DEPTH = 2;

function countPages(item) {
  if (item.type !== 'category') return 1;
  return (item.href ? 1 : 0) + item.items.reduce((n, child) => n + countPages(child), 0);
}

function NodeIcon({item}) {
  const src = item.customProps?.card_icon;
  const url = useBaseUrl(src ?? '');
  if (!src) return null;
  return (
    <img
      className={clsx(styles.icon, item.customProps?.card_icon_invert_dark && styles.iconInvertDark)}
      src={url}
      alt=""
    />
  );
}

// Endpoints get `className: 'api-method <method>'` in sidebars.js; the class
// order isn't kept ("post api-method"), so look for a known method name.
const API_METHODS = ['get', 'post', 'put', 'patch', 'delete'];

function apiMethod(item) {
  const classes = item.className?.split(/\s+/) ?? [];
  if (!classes.includes('api-method')) return null;
  return classes.find((c) => API_METHODS.includes(c)) ?? null;
}

function Chips({items}) {
  return (
    <ul className={styles.chips}>
      {items.map((child) => {
        const method = apiMethod(child);
        return (
          <li key={child.href ?? child.label}>
            <Link
              to={child.href}
              className={clsx(styles.chip, method && `api-method ${method}`)}
              title={child.label}
              aria-label={method ? `${method.toUpperCase()}: ${child.label}` : child.label}>
              {method ?? child.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Node({item, depth}) {
  const isCategory = item.type === 'category';
  const showChips = isCategory && depth >= MAX_COLUMN_DEPTH && item.items.length > 0;
  const count = isCategory ? countPages(item) : null;

  const label = (
    <>
      <NodeIcon item={item} />
      <span className={styles.label}>{item.label}</span>
      {count !== null && !showChips && (
        <span className={styles.count} aria-label={`${count} pages`}>
          {count}
        </span>
      )}
    </>
  );

  // A node with chips is a card: its title link and the chip links sit side
  // by side, because links can't be nested.
  if (showChips) {
    return (
      <div className={clsx(styles.node, styles.card, isCategory && styles.category)}>
        <Link to={item.href} className={styles.cardTitle}>
          {label}
        </Link>
        <Chips items={item.items} />
      </div>
    );
  }

  return (
    <Link to={item.href} className={clsx(styles.node, isCategory && styles.category)}>
      {label}
    </Link>
  );
}

function Branch({item, depth}) {
  const hasColumn =
    item.type === 'category' && depth < MAX_COLUMN_DEPTH && item.items.length > 0;
  return (
    <li className={clsx(styles.branch, depth === 1 && styles.level1)}>
      <Node item={item} depth={depth} />
      {hasColumn && (
        <ul className={styles.children}>
          {item.items.map((child) => (
            <Branch key={child.href ?? child.label} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function SectionMap() {
  const category = useCurrentSidebarCategory();
  // Pages under this one; the current page itself doesn't count.
  const total = countPages(category) - (category.href ? 1 : 0);

  return (
    <nav className={styles.map} aria-label={`${category.label} section map`}>
      <ul className={styles.tree}>
        <li className={styles.branch}>
          <span className={clsx(styles.node, styles.root)} aria-current="page">
            <span className={styles.label}>{category.label}</span>
            <span className={styles.count} aria-label={`${total} pages`}>
              {total}
            </span>
          </span>
          <ul className={styles.children}>
            {category.items.map((item) => (
              <Branch key={item.href ?? item.label} item={item} depth={1} />
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
}
