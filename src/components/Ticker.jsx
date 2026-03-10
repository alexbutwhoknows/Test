import './Ticker.css';

const TICKER_TEXT =
  'NO POLISH REQUIRED // HIGH ENERGY BROADCAST // RAW FOOTAGE ONLY // TRANSMISSION ACTIVE // NO POLISH REQUIRED // HIGH ENERGY BROADCAST // RAW FOOTAGE ONLY // TRANSMISSION ACTIVE //';

export default function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker">{TICKER_TEXT}</div>
    </div>
  );
}
