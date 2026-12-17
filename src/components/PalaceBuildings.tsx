import castle from '@/assets/palace-castle.webp.asset.json';
import cottageFarLeft from '@/assets/palace-cottage-far-left.webp.asset.json';
import cottageLeft from '@/assets/palace-cottage-left.webp.asset.json';
import cottageRight from '@/assets/palace-cottage-right.webp.asset.json';
import cottageFarRight from '@/assets/palace-cottage-far-right.webp.asset.json';
import pedestal from '@/assets/palace-pedestal.webp.asset.json';
import stonePath from '@/assets/palace-grounds-plate.webp.asset.json';
import gateRoad from '@/assets/palace-gate-road.webp.asset.json';
import map from '@/assets/pinewood-map-no-track.webp.asset.json';

// Pieces of the owner's castle picture, each its own transparent sprite in native map
// pixels on the upper-right grass. Every piece sits where the picture has it under one
// mapping: map = (682, 66) + 0.55 × picture px, so the paving lines up with the doors.
// `foot` is the row a piece stands on: it sets the top edge and the depth sort against
// the player's foot-y.
// The paving is cut straight out of the owner's picture (its real cobbles, terraces, steps,
// benches and cannons), cropped to picture px (108, 366)-(1125, 1058) and placed by PalaceDecor's
// mapping map = (750, 67.4) + 0.44 x picture px: it is not shrunk by SCALE below.
const PATH = { url: stonePath.url, left: 797.5, top: 228.4, w: 447.5, h: 304.5 } as const;

// The last stretch of cobbles down to the gate and the dirt path outside it, cut from picture
// px (500, 1040)-(760, 1297) and placed by the same 0.44 mapping; the wall's gate band covers
// its empty middle. Drawn before the paving plate so the plate's edge overlaps it.
const GATE_ROAD = { url: gateRoad.url, left: 970, top: 525, w: 114.4, h: 113.1 } as const;
// The base map has a daisy where the right-hand terrace stands; plain grass from just beside
// it (the same map picture, shifted) is laid over it with a soft edge.
const DAISY_COVER = { left: 1127, top: 292, size: 78, from: 64 } as const;

const BUILDINGS = [
  { id: 'cottage-far-left', name: 'Cottage, far left', url: cottageFarLeft.url, left: 772, w: 74, h: 95, foot: 316 },
  { id: 'cottage-left', name: 'Cottage, left', url: cottageLeft.url, left: 841, w: 74, h: 87, foot: 309 },
  { id: 'castle', name: 'Castle', url: castle.url, left: 900, w: 245, h: 253, foot: 326 },
  { id: 'cottage-right', name: 'Cottage, right', url: cottageRight.url, left: 1128, w: 74, h: 85, foot: 309 },
  { id: 'cottage-far-right', name: 'Cottage, far right', url: cottageFarRight.url, left: 1203, w: 74, h: 89, foot: 316 },
  { id: 'pedestal', name: 'Statue pedestal', url: pedestal.url, left: 938, w: 172, h: 120, foot: 482 },
] as const;

// The owner asked for the whole group smaller: every piece shrinks by SCALE toward ANCHOR
// (top centre of the castle), so the layout stays exactly as in the picture.
const SCALE = 0.8;
const ANCHOR = { x: 1022, y: 73 } as const;
const sx = (x: number) => ANCHOR.x + (x - ANCHOR.x) * SCALE;
const sy = (y: number) => ANCHOR.y + (y - ANCHOR.y) * SCALE;

export function PalaceBuildings() {
  return (
    <>
      <div data-testid="palace-daisy-cover" aria-hidden="true" className="pointer-events-none absolute"
        style={{ left: DAISY_COVER.left, top: DAISY_COVER.top, width: DAISY_COVER.size, height: DAISY_COVER.size, zIndex: 1,
          backgroundImage: `url(${map.url})`, backgroundSize: '1400px 1281px',
          backgroundPosition: `${-(DAISY_COVER.left + DAISY_COVER.from)}px ${-DAISY_COVER.top}px`,
          maskImage: 'radial-gradient(closest-side, #000 62%, transparent)' }} />
      <img data-testid="palace-gate-road" src={GATE_ROAD.url} alt="Cobbled road to the gate and the dirt path outside it" draggable={false}
        width={GATE_ROAD.w} height={GATE_ROAD.h} className="pointer-events-none absolute max-w-none"
        style={{ left: GATE_ROAD.left, top: GATE_ROAD.top, zIndex: 1 }} />
      <img data-testid="palace-stone-path" src={PATH.url} alt="Cobblestone paths" draggable={false}
        width={PATH.w} height={PATH.h} className="pointer-events-none absolute max-w-none"
        style={{ left: PATH.left, top: PATH.top, zIndex: 1 }} />
      {BUILDINGS.map(b => {
        const w = b.w * SCALE;
        const h = b.h * SCALE;
        const foot = sy(b.foot);
        return (
          <div key={b.id} data-testid={`palace-${b.id}`} className="pointer-events-none absolute"
            style={{ left: sx(b.left), top: foot - h, width: w, height: h, zIndex: Math.round(foot) }}>
            <div aria-hidden="true" className="absolute"
              style={{ left: '-6%', right: '-6%', bottom: -w * 0.07, height: w * 0.34, borderRadius: '50%',
                background: 'radial-gradient(closest-side, rgba(20,60,10,0.5), rgba(20,60,10,0))' }} />
            <img src={b.url} alt={b.name} draggable={false} width={w} height={h} className="absolute inset-0 max-w-none" />
          </div>
        );
      })}
    </>
  );
}
