import './VideoItem.css';
import { VideoPlayer } from './ui/video-thumbnail-player';

const RICK_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

// Dark placeholder with COMING SOON text in project colors
const COMING_SOON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%231a0b1f'/%3E%3Ctext x='400' y='195' font-family='Impact%2C Arial Black%2C sans-serif' font-size='68' fill='%23d82799' text-anchor='middle' dominant-baseline='middle'%3ECOMING%3C/text%3E%3Ctext x='400' y='275' font-family='Impact%2C Arial Black%2C sans-serif' font-size='68' fill='%23d82799' text-anchor='middle' dominant-baseline='middle'%3ESOON%3C/text%3E%3C/svg%3E";

export default function VideoItem({ duration, title }) {
  return (
    <VideoPlayer
      className="video-item"
      thumbnailUrl={COMING_SOON}
      videoUrl={RICK_URL}
      title={title}
      duration={duration}
    />
  );
}
