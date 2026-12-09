export default function Header({ step, total }) {
  return (
    <header className="header">
      <span>The Price of Remembering</span>
      <span className="muted">
        {step === 0
          ? `Overview · ${total} photos`
          : `Photo ${step} of ${total}`}
      </span>
    </header>
  );
}
