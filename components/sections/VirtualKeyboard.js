'use client';

import { useEffect, useRef } from 'react';
import { KEY_ROWS, KEY_WIDTHS } from '@/lib/constants';
import { useStore } from '@/lib/store';
import { playKey, resumeAudio } from '@/lib/sound';

const LABELS = {
  esc: 'Esc',
  bsp: '⌫',
  tab: 'Tab',
  caps: 'Caps',
  enter: 'Enter',
  shift: 'Shift',
  shift2: 'Shift',
  ctrl: 'Ctrl',
  alt: 'Alt',
  fn: 'Fn',
  menu: '≡',
  space: '',
  '\\': '\\',
};

function physicalToId(e) {
  const k = e.key;
  if (k === ' ') return 'space';
  if (k === 'Enter') return 'enter';
  if (k === 'Backspace') return 'bsp';
  if (k === 'Tab') return 'tab';
  if (k === 'CapsLock') return 'caps';
  if (k === 'Shift') return 'shift';
  if (k === 'Control') return 'ctrl';
  if (k === 'Alt') return 'alt';
  if (k === 'Escape') return 'esc';
  const lower = k.length === 1 ? k.toLowerCase() : null;
  return lower;
}

export default function VirtualKeyboard() {
  const boardRef = useRef(null);
  const refs = useRef({});
  const timers = useRef({});

  const press = (id) => {
    if (!id) return;
    const el = refs.current[id];
    if (!el) return;
    el.classList.add('is-pressed');
    clearTimeout(timers.current[id]);
    timers.current[id] = setTimeout(() => el.classList.remove('is-pressed'), 130);
    resumeAudio();
    playKey(useStore.getState().switchType.id);
    useStore.getState().pressKey(id);
  };

  // pointer (delegated) + physical keyboard
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const onDown = (e) => {
      const t = e.target.closest('[data-key]');
      if (t) press(t.dataset.key);
    };
    const onKey = (e) => {
      if (e.repeat) return;
      const id = physicalToId(e);
      if (id && refs.current[id]) {
        press(id);
      }
    };
    board.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      board.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the board glow synced to the active switch / RGB colour
  useEffect(() => {
    let last = '';
    const apply = (s) => {
      const c = s.colorway ? s.colorway.accent : s.switchType.color;
      if (c !== last && boardRef.current) {
        last = c;
        boardRef.current.style.setProperty('--glow', c);
      }
    };
    apply(useStore.getState());
    return useStore.subscribe(apply);
  }, []);

  return (
    <div className="vk-stage w-full">
      <div ref={boardRef} className="vk-board mx-auto w-full max-w-3xl">
        {KEY_ROWS.map((row, ri) => (
          <div className="vk-row" key={ri}>
            {row.map((id) => {
              const w = KEY_WIDTHS[id] || 1;
              const label = LABELS[id] ?? id.toUpperCase();
              return (
                <button
                  key={id}
                  data-key={id}
                  data-cursor
                  ref={(el) => (refs.current[id] = el)}
                  className="vk-key"
                  style={{ flex: `${w} 1 0`, minWidth: 0 }}
                  aria-label={id}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
