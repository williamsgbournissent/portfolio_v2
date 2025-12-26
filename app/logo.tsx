export default function Logo() {
  return (
    <svg
      width="200"
      height="60"
      viewBox="0 0 200 60"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="williams·b"
    >
      <style>{`
      text {
        font-family: system-ui, -apple-system, BlinkMacSystemFont,
                     "Segoe UI", Roboto, Ubuntu, sans-serif;
        font-size: 32px;
        letter-spacing: 0.08em;
        fill: currentColor;
      }
    `}</style>

      <text x="0" y="40">
        williams
      </text>
      <circle cx="150" cy="32" r="3" fill="currentColor" />
      <text x="165" y="40">
        b
      </text>
    </svg>
  );
}
