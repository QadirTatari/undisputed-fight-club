import { TICKER_TEXT } from "../data/content";

export default function Ticker() {
  const half = (
    <div className="ticker-half">
      {[0, 1, 2].map((i) => (
        <span key={i} className="ticker-item">
          {TICKER_TEXT}
        </span>
      ))}
    </div>
  );
  return (
    <div className="ticker-band" aria-hidden="true">
      <div className="ticker">
        {half}
        {half}
      </div>
    </div>
  );
}