const COUNT = 80;

function rand(i, salt) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function moteStyle(i) {
  const n = rand(i, 1);
  const duration = 11 + rand(i, 2) * 22;
  const drift = (rand(i, 5) - 0.5) * 160;

  return {
    "--size": `${n < 0.12 ? 3 : n < 0.55 ? 1 : 2}px`,
    "--dur": `${duration}s`,
    "--delay": `${-(rand(i, 3) * duration)}s`,
    "--left": `${rand(i, 4) * 100}%`,
    "--peak": 0.4 + rand(i, 6) * 0.5,
    "--x1": `${drift * 0.35 + (rand(i, 7) - 0.5) * 70}px`,
    "--x2": `${drift * -0.25 + (rand(i, 8) - 0.5) * 90}px`,
    "--x3": `${drift * 0.7 + (rand(i, 9) - 0.5) * 80}px`,
    "--x4": `${drift + (rand(i, 10) - 0.5) * 50}px`,
    "--y1": `${20 + rand(i, 11) * 18}vh`,
    "--y2": `${44 + rand(i, 12) * 20}vh`,
    "--y3": `${76 + rand(i, 13) * 16}vh`,
  };
}

export default function Glow() {
  return (
    <div className="motes" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <i key={i} className={rand(i, 14) < 0.34 ? "is-pink" : ""} style={moteStyle(i)} />
      ))}
    </div>
  );
}
