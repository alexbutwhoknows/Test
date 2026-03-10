import './VideoGrid.css';
import VideoItem from './VideoItem';

const TRANSMISSIONS = [
  {
    episode: 'EP. 042',
    duration: '18:45',
    title: 'Subculture<br>Bleed',
    imgSrc: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'Crowd at night',
  },
  {
    episode: 'EP. 041',
    duration: '22:10',
    title: 'Synthetic<br>Nights',
    imgSrc: 'https://images.pexels.com/photos/2114365/pexels-photo-2114365.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'Neon lights in dark room',
  },
  {
    episode: 'EP. 040',
    duration: '45:00',
    title: 'Hardware<br>Only',
    imgSrc: 'https://images.pexels.com/photos/3052305/pexels-photo-3052305.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'DJ equipment close up',
  },
  {
    episode: 'EP. 039',
    duration: '12:30',
    title: 'Signal<br>Loss',
    imgSrc: 'https://images.pexels.com/photos/2034851/pexels-photo-2034851.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'Abstract light trails',
  },
  {
    episode: 'EP. 038',
    duration: '08:15',
    title: 'Concrete<br>Echo',
    imgSrc: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'Underground tunnel',
  },
  {
    episode: 'EP. 037',
    duration: '55:20',
    title: 'Terminal<br>State',
    imgSrc: 'https://images.pexels.com/photos/1445696/pexels-photo-1445696.jpeg?auto=compress&cs=tinysrgb&w=800',
    imgAlt: 'Silhouette against bright screen',
  },
];

export default function VideoGrid() {
  return (
    <section className="video-section">
      <h2 className="grid-header">Latest Transmissions</h2>
      <div className="video-grid">
        {TRANSMISSIONS.map((item) => (
          <VideoItem key={item.episode} {...item} />
        ))}
      </div>
    </section>
  );
}
