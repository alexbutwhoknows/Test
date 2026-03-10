import './Ticker.css';

const TICKER_TEXT =
  'COMING SOON // COMING SOON // COMING SOON // COMING SOON // COMING SOON // COMING SOON // COMING SOON // COMING SOON //';

export default function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker">{TICKER_TEXT}</div>
    </div>
  );
}
