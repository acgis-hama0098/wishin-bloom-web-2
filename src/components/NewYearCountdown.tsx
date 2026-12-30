import { useEffect, useState } from "react";
import "./NewYearCountdown.css";

const TARGET = new Date("2027-01-01T00:00:00-05:00").getTime();

const NewYearCountdown = () => {
  const [remaining, setRemaining] = useState(
    Math.max(0, TARGET - Date.now())
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, TARGET - Date.now()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const seconds = Math.floor(remaining / 1000);

  const units = [
    { label: "Days", value: Math.floor(seconds / 86400) },
    { label: "Hours", value: Math.floor(seconds / 3600) % 24 },
    { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds % 60 },
  ];

  return (
    <section className="new-year-countdown">
      <div className="ny-fireworks" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="ny-content">
        <p className="ny-brand">✦ WishIN Bloom ✦</p>

        <p className="ny-subtitle">
          {remaining > 0 ? "THE COUNTDOWN TO" : "HAPPY NEW YEAR"}
        </p>

        <h1 className="ny-year">2027</h1>

        {remaining > 0 && (
          <div className="ny-timer">
            {units.map(({ label, value }) => (
              <div className="ny-time-box" key={label}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}

        <h2>New Year. New Wishes. New Beginnings.</h2>

        <p className="ny-message">
          Thank you for supporting our small business and
          being part of our journey. Wishing you a beautiful
          and joyful 2027!
        </p>

        <p className="ny-signature">With love, WishIN Bloom</p>
      </div>
    </section>
  );
};

export default NewYearCountdown;


