import './VideoItem.css';

export default function VideoItem({ episode, duration, title, imgSrc, imgAlt }) {
  return (
    <article className="video-item">
      <img src={imgSrc} alt={imgAlt} className="video-img" />
      <div className="video-meta">
        <div className="meta-top">
          <span className="badge">{episode}</span>
          <span className="duration">{duration}</span>
        </div>
        <h3
          className="video-title"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
    </article>
  );
}
