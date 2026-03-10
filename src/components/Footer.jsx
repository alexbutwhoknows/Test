import './Footer.css';

const SOCIAL_LINKS = ['YouTube', 'Instagram', 'SoundCloud'];

export default function Footer() {
  return (
    <footer className="footer">
      {SOCIAL_LINKS.map((name) => (
        <a key={name} href="#" className="social-link">
          {name}
        </a>
      ))}
    </footer>
  );
}
