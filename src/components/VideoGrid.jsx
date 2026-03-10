import './VideoGrid.css';
import VideoItem from './VideoItem';

const TRANSMISSIONS = [
  { duration: 'XX:XX', title: 'Subculture<br>Bleed' },
  { duration: 'XX:XX', title: 'Synthetic<br>Nights' },
  { duration: 'XX:XX', title: 'Hardware<br>Only' },
  { duration: 'XX:XX', title: 'Signal<br>Loss' },
  { duration: 'XX:XX', title: 'Concrete<br>Echo' },
  { duration: 'XX:XX', title: 'Terminal<br>State' },
];

export default function VideoGrid() {
  return (
    <section className="video-section">
      <h2 className="grid-header">Latest Uploads</h2>
      <div className="video-grid">
        {TRANSMISSIONS.map((item) => (
          <VideoItem key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
