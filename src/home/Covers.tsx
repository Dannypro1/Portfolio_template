import type { CoverKind } from './data';

// Typographic SVG covers for projects that have no screenshot yet.
const FONT = 'Bricolage Grotesque, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Consolas, monospace';
const BONE = '#ECEAE4';
const PERI = '#8B9BFF';
const LINE = '#2c303d';

export function Cover({ kind }: { kind: CoverKind }) {
  if (kind === 'siem') {
    // A wall of log lines, with a camera viewfinder framing the one that doesn't belong.
    const rows = Array.from({ length: 11 }, (_, i) => i);
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="600" fill="#0B0D14" />
        <g fontFamily={MONO} fontSize="15">
          {rows.map(i => {
            const y = 150 + i * 34;
            const hit = i === 5;
            return (
              <g key={i} opacity={hit ? 1 : 0.55 - Math.abs(i - 5) * 0.04}>
                <text x="64" y={y} fill={hit ? PERI : '#5d6273'}>{`09:4${i}:1${i}`}</text>
                <text x="190" y={y} fill={hit ? BONE : '#5d6273'}>
                  {hit ? 'sshd  authentication failure  user=root' : i % 3 ? 'sshd  accepted publickey  user=ops' : 'cron  session opened  user=backup'}
                </text>
              </g>
            );
          })}
        </g>
        <g stroke={PERI} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M40 304v-24h24M760 304v-24h-24M40 316v24h24M760 316v24h-24" />
        </g>
        <circle cx="744" cy="68" r="8" fill="#FF5C5C" />
        <text x="720" y="74" textAnchor="end" fontFamily={MONO} fontSize="14" fill="#8a8e99">REC</text>
        <text x="48" y="80" fontFamily={FONT} fontSize="44" fontWeight="700" fill={BONE} letterSpacing="-2">siem lab</text>
        <text x="48" y="552" fontFamily={MONO} fontSize="16" fill="#8a8e99">rule 5710 · level 5 · alert raised</text>
      </svg>
    );
  }

  if (kind === 'hardening') {
    const steps = ['disable root ssh login', 'enforce key-only auth', 'ufw default deny', 'fail2ban enabled', 'audit sudoers', 'radius: central auth'];
    return (
      <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="800" fill="#12141B" />
        <text x="48" y="96" fontFamily={FONT} fontSize="52" fontWeight="700" fill={BONE} letterSpacing="-2">harden.sh</text>
        <text x="48" y="140" fontFamily={MONO} fontSize="16" fill="#8a8e99">$ sudo ./harden.sh --all</text>
        <g fontFamily={MONO} fontSize="19">
          {steps.map((s, i) => (
            <g key={s} transform={`translate(48 ${230 + i * 72})`}>
              <rect width="40" height="40" rx="10" fill={i === steps.length - 1 ? PERI : 'none'} stroke={i === steps.length - 1 ? PERI : LINE} strokeWidth="2" />
              <path d="M11 21l7 7 12-14" stroke={i === steps.length - 1 ? '#090A0F' : PERI} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="64" y="27" fill={BONE} opacity={0.9}>{s}</text>
            </g>
          ))}
        </g>
        <text x="48" y="720" fontFamily={MONO} fontSize="16" fill={PERI}>6/6 checks passed</text>
      </svg>
    );
  }

  if (kind === 'aiep') {
    // Three hubs (academia, innovation, funding) linked by many small projects.
    const hubs = [
      { x: 170, y: 300, label: 'academia' },
      { x: 470, y: 220, label: 'innovation' },
      { x: 400, y: 560, label: 'funding' },
    ];
    const dots = [[260, 420], [330, 330], [300, 190], [560, 380], [520, 470], [220, 560], [600, 640], [150, 680], [560, 130]];
    return (
      <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="800" fill="#141A2E" />
        <g stroke={LINE} strokeWidth="1.5">
          {dots.flatMap(([x, y], i) => hubs.map((h, j) => (i + j) % 2 ? null : <line key={`${i}-${j}`} x1={x} y1={y} x2={h.x} y2={h.y} />))}
        </g>
        <g stroke={PERI} strokeWidth="2">
          <line x1={hubs[0].x} y1={hubs[0].y} x2={hubs[1].x} y2={hubs[1].y} />
          <line x1={hubs[1].x} y1={hubs[1].y} x2={hubs[2].x} y2={hubs[2].y} />
          <line x1={hubs[2].x} y1={hubs[2].y} x2={hubs[0].x} y2={hubs[0].y} />
        </g>
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill="#5d6273" />)}
        {hubs.map(h => (
          <g key={h.label}>
            <circle cx={h.x} cy={h.y} r="30" fill={PERI} />
            <text x={h.x} y={h.y + 60} textAnchor="middle" fontFamily={MONO} fontSize="16" fill={BONE}>{h.label}</text>
          </g>
        ))}
        <text x="48" y="96" fontFamily={FONT} fontSize="64" fontWeight="700" fill={BONE} letterSpacing="-3">AIEP</text>
      </svg>
    );
  }

  if (kind === 'eyelens')
    return (
      <svg viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="550" fill="#1A1712" />
        <g fill="none" stroke={BONE} strokeWidth="10" strokeLinecap="round">
          <circle cx="280" cy="290" r="110" />
          <circle cx="520" cy="290" r="110" />
          <path d="M390 280q10-22 20 0M170 270l-70-30M630 270l70-30" />
        </g>
        <circle cx="280" cy="290" r="96" fill="#E9C46A" opacity=".25" />
        <circle cx="520" cy="290" r="96" fill={PERI} opacity=".3" />
        <g stroke={PERI} strokeWidth="2" fill="none" strokeDasharray="6 8">
          <rect x="140" y="150" width="520" height="280" rx="24" />
        </g>
        <text x="48" y="80" fontFamily={FONT} fontSize="44" fontWeight="700" fill={BONE} letterSpacing="-1.5">EyeLens</text>
        <text x="48" y="510" fontFamily={MONO} fontSize="16" fill="#8a8e99">face detected · fitting frame 2 of 14</text>
      </svg>
    );

  if (kind === 'rutoms') {
    const stops = [[110, 400], [250, 330], [380, 360], [500, 250], [640, 280], [710, 170]];
    return (
      <svg viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="550" fill="#0E1A1F" />
        <path d="M80 470 C 260 430, 420 500, 720 420" stroke={LINE} strokeWidth="3" fill="none" />
        <path d="M140 200 C 300 160, 420 230, 600 140" stroke={LINE} strokeWidth="3" fill="none" />
        <polyline points={stops.map(s => s.join(',')).join(' ')} stroke={PERI} strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {stops.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 0 || i === stops.length - 1 ? 14 : 9} fill={i === 0 || i === stops.length - 1 ? BONE : '#0E1A1F'} stroke={BONE} strokeWidth="4" />
        ))}
        <text x="48" y="80" fontFamily={FONT} fontSize="44" fontWeight="700" fill={BONE} letterSpacing="-1.5">rutoms</text>
        <text x="48" y="520" fontFamily={MONO} fontSize="16" fill="#8a8e99">rutoms.ritco.rw</text>
      </svg>
    );
  }

  // car
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="600" fill="#0F1A33" />
      <g fill="none" stroke={PERI} strokeWidth="1.2">
        <circle cx="400" cy="300" r="60" />
        <circle cx="400" cy="300" r="120" opacity=".8" />
        <circle cx="400" cy="300" r="190" opacity=".6" />
        <circle cx="400" cy="300" r="270" opacity=".4" />
        <circle cx="400" cy="300" r="360" opacity=".22" />
      </g>
      <path d="M0 470 C 200 420, 600 520, 800 450" stroke={BONE} strokeWidth="2" fill="none" strokeDasharray="10 14" opacity=".5" />
      <circle cx="400" cy="300" r="26" fill={BONE} />
      <text x="48" y="552" fontFamily={FONT} fontSize="44" fontWeight="700" fill={BONE} letterSpacing="-2">
        car everywhere
      </text>
    </svg>
  );
}
