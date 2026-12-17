import wallArt from '@/assets/palace-wall-full.webp.asset.json';
import propsArt from '@/assets/palace-props.webp.asset.json';
import groundsArt from '@/assets/palace-grounds-pieces.webp.asset.json';

// Everything around the castle that is not a building: the boundary wall, lion, cannons,
// trees, torches, bushes and rocks (benches and cannons come with the paving plate). Each is its own sprite, placed by the foot
// point it has in the owner's picture (1213 x 1297) through the same picture-to-map
// mapping PalaceBuildings ends up with: map = (750, 67.4) + 0.44 x picture px.
const K = 0.44;
const mx = (x: number) => 750 + K * x;
const my = (y: number) => 67.4 + K * y;

type Sheet = { url: string; w: number; h: number };
const PROPS: Sheet = { url: propsArt.url, w: 1536, h: 1024 };
const GROUNDS: Sheet = { url: groundsArt.url, w: 1351, h: 515 };

// Sprite rectangles inside their sheets: [sheet, x, y, width, height].
const SPRITES = {
  lion: [PROPS, 73, 147, 263, 348],
  cannon: [PROPS, 386, 245, 231, 264],
  pine: [PROPS, 651, 120, 257, 397],
  fir: [PROPS, 952, 216, 241, 299],
  sapling: [PROPS, 1252, 263, 214, 240],
  torch: [PROPS, 76, 555, 156, 368],
  bush: [PROPS, 309, 749, 250, 180],
  fence: [PROPS, 636, 755, 219, 169],
  table: [PROPS, 947, 683, 227, 246],
  rock: [PROPS, 1240, 730, 231, 189],
  benchLeft: [GROUNDS, 0, 348, 240, 155],
  benchRight: [GROUNDS, 241, 348, 240, 157],
} as const satisfies Record<string, readonly [Sheet, number, number, number, number]>;

// [sprite, foot x, foot y, width] in picture px; a negative width mirrors the sprite.
type Item = readonly [keyof typeof SPRITES, number, number, number];
const ITEMS: readonly Item[] = [
  ['lion', 625, 622, 135],
  ['torch', 492, 614, 34], ['torch', 760, 614, 34],
  // Trees inside the wall, at the spots the picture has them.
  // Along the back wall.
  ['fir', 232, 218, 46], ['fir', 262, 208, 40], ['fir', 305, 218, 60], ['bush', 215, 232, 34],
  ['fir', 850, 228, 46], ['fir', 930, 218, 56], ['fir', 975, 212, 40], ['fir', 1005, 218, 40],
  // Beside the side walls.
  ['fir', 170, 302, 46], ['fir', 145, 358, 46], ['fir', 130, 432, 52], ['bush', 150, 470, 36],
  ['fir', 1075, 302, 46], ['fir', 1095, 352, 46], ['fir', 1100, 432, 52], ['bush', 1085, 470, 36],
  ['pine', 122, 548, 112], ['fir', 110, 632, 62], ['fir', 95, 702, 46],
  ['pine', 1112, 548, 116], ['fir', 1125, 642, 52], ['fir', 1135, 702, 46],
  ['pine', 100, 792, 112], ['fir', 125, 880, 86], ['fir', 105, 952, 66],
  ['pine', 1080, 792, 106], ['fir', 1100, 872, 86], ['fir', 1120, 947, 66],
  // In front of the cottages, on the edge of their terraces.
  ['fir', 300, 468, 50], ['fir', 335, 466, 44], ['fir', 375, 470, 50], ['bush', 400, 496, 30], ['bush', 372, 530, 30],
  ['fir', 870, 468, 50], ['fir', 910, 464, 44], ['fir', 950, 468, 50], ['bush', 830, 496, 30], ['bush', 858, 530, 30],
  ['fir', 462, 452, 50], ['fir', 775, 456, 50],
  ['fir', 480, 592, 44], ['fir', 785, 592, 44],
  ['sapling', 480, 762, 60], ['sapling', 775, 758, 60],
  // Beside the gate road and along the front wall.
  ['fir', 510, 892, 66], ['bush', 480, 912, 40], ['bush', 520, 918, 40],
  ['fir', 745, 892, 66], ['bush', 715, 912, 40], ['bush', 775, 918, 40],
  ['fir', 215, 1042, 76], ['bush', 265, 1040, 42], ['fir', 305, 1056, 46],
  ['fir', 1015, 1042, 72], ['bush', 965, 1048, 42], ['fir', 925, 1062, 50], ['fir', 765, 1056, 70],
  // Forest and rocks outside the wall.
  ['pine', 30, 112, 110], ['pine', 200, 142, 105], ['fir', 285, 165, 85], ['pine', 410, 62, 95],
  ['pine', 775, 77, 95], ['fir', 880, 167, 80], ['fir', 965, 195, 75], ['pine', 1110, 112, 110],
  ['pine', 60, 255, 105], ['pine', 1185, 255, 105], ['fir', 1198, 345, 70],
  ['pine', 45, 1205, 110], ['pine', 140, 1292, 100], ['fir', 270, 1282, 90],
  ['fir', 880, 1292, 70], ['fir', 950, 1277, 85], ['pine', 1160, 1218, 110],
  ['rock', 115, 42, 60], ['rock', 325, 62, 65], ['rock', 1010, 127, 70], ['rock', 1130, 192, 45],
  ['rock', 25, 1037, 45], ['rock', 100, 1222, 50], ['rock', 1060, 1192, 70], ['rock', 990, 1157, 40],
];

// The wall sprite (992 x 1072) fitted to the picture's towers. It is cut into bands at the
// rows where one run of towers ends, each stacked by its ground line, so things inside the
// grounds stand in front of the back wall and behind the gate wall.
const WALL = { left: 750, top: 98.5, w: 534, h: 548, rows: 1072 };
const WALL_BANDS = [0, 210, 335, 550, 760, WALL.rows] as const;
const SHADOW = 'drop-shadow(0 2px 2px rgba(20,60,10,0.45))';

export function PalaceDecor() {
  const k = WALL.h / WALL.rows;
  return (
    <>
      {WALL_BANDS.slice(0, -1).map((from, i) => {
        const to = WALL_BANDS[i + 1] ?? WALL.rows;
        const y = Math.round(from * k);
        const h = Math.round(to * k) - y;
        return (
          <div key={from} data-testid={i === 0 ? 'palace-wall' : undefined} aria-hidden={i > 0}
            className="pointer-events-none absolute overflow-hidden"
            style={{ left: WALL.left, top: WALL.top + y, width: WALL.w, height: h + (to === WALL.rows ? 6 : 0), zIndex: Math.round(WALL.top + y + h) }}>
            <img src={wallArt.url} alt={i === 0 ? 'Stone boundary wall with towers, torches and a wooden gate' : ''}
              draggable={false} className="absolute left-0 max-w-none"
              style={{ top: -y, width: WALL.w, height: WALL.h, filter: SHADOW }} />
          </div>
        );
      })}
      {ITEMS.map(([name, x, y, width], i) => {
        const [sheet, sx, sy, sw, sh] = SPRITES[name];
        const s = (Math.abs(width) * K) / sw;
        const w = sw * s;
        const h = sh * s;
        const foot = my(y);
        return (
          <div key={i} data-testid={`palace-${name}`} className="pointer-events-none absolute"
            style={{ left: mx(x) - w / 2, top: foot - h, width: w, height: h, zIndex: Math.round(foot) + (name === 'lion' ? 60 : 0) }}>
            {name !== 'lion' && (
              <div aria-hidden="true" className="absolute"
                style={{ left: '-4%', right: '-4%', bottom: -w * 0.1, height: w * 0.4, borderRadius: '50%',
                  background: 'radial-gradient(closest-side, rgba(20,60,10,0.5), rgba(20,60,10,0))' }} />
            )}
            <div className="absolute inset-0 overflow-hidden" style={width < 0 ? { transform: 'scaleX(-1)' } : undefined}>
              <img src={sheet.url} alt="" draggable={false} className="absolute max-w-none"
                style={{ left: -sx * s, top: -sy * s, width: sheet.w * s, height: sheet.h * s }} />
            </div>
          </div>
        );
      })}
    </>
  );
}
