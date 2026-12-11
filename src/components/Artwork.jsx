export default function Artwork({ kind }) {
  if (kind === "night-line") {
    return (
      <svg className="art" viewBox="0 0 800 500" role="img" aria-label="Night Line composition">
        <rect width="800" height="500" fill="#080808" />
        <path d="M40 420 C 180 420, 180 80, 360 80 S 540 420, 760 220" fill="none" stroke="#661934" strokeWidth="18" />
        <path d="M40 420 C 180 420, 180 80, 360 80 S 540 420, 760 220" fill="none" stroke="#FF3785" strokeWidth="1.5" />
        <circle cx="360" cy="80" r="7" fill="#FF3785" />
        <circle cx="40" cy="420" r="4" fill="#F5F5F5" />
        <circle cx="760" cy="220" r="4" fill="#FF8EB9" />
        <text x="56" y="60" fill="#FF8EB9" fontFamily="IBM Plex Mono" fontSize="12">
          00:41  ·  last connection
        </text>
        <text x="56" y="470" fill="#F5F5F5" fontFamily="IBM Plex Mono" fontSize="11" opacity="0.55">
          corridor  /  N14
        </text>
      </svg>
    );
  }

  if (kind === "atelier-ledger") {
    return (
      <svg className="art" viewBox="0 0 800 500" role="img" aria-label="Atelier Ledger composition">
        <rect width="800" height="500" fill="#080808" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x="48"
            y={70 + i * 44}
            width={i === 3 ? 704 : 640 - i * 18}
            height="28"
            fill={i === 3 ? "#FF3785" : i % 2 ? "#661934" : "#161616"}
            opacity={i === 3 ? 1 : 0.9}
          />
        ))}
        <text x="60" y="48" fill="#FF8EB9" fontFamily="IBM Plex Mono" fontSize="12">
          SKU  ·  cut  ·  metres
        </text>
      </svg>
    );
  }

  if (kind === "quiet-ticket") {
    return (
      <svg className="art" viewBox="0 0 800 500" role="img" aria-label="Quiet Ticket composition">
        <rect width="800" height="500" fill="#080808" />
        <rect x="90" y="70" width="620" height="360" fill="none" stroke="#F5F5F5" strokeWidth="1" />
        <line x1="90" y1="150" x2="710" y2="150" stroke="#661934" />
        <circle cx="400" cy="250" r="70" fill="none" stroke="#FF3785" strokeWidth="1.5" />
        <circle cx="400" cy="250" r="8" fill="#FF3785" />
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x="90" y={70 + i * 20} width="10" height="8" fill="#080808" stroke="#F5F5F5" strokeWidth="0.6" />
        ))}
        <text x="114" y="118" fill="#F5F5F5" fontFamily="Oswald, Arial Narrow, sans-serif" fontSize="42" fontWeight="600">
          admit one
        </text>
        <text x="114" y="400" fill="#FF8EB9" fontFamily="IBM Plex Mono" fontSize="12">
          SAT 14:00  ·  access noted
        </text>
      </svg>
    );
  }

  if (kind === "after-hours") {
    return (
      <svg className="art" viewBox="0 0 800 500" role="img" aria-label="After Hours poster">
        <rect width="800" height="500" fill="#080808" />
        <text x="48" y="210" fill="#F5F5F5" fontFamily="Oswald, Arial Narrow, sans-serif" fontSize="92" fontWeight="600">
          00:41
        </text>
        <text x="52" y="248" fill="#FF3785" fontFamily="IBM Plex Mono" fontSize="14">
          LAST  ·  N14
        </text>
        <line x1="48" y1="280" x2="280" y2="280" stroke="#661934" />
        <text x="52" y="430" fill="#FF8EB9" fontFamily="IBM Plex Mono" fontSize="12">
          poster  /  A2  ·  flyer  /  A5
        </text>
      </svg>
    );
  }

  if (kind === "cut-list") {
    return (
      <svg className="art" viewBox="0 0 800 500" role="img" aria-label="Cut List flyer">
        <rect width="800" height="500" fill="#080808" />
        <rect x="80" y="60" width="280" height="380" fill="none" stroke="#F5F5F5" strokeWidth="1" />
        <rect x="360" y="60" width="360" height="380" fill="none" stroke="#661934" strokeWidth="1" />
        {["WOOL / BLACK", "SILK / IVORY", "DENIM / INDIGO"].map((row, i) => (
          <text key={row} x="380" y={140 + i * 70} fill={i === 1 ? "#FF3785" : "#F5F5F5"} fontFamily="IBM Plex Mono" fontSize="14">
            {row}
          </text>
        ))}
        <text x="100" y="120" fill="#FF8EB9" fontFamily="Oswald, Arial Narrow, sans-serif" fontSize="36" fontWeight="600">
          CUT
        </text>
        <text x="100" y="400" fill="#F5F5F5" fontFamily="IBM Plex Mono" fontSize="12" opacity="0.6">
          flyer  ·  two inks
        </text>
      </svg>
    );
  }

  return (
    <svg className="art" viewBox="0 0 800 500" role="img" aria-label="Room Four poster">
      <rect width="800" height="500" fill="#080808" />
      <text
        x="400"
        y="310"
        fill="transparent"
        stroke="#FF3785"
        strokeWidth="2"
        fontFamily="Oswald, Arial Narrow, sans-serif"
        fontSize="240"
        fontWeight="600"
        textAnchor="middle"
      >
        4
      </text>
      <text x="56" y="70" fill="#F5F5F5" fontFamily="IBM Plex Mono" fontSize="12">
        ROOM FOUR  ·  SAT 14:00
      </text>
      <text x="56" y="460" fill="#FF8EB9" fontFamily="IBM Plex Mono" fontSize="12">
        poster and flyer, same three lines
      </text>
    </svg>
  );
}
