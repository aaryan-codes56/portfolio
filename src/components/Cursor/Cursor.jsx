import { useEffect, useState } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './Cursor.css';

const TRAIL = { stiffness: 520, damping: 38, mass: 0.5 };
const NATIVE = 'input, textarea, select, video';
const INTERACTIVE = 'a, button, label, [role="button"]';

function describe(target) {
  if (!(target instanceof Element)) return { mode: 'default' };
  if (target.closest(NATIVE)) return { mode: 'native' };
  const labelled = target.closest('[data-cursor]');
  if (labelled) return { mode: 'label', label: labelled.dataset.cursor };
  if (target.closest(INTERACTIVE)) return { mode: 'link' };
  return { mode: 'default' };
}

function CursorLayer() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const trailX = useSpring(x, TRAIL);
  const trailY = useSpring(y, TRAIL);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [target, setTarget] = useState({ mode: 'default' });

  useEffect(() => {
    const root = document.documentElement;
    let shown = false;

    const show = (event) => {
      if (shown) return;
      shown = true;
      // Start the ring at the pointer instead of flying in from the corner.
      trailX.jump(event.clientX);
      trailY.jump(event.clientY);
      // The system cursor goes only once its replacement is on screen.
      root.classList.add('has-cursor');
      setVisible(true);
    };
    const hide = () => {
      shown = false;
      root.classList.remove('has-cursor');
      setVisible(false);
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      show(event);
    };
    // Also fires when content scrolls under a still pointer.
    const over = (event) => {
      const next = describe(event.target);
      setTarget((current) => (current.mode === next.mode && current.label === next.label ? current : next));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('blur', hide);
    root.addEventListener('mouseleave', hide);

    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('blur', hide);
      root.removeEventListener('mouseleave', hide);
    };
  }, [x, y, trailX, trailY]);

  const state = `cursor--${target.mode} ${visible ? 'is-visible' : ''} ${pressed ? 'is-pressed' : ''}`;

  return (
    <div aria-hidden="true">
      <m.div className={`cursor cursor--blend ${state}`} style={{ x: trailX, y: trailY }}>
        <span className="cursor__ring" />
      </m.div>
      <m.div className={`cursor cursor--blend ${state}`} style={{ x, y }}>
        <span className="cursor__dot" />
      </m.div>
      <m.div className={`cursor ${state}`} style={{ x: trailX, y: trailY }}>
        <span className="cursor__label">{target.label}</span>
      </m.div>
    </div>
  );
}

// Dot and trailing ring for mouse users. Touch and reduced motion keep the system cursor.
export default function Cursor() {
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduceMotion = useReducedMotion();

  return hasMouse && !reduceMotion ? <CursorLayer /> : null;
}
