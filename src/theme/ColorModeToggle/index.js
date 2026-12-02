import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import IconLightMode from '@theme/Icon/LightMode';
import IconDarkMode from '@theme/Icon/DarkMode';
import IconSystemColorMode from '@theme/Icon/SystemColorMode';
import styles from './styles.module.css';

/*
 * Color mode dropdown, in place of Docusaurus's click-to-cycle button.
 * Same props as the original: `value` is null (System), 'light', or 'dark',
 * and `onChange` takes one of those. System is the default on a first visit
 * because themeConfig.colorMode.respectPrefersColorScheme is true.
 *
 * The button renders all three icons, and CSS shows the one that matches
 * [data-theme-choice] on <html>, so the right icon shows before React loads.
 */

const OPTIONS = [
  {value: 'light', label: 'Light', Icon: IconLightMode},
  {value: 'dark', label: 'Dark', Icon: IconDarkMode},
  {value: null, label: 'System', Icon: IconSystemColorMode},
];

function labelFor(value) {
  return OPTIONS.find((o) => o.value === value)?.label ?? 'System';
}

function ColorModeToggle({className, buttonClassName, value, onChange}) {
  const isBrowser = useIsBrowser();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const itemRefs = useRef([]);

  // Close on a click outside or on Escape (focus goes back to the button).
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // When the menu opens, focus the current choice.
  useEffect(() => {
    if (!open) return;
    const current = OPTIONS.findIndex((o) => o.value === value);
    itemRefs.current[current >= 0 ? current : 0]?.focus();
  }, [open, value]);

  const choose = (next) => {
    onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  // Arrow keys move between items, wrapping around; Home and End jump.
  const onMenuKeyDown = (e) => {
    const items = itemRefs.current;
    const i = items.indexOf(document.activeElement);
    const moves = {
      ArrowDown: (i + 1) % items.length,
      ArrowUp: (i - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (e.key in moves) {
      e.preventDefault();
      items[moves[e.key]]?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={clsx(styles.toggle, className)}>
      <button
        ref={buttonRef}
        className={clsx(
          'clean-btn',
          styles.toggleButton,
          !isBrowser && styles.toggleButtonDisabled,
          buttonClassName,
        )}
        type="button"
        onClick={() => setOpen((o) => !o)}
        disabled={!isBrowser}
        title={`Color mode: ${labelFor(value)}`}
        aria-label={`Color mode: ${labelFor(value)}`}
        aria-haspopup="menu"
        aria-expanded={open}>
        <IconLightMode
          aria-hidden
          className={clsx(styles.toggleIcon, styles.lightToggleIcon)}
        />
        <IconDarkMode
          aria-hidden
          className={clsx(styles.toggleIcon, styles.darkToggleIcon)}
        />
        <IconSystemColorMode
          aria-hidden
          className={clsx(styles.toggleIcon, styles.systemToggleIcon)}
        />
      </button>
      {open && (
        <ul className={styles.menu} role="menu" aria-label="Color mode" onKeyDown={onMenuKeyDown}>
          {OPTIONS.map(({value: optionValue, label, Icon}, i) => {
            const selected = optionValue === value;
            return (
              <li key={label} role="none">
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  className={clsx('clean-btn', styles.item, selected && styles.itemSelected)}
                  onClick={() => choose(optionValue)}>
                  <Icon aria-hidden className={styles.itemIcon} />
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default React.memo(ColorModeToggle);
