// Resolves image names in projects.js to the hashed files Vite emits.
const files = import.meta.glob('../assets/projects/*-{720,1080,1440}.webp', { eager: true, import: 'default' });

const WIDTHS = [720, 1080, 1440];

const fileFor = (name, width) => files[`../assets/projects/${name}-${width}.webp`];

export function imageSources(name) {
  return {
    src: fileFor(name, 1440),
    srcSet: WIDTHS.map((width) => `${fileFor(name, width)} ${width}w`).join(', '),
  };
}

const videos = import.meta.glob('../assets/videos/*.mp4', { eager: true, import: 'default' });

export const videoSource = (name) => videos[`../assets/videos/${name}.mp4`];
