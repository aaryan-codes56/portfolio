import { useRef } from 'react';
import { m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import portrait from '../../assets/portrait.webp';
import { site } from '../../data/site';
import Button from '../Button/Button';
import { Icon } from '../Icon/Icon';
import './Hero.css';

const FOLLOW = { stiffness: 110, damping: 22, mass: 0.6 };
const MAX_TILT = 7;

export default function Hero() {
  const section = useRef(null);
  const reduceMotion = useReducedMotion();

  // Pointer position within the hero, from 0 to 1.
  const px = useMotionValue(0.72);
  const py = useMotionValue(0.4);
  const x = useSpring(px, FOLLOW);
  const y = useSpring(py, FOLLOW);

  const rotateY = useTransform(x, [0, 1], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(y, [0, 1], [MAX_TILT, -MAX_TILT]);
  const left = useTransform(x, (value) => `${value * 100}%`);
  const top = useTransform(y, (value) => `${value * 100}%`);
  const light = useMotionTemplate`radial-gradient(22rem circle at ${left} ${top}, #000, transparent)`;

  const follow = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = section.current.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width);
    py.set((event.clientY - box.top) / box.height);
  };

  return (
    <section className="hero" ref={section} onPointerMove={follow}>
      <div className="hero__field" aria-hidden="true">
        <m.div className="hero__field-lit" style={{ maskImage: light, WebkitMaskImage: light }} />
      </div>

      <div className="page hero__inner">
        <div className="hero__text">
          <h1 className="hero__name">
            {site.name.split(' ').map((word, index) => (
              <span className="hero__word" key={word}>
                <span style={{ '--delay': `${index * 90}ms` }}>{word}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="hero__headline hero__rise" style={{ '--delay': '260ms' }}>{site.headline}</p>
          <p className="hero__intro hero__rise" style={{ '--delay': '340ms' }}>{site.intro}</p>

          <div className="hero__actions hero__rise" style={{ '--delay': '420ms' }}>
            <Button href="#work" magnetic>View projects</Button>
            <Button href={site.resume} download variant="secondary" magnetic>
              Download resume <Icon name="download" />
            </Button>
          </div>

          <ul className="hero__social hero__rise" style={{ '--delay': '500ms' }}>
            <li><a className="text-link" href={site.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="text-link" href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="text-link" href={site.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
          </ul>
        </div>

        <div className="hero__portrait">
          <m.img
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            src={portrait}
            width="720"
            height="720"
            alt="Portrait of Aaryan Krishna"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
