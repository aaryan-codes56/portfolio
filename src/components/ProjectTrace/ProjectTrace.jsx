import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import './ProjectTrace.css';

const STEP_MS = 2600;

// Steps through a real request path from the project's code. Plays through once
// when it scrolls into view, and stops for good as soon as the reader takes over.
export default function ProjectTrace({ steps, title }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [taken, setTaken] = useState(false);
  const inView = useInView(root, { amount: 0.7 });
  const reduceMotion = useReducedMotion();
  const last = steps.length - 1;
  const playing = inView && !taken && !reduceMotion && active < last;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setActive((step) => Math.min(step + 1, last)), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, active, last]);

  const select = (index) => {
    setTaken(true);
    setActive(index);
  };

  return (
    <div className="trace" ref={root} onPointerEnter={(event) => event.pointerType === 'mouse' && setTaken(true)}>
      <ol
        className="trace__rail"
        style={{ '--progress': active / last, '--steps': steps.length }}
        aria-label={`How ${title} works, step by step`}
      >
        {steps.map((step, index) => (
          <li key={step.label}>
            <button
              type="button"
              className={`trace__step ${index <= active ? 'is-reached' : ''}`}
              aria-current={index === active ? 'step' : undefined}
              onPointerEnter={(event) => event.pointerType === 'mouse' && select(index)}
              onFocus={() => select(index)}
              onClick={() => select(index)}
            >
              <span className="trace__dot" />
              <span className="trace__label">{step.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="trace__panel">
        {steps.map((step, index) => (
          <div className={`trace__detail ${index === active ? 'is-visible' : ''}`} key={step.label} aria-hidden={index !== active}>
            <code>{step.code}</code>
            <p>{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
