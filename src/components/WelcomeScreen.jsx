export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome">
      <div className="welcome__decor welcome__decor--1" />
      <div className="welcome__decor welcome__decor--2" />
      <div className="welcome__decor welcome__decor--3" />
      <div className="welcome__decor welcome__decor--4" />
      <div className="welcome__decor welcome__decor--5" />

      <div className="welcome__content">
        <h1 className="welcome__greeting">
          Hi, Goody <span className="welcome__wave">👋</span>
        </h1>
        <p className="welcome__subheadline">
          Let&apos;s make today a little more organized.
        </p>
        <p className="welcome__support">
          Capture your tasks, track your progress, and celebrate small wins.
        </p>
        <button className="welcome__cta" onClick={onStart}>
          <span>Start Planning</span>
          <svg className="welcome__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      <div className="welcome__dots">
        <span className="welcome__dot welcome__dot--active" />
        <span className="welcome__dot" />
      </div>
    </div>
  );
}
