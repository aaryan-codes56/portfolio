import { imageSources, videoSource } from '../../data/projectMedia';
import './DemoVideo.css';

// Screen recording of a project. Nothing downloads until the visitor presses play.
export default function DemoVideo({ video }) {
  return (
    <figure className="demo-video" id="demo">
      <video
        src={videoSource(video.name)}
        poster={imageSources(video.poster).src}
        width={video.width}
        height={video.height}
        aria-label={video.alt}
        controls
        muted
        playsInline
        preload="none"
      />
      <figcaption>{video.caption}</figcaption>
    </figure>
  );
}
