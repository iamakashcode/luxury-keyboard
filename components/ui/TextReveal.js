'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Word-masked scroll reveal. Each word rides up out of an overflow mask.
export default function TextReveal({
  text = '',
  as: Tag = 'div',
  className = '',
  wordClassName = '',
  stagger = 0.06,
  duration = 1.05,
  delay = 0,
  start = 'top 82%',
  once = true,
  trigger,
}) {
  const ref = useRef(null);
  const words = String(text).split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inners = el.querySelectorAll('[data-word] > span');
    const ctx = gsap.context(() => {
      gsap.set(inners, { yPercent: 115 });
      gsap.to(inners, {
        yPercent: 0,
        duration,
        delay,
        ease: 'power4.out',
        stagger,
        scrollTrigger: {
          trigger: trigger || el,
          start,
          once,
        },
      });
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          data-word
          className={`inline-block overflow-hidden align-bottom ${wordClassName}`}
          style={{ verticalAlign: 'bottom' }}
        >
          <span className="inline-block will-change-transform">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
