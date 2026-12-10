import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

/*
 * The AI head logo as inline SVG, so CSS can animate its parts.
 * Same drawing as static/img/ai-head.svg (happy eye).
 *
 * On hover or keyboard focus of the navbar brand (or the icon itself):
 * the wires breathe in and out, the smile widens, and blue ripples
 * spread from the end nodes. Everything eases in and settles back.
 * Lines use currentColor, so the icon follows the theme's text color;
 * ripples use --ifm-color-primary. styles.module.css explains the motion.
 *
 * Pass `label` for a meaningful icon; without it the icon is decorative.
 */
export default function AiHeadIcon({className, label}) {
  const a11y = label
    ? {role: 'img', 'aria-label': label}
    : {'aria-hidden': true, focusable: 'false'};
  return (
    <svg
      className={clsx(styles.head, className)}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...a11y}>
      <path className={clsx(styles.wire, styles.top)} d="M5.124 4.45H10.498" />
      <path className={clsx(styles.wire, styles.stub)} d="M7.061 8.45H10.498" />
      <path className={clsx(styles.wire, styles.mid)} d="M3.75 11.95H10.498" />
      <path className={clsx(styles.wire, styles.bot)} d="M5.125 19.45H10.498" />
      <path className={styles.hook} d="M5.624 15.95h2v3.494" />
      <g className={clsx(styles.node, styles.top)}>
        <circle className={styles.ring} cx="3.624" cy="4.45" r="1.5" />
        <circle cx="3.624" cy="4.45" r="1.5" />
      </g>
      <g className={clsx(styles.node, styles.mid)}>
        <circle className={styles.ring} cx="2.25" cy="11.95" r="1.5" />
        <circle cx="2.25" cy="11.95" r="1.5" />
      </g>
      <g className={clsx(styles.node, styles.bot)}>
        <circle className={styles.ring} cx="3.624" cy="19.45" r="1.5" />
        <circle cx="3.624" cy="19.45" r="1.5" />
      </g>
      <path d="M10.498 0.95c8.1 0 9.8 6.6 12.7 14.1 0.2 0.6 -0.2 1.2 -0.8 1.2h-2.1v3.4c0 1.9 -1.5 3.4 -3.4 3.4h-6.4V0.95Z" />
      <path className={styles.smile} d="M17.297 17.45c0.5 1 2 1 3 1" />
      <path d="M15.9 11.3c0.5-0.75 1.4-0.75 1.9 0" />
    </svg>
  );
}
