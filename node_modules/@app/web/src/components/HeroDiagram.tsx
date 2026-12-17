import { m } from 'framer-motion';

/**
 * The site's signature: a service-manual exploded view of a split AC indoor unit.
 * It assembles on load, then pulls apart, the way a technician sees the appliance.
 * Numbers match the HTML parts key below it, so the drawing stays legible on a phone.
 */
export const PARTS = ['Front panel', 'Air filter', 'Evaporator coil', 'Blower wheel', 'Control board', 'Rear chassis'];

const W = 400;
const H = 86;
const STEP = 94; // vertical gap between exploded layers
const ORIGIN = { x: 50, y: 88 };
const SKEW = 'skewY(-7)';

function Plate({ i, children, fill = 'rgb(11 31 58)' }: { i: number; children: React.ReactNode; fill?: string }) {
  const y = ORIGIN.y + i * STEP;
  const collapsed = (2.5 - i) * (STEP - 10); // start with every layer pressed together
  return (
    <m.g
      initial={{ y: collapsed, opacity: i === 0 || i === 5 ? 1 : 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <g transform={`translate(${ORIGIN.x} ${y}) ${SKEW}`}>
        <rect width={W} height={H} rx="6" fill={fill} stroke="white" strokeWidth="2" />
        {children}
      </g>
      <Callout i={i} />
    </m.g>
  );
}

function Callout({ i }: { i: number }) {
  // Right edge of a plate, allowing for the skew.
  const ex = ORIGIN.x + W;
  const ey = ORIGIN.y + i * STEP + H / 2 - Math.tan((7 * Math.PI) / 180) * W;
  const cx = ex + 62;
  return (
    <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, delay: 1.15 + i * 0.06 }}>
      <path d={`M${ex - 8} ${ey}H${cx - 15}`} stroke="#fb923c" strokeWidth="1.5" />
      <circle cx={ex - 8} cy={ey} r="3" fill="#fb923c" />
      <circle cx={cx} cy={ey} r="15" fill="#d9480f" />
      <text x={cx} y={ey + 5.5} textAnchor="middle" fill="white" fontSize="16" fontWeight="600" fontFamily="Barlow, sans-serif">{i + 1}</text>
    </m.g>
  );
}

export function HeroDiagram() {
  const axisX = [ORIGIN.x + 26, ORIGIN.x + W - 26];
  const top = (x: number) => ORIGIN.y + 40 - Math.tan((7 * Math.PI) / 180) * (x - ORIGIN.x);
  const bottom = (x: number) => top(x) + 5 * STEP;
  return (
    <svg viewBox="0 0 540 650" className="h-auto w-full" role="img" aria-label="Exploded parts diagram of an air conditioner indoor unit, with six numbered parts">
      {/* Assembly axes */}
      <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        {axisX.map((x) => (
          <path key={x} d={`M${x} ${top(x)}V${bottom(x)}`} stroke="white" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="7 6" />
        ))}
      </m.g>

      {/* Drawn back to front, so nearer parts overlap further ones */}
      <Plate i={5}>
        <path d="M24 22h352M24 64h352" stroke="white" strokeOpacity=".6" strokeWidth="1.5" />
        <circle cx="44" cy="43" r="7" stroke="white" strokeWidth="1.5" fill="none" />
        <circle cx="356" cy="43" r="7" stroke="white" strokeWidth="1.5" fill="none" />
      </Plate>
      <Plate i={4}>
        <rect x="266" y="16" width="108" height="54" stroke="#fb923c" strokeWidth="2" fill="none" />
        <rect x="280" y="28" width="30" height="22" fill="white" fillOpacity=".85" />
        <path d="M322 30h40M322 42h40M322 54h24M280 60h20" stroke="white" strokeWidth="1.5" />
        <path d="M266 44H150" stroke="white" strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="96" cy="43" r="24" stroke="white" strokeWidth="2" fill="none" />
        <circle cx="96" cy="43" r="8" fill="white" />
      </Plate>
      <Plate i={3}>
        <rect x="26" y="20" width="348" height="46" rx="23" stroke="white" strokeWidth="2" fill="none" />
        {Array.from({ length: 30 }, (_, n) => (
          <path key={n} d={`M${46 + n * 10.8} 22v42`} stroke="white" strokeOpacity=".75" strokeWidth="1.25" />
        ))}
      </Plate>
      <Plate i={2}>
        {Array.from({ length: 36 }, (_, n) => (
          <path key={n} d={`M${22 + n * 10.2} 12v62`} stroke="white" strokeOpacity=".55" strokeWidth="1" />
        ))}
        <path d="M12 26h376M12 43h376M12 60h376" stroke="#fb923c" strokeWidth="2.5" />
      </Plate>
      <Plate i={1}>
        {Array.from({ length: 4 }, (_, n) => <path key={n} d={`M20 ${18 + n * 17}h360`} stroke="white" strokeOpacity=".4" strokeWidth="1" />)}
        {Array.from({ length: 25 }, (_, n) => <path key={n} d={`M${20 + n * 15} 10v66`} stroke="white" strokeOpacity=".4" strokeWidth="1" />)}
        <rect x="10" y="8" width="380" height="70" rx="3" stroke="white" strokeWidth="1.5" fill="none" />
      </Plate>
      <Plate i={0} fill="rgb(18 51 95)">
        <path d="M18 66h364" stroke="white" strokeWidth="1.5" />
        <path d="M18 74h364" stroke="white" strokeOpacity=".5" strokeWidth="1.5" />
        <circle cx="362" cy="22" r="3.5" fill="#fb923c" />
        <rect x="294" y="16" width="52" height="13" rx="2" stroke="white" strokeOpacity=".7" strokeWidth="1.25" fill="none" />
      </Plate>
    </svg>
  );
}
