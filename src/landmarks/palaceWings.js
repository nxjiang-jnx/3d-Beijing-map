import { polygon, plane, signs } from './palaceSurface.js'
import { palaceRoof } from './palaceRoofs.js'
import { balustrade } from './palaceCourts.js'
import { frame, roofKit } from './palaceCining.js'

// ============================================================================
// Left Wing Gate (左翼门, OSM 638590140) & Right Wing Gate (右翼门, OSM 638590169)
// Through-halls (穿堂), east/west stepped 礓磋 approaches (台阶/慢道),
// flanking terrace side passages (侧通道) and Kangxi firewalls (顺墙).
//
// Reference URLs (consulted for layout, typology, and archival verification):
// - Palace Museum Outer Court 5-bay gatehouse typology (Xiehemen, comparable
//   5-bay, 2-bay depth, 7-purlin central-column roofed gate with yellow-glazed
//   single-eave xieshan roof, 3 pairs of studded red doors, terrace & 礓磋):
//   https://www.dpm.org.cn/explore/building/236540.html
// - Palace Museum Taihedian & Outer Court building catalogue (note: Zuoyimen
//   and Youyimen do not have standalone building catalogue pages on dpm.org.cn;
//   Kangxi 34 archival record《清代太和殿的两次重建》on dpm.org.cn confirms
//   "太和殿需用石料大木等由左翼门进，应将左翼门内外两边礓嚓垫土"):
//   https://www.dpm.org.cn/explore/building/236465.html
//   https://www.dpm.org.cn/explore/building.html
// - Outer Court symmetry (弘义阁-右翼门-中右门-太和殿-中左门-左翼门-体仁阁),
//   5-bay lateral orientation ("各五间，皆东西向", 《大清会典》/《日下旧闻考》):
//   https://zh.wikipedia.org/wiki/%E5%A4%AA%E5%92%8C%E6%AE%BF
// - Public photo categories for the Taihedian forecourt & flanking belvederes:
//   https://commons.wikimedia.org/wiki/Category:Hall_of_Supreme_Harmony_(Forbidden_City)
//   https://commons.wikimedia.org/wiki/Category:Belvedere_of_Embodying_Benevolence
//   https://commons.wikimedia.org/wiki/Category:Belvedere_of_Spreading_Righteousness
// - OpenStreetMap 3D footprint & sub-part survey (© OpenStreetMap contributors,
//   ODbL; ways 638590140, 638590169, parts 638590170-194, 638590243-266):
//   https://www.openstreetmap.org/way/638590140
//   https://www.openstreetmap.org/way/638590169
//
// Recommended verification cameras (palace local metres: [east, north, height]):
// 1. Zuoyimen plaza 3/4 (facade, steps & side passages):
//    eye [62, 314, 10] -> target [110.6, 336.7, 6.2]
// 2. Zuoyimen low axial sightline straight through the 3 open bays (穿堂):
//    eye [76, 337.2, 3.2] -> target [118, 336.5, 4.2]
// 3. Zuoyimen outer/east 3/4 (rear steps, firewalls & corridor clearance):
//    eye [148, 316, 11] -> target [110.6, 336.7, 5.5]
// 4. Youyimen plaza 3/4 (east-facing facade, steps & terrace walkways):
//    eye [-64, 315, 10] -> target [-109.8, 338.5, 6.2]
// 5. Youyimen outer/west 3/4 (west steps, firewalls & Xiwu/Hongyige gap):
//    eye [-148, 358, 12] -> target [-109.8, 338.5, 5.5]
// 6. Forecourt cross-axis overview along n~338 (symmetry & neighbor clearance):
//    eye [0, 275, 48] -> target [0, 338, 6]
//
// Estimates & unverified architectural details (explicitly noted):
// - Terrace elevation (2.02 m) is fitted to OSM height=2 on terraces
//   638590255/266 and adjacent north/south corridor decks (40798575/80,
//   638590254/262); exact surveyed deck height vs. Xiehemen (2.62 m) was not
//   confirmed from a standalone Zuoyimen/Youyimen architectural survey.
// - Timber vertical profile (plinth 2.20 m, column top 6.65 m, eave 8.15 m,
//   ridge base 13.10 m, scaled ridge crest 13.68 m) is fitted to OSM parts
//   (h=8/11/14) and Xiehemen's documented 11.43 m terrace-to-ridge height.
// - Bay proportions ([4.46, 4.86, 5.67, 4.86, 4.46] m over 24.30 m span),
//   column diameters (0.27-0.29 m), 7-purlin central-column door line
//   (七檩中柱式), lintel door bosses (门簪 4/2), 9x9 gilt door studs, open
//   door leaf fold angle, outer-bay lattice windows (槛窗), 3-tier bracket
//   projection and beam painting follow Outer Court 5-bay gate precedents;
//   exact close-up joinery & paintwork could not be verified from blueprints.
// - East/west approaches combine a central serrated 礓磋 ramp (30 courses,
//   reflecting Kangxi archival "内外两边礓嚓") with flanking 14-step stone
//   踏跺 flights and white marble balustrades along the outer cheek walls;
//   exact lane division, step count, and marble balustrade vs. brick parapet
//   profile should be checked against current site photos during visual QA.
// - Short north/south Kangxi fire-break walls (顺墙, OSM 638590173/176 &
//   638590170/177) are modeled as solid red palace walls with yellow-glazed
//   gabled coping tucked 0.51 m below gatehouse eaves; whether any auxiliary
//   service opening exists in those walls could not be verified.
// - No permanent imperial name plaque is mounted (unverified/omitted per
//   historical custom for these unplaqued Outer Court wing gates).
// - Exterior shell & visible through-hall soffit only; no guardroom interiors.
// ============================================================================

const stone = 0xe8e0d1
const white = 0xf6f2e7
const red = 0x922821
const plasterRed = 0xd6968a
const wood = 0x57201b
const gilt = 0xe2ac50
const bronze = 0x99703f
const blue = 0x223857
const teal = 0x215750
const B = 'building'
const R = 'roof'
const pi = Math.PI

// Both wing gates share identical 25.05 m x 10.13 m timber hall footprints and
// 28.04 m x 13.14 m single-eave xieshan roofs in OSM, oriented laterally across
// the Taihedian forecourt (n ~ 338) with the palace's ~1.25 deg axis tilt.
// Terrace & firewall bounds are inset >= 0.13 m from adjacent OSM buildings
// (638590133/638513244 on east, 638590146/638513245 on west) for zero overlap.
const WING_SPECS = [
  {
    id: 638590140, // 左翼门 (East side, facing west into Taihedian forecourt)
    dx: 1.938,
    dn: -0.224,
    angle: -pi / 2 - Math.atan2(0.552, 25.048),
    terr: { aMin: -15.66, aMax: 15.30, bFront: -10.50, bRear: 9.65 },
    frontRun: 12.60,
    rearRun: 9.60,
    walls: [
      { a0: 12.45, a1: 15.30, b0: 3.35, b1: 4.95 },   // South firewall (638590173)
      { a0: -15.66, a1: -12.45, b0: 3.50, b1: 4.95 }, // North firewall (638590176)
    ],
    // Outer-rear terrace extends ~3.5 m east past 638590133 & 40798575.
    rearReturns: [
      { a: -15.46, b0: 5.25, b1: 9.08 },
      { a: 15.10, b0: 5.25, b1: 9.08 },
    ],
  },
  {
    id: 638590169, // 右翼门 (West side, facing east into Taihedian forecourt)
    dx: 0.882,
    dn: 0.032,
    angle: pi / 2 - Math.atan2(0.543, 25.042),
    terr: { aMin: -16.20, aMax: 16.08, bFront: -9.15, bRear: 9.95 },
    frontRun: 10.35,
    rearRun: 10.95,
    walls: [
      { a0: -16.20, a1: -12.45, b0: 3.20, b1: 4.85 }, // South firewall (638590170)
      { a0: 12.45, a1: 16.08, b0: 2.40, b1: 3.70 },   // North firewall (638590177)
    ],
    // South-west corner projects ~3.5 m west past 638590146; north-west aligns
    // closely with Xiwu terrace (40798580), so only guard the south-west drop.
    rearReturns: [
      { a: -16.00, b0: 5.15, b1: 9.38 },
    ],
  },
]

function column({ block, drum }, a, b, z, top, r) {
  block('base', a, b, z, r * 2.75, r * 2.75, .15, stone, B)
  drum('plain', a, b, z + .15, r * 1.38, r * 1.15, .12, 0xbdb3a1, B, 14)
  drum('column', a, b, z + .27, r, r * .94, top - z - .25, 0xd18673, B, 16)
  drum('cuff', a, b, top - .09, r * .96, r * 1.05, r * 2.9, 0xffefd9, B, 16)
}

// Recessed 4-leaf lattice windows over masonry sills for the enclosed end bays.
function windowBay({ quad }, pt, l, r, b, z, h) {
  const panel = (mat, u0, u1, z0, z1, off, col = 0xffffff) => quad(mat,
    [pt(u0, b + off, z0), pt(u1, b + off, z0), pt(u1, b + off, z1), pt(u0, b + off, z1)], col, B)
  const wainscot = z + .55
  const sill = z + 1.35
  const head = z + h * .82
  panel('plain', l, r, z, z + h, 0, wood)
  panel('base', l, r, z, wainscot, .06, 0xc4bcb0)
  panel('plaster', l, r, wainscot, sill, .055, plasterRed)
  panel('slab', l, r, sill - .10, sill + .02, .12, stone)
  panel('plain', l, r, sill + .02, sill + .10, .135, red)
  for (let i = 0; i < 4; i++) {
    const w = (r - l) / 4
    const a = l + i * w
    const A = a + w
    const lower = sill + .12
    const glassLow = lower + (head - lower) * .12
    panel('door', a, A, lower, head, .042)
    panel('lattice', a + .07, A - .07, glassLow, head - .10, .08)
    for (const u of [a + .04, A - .04]) {
      panel('plain', u - .036, u + .036, lower, head, .118, red)
      panel('plain', u - .009, u + .009, lower + .06, head - .05, .125, gilt)
    }
    for (const y of [glassLow, head - .095]) {
      panel('plain', a + .06, A - .06, y - .024, y, .112, gilt)
    }
    panel('lattice', a + .06, A - .06, head + .08, z + h - .08, .082)
  }
  panel('tie', l, r, head, head + .10, .125, 0xf2dfc0)
}

// Painted architrave, spandrels (雀替) and 3-tier projecting bracket sets (斗栱).
function eaveBeam(shop, pt, l, r, b, y, h, detail, axial, closeEnd = false) {
  const { quad, block } = shop
  const panel = (mat, u0, u1, off, dv, H, col = 0xffffff, rep = 1) => quad(mat,
    [pt(u0, b + off, y + dv), pt(u1, b + off, y + dv),
     pt(u1, b + off, y + dv + H), pt(u0, b + off, y + dv + H)], col, B, rep)
  panel('tieLower', l, r, .095, 0, h * .28)
  panel('tie', l, r, .12, h * .28, h * .29)
  panel('dougong', l, r, -.02, h * .57, h * .43, 0xeddcc4, 2)
  panel('plain', l, r, .155, h * .285, .034, gilt)
  if (!detail) return
  for (const s of signs) {
    const start = s < 0 ? l : r
    const span = (r - l) * .215
    const q = (t, dz) => pt(start - s * t * span, b + .14, y + h * dz)
    quad('spandrel', [q(0, -.20), q(.52, -.115), q(1, 0), q(0, 0)], 0xffeabd, B)
  }
  const count = Math.max(3, Math.round((r - l) / 1.06))
  const last = closeEnd ? count : count - 1
  for (let i = 0; i <= last; i++) {
    const u = l + (r - l) * i / count
    for (let j = 0; j < 3; j++) {
      const Y = y + h * (.58 + .105 * j)
      const bw = .28 + j * .14
      const bd = .42 + j * .20
      const [cx, cn] = pt(u, b + bd * .5, Y)
      block('plain', cx, cn, Y, axial ? bw : bd, axial ? bd : bw, h * .108, j % 2 ? teal : blue, B)
      panel('cuff', u - .10, u + .10, bd + .01, h * (.58 + .105 * j), h * .105, 0xefdbb5)
    }
  }
}

// Raised stone terrace (崇基 / 台明) with plinth, stone retaining walls, coping,
// paved north-south side passages (侧通道) and perimeter marble balustrades.
function buildTerrace(gate, spec, deck, rampHalf) {
  const { block, quad } = gate
  const { aMin, aMax, bFront, bRear } = spec.terr
  const aMid = (aMin + aMax) / 2
  const bMid = (bFront + bRear) / 2
  const W = aMax - aMin
  const D = bRear - bFront

  // Expand moldings ONLY along exposed east/west faces (b), keeping north/south
  // faces (a) strictly inside [aMin, aMax] for zero overlap with neighbors.
  block('base', aMid, bMid, .085, W, D + .30, .255, 0xbab3a6, B, 3.6)
  block('base', aMid, bMid, .34, W, D, deck - .64, 0xc9c2b5, B, 3.6)
  block('panel', aMid, bMid, deck - .30, W, D + .12, .14, stone, B, 1.8)
  block('slab', aMid, bMid, deck - .16, W, D + .24, .16, white, B, 1.2)

  // Terrace top court paving
  quad('court', polygon(aMid, bMid, W - .08, D - .08).map(p => [...p, deck + .006]),
    0xdad4c9, B, W / .58, D / .58)

  // Explicitly dressed lateral terrace walkways (前后侧通道) running unbroken
  // north-south past both gables, plus the 3 axial through-passage stone paths.
  const frontWalkB = (bFront + -5.00) / 2
  const frontWalkD = Math.max(1.8, (-5.00 - bFront) - 1.10)
  const rearWalkB = (5.00 + bRear) / 2
  const rearWalkD = Math.max(1.8, (bRear - 5.00) - 1.10)
  const axialHalf = rampHalf - .20
  for (const [wb, wd] of [[frontWalkB, frontWalkD], [rearWalkB, rearWalkD]]) {
    block('path', aMid, wb, deck + .006, W - .16, wd, .022, 0xe8e2d5, B, 1.35)
    // Curb strips stop cleanly at the axial stone carpet (zero overlap)
    for (const [k0, k1] of [[aMin + .08, -axialHalf], [axialHalf, aMax - .08]]) {
      const kw = k1 - k0
      if (kw > .3) {
        const km = (k0 + k1) / 2
        for (const s of signs) {
          block('slab', km, wb + s * (wd / 2 + .11), deck + .006, kw, .20, .032, stone, B, 1.6)
        }
      }
    }
  }
  // Axial stone threshold carpets connecting the ramps across the aprons into
  // the 3 open bays of the through-hall.
  block('path', 0, bMid, deck + .012, axialHalf * 2, D - .20, .024, 0xede7da, B, 1.25)

  // Side passage paving strips between the north/south gatehouse gables and
  // terrace ends, stopping cleanly short of each rear firewall's stone plinth.
  for (const w of spec.walls) {
    const a0 = w.a0 < 0 ? aMin + .12 : 12.56
    const a1 = w.a0 < 0 ? -12.56 : aMax - .12
    const b0 = -5.18
    const b1 = w.b0 - .14
    if (a1 - a0 > .6 && b1 - b0 > 1) {
      block('path', (a0 + a1) / 2, (b0 + b1) / 2, deck + .008, a1 - a0, b1 - b0, .020, 0xe4ded1, B, 1.3)
    }
  }

  // Subtle carved stone rainwater drain spouts (排水石嘴) along exposed E/W edges.
  for (const [bEdge, dir] of [[bFront, -1], [bRear, 1]]) {
    for (const a of [aMin + 1.4, aMin + 4.8, aMax - 4.8, aMax - 1.4]) {
      block('slab', a, bEdge + dir * .26, deck - .36, .22, .44, .18, white, B)
    }
  }

  // Marble balustrades along the exposed east/west terrace edges flanking the
  // central ramps (aligned on outerWallA = 7.32 with the ramp balustrades).
  const railStart = 7.32
  for (const [bEdge, dir] of [[bFront, -1], [bRear, 1]]) {
    const br = bEdge - dir * .18
    if (aMin + .20 < -railStart - .4) {
      balustrade(gate, [aMin + .20, br, deck], [-railStart, br, deck])
    }
    if (aMax - .20 > railStart + .4) {
      balustrade(gate, [railStart, br, deck], [aMax - .20, br, deck])
    }
  }
  // Short outer-rear return balustrades only where the terrace projects beyond
  // the adjacent north/south corridor footprints.
  for (const ret of spec.rearReturns) {
    balustrade(gate, [ret.a, ret.b0, deck], [ret.a, ret.b1, deck])
  }
}

// Tripartite ceremonial approach: central serrated 礓磋慢道 (30 pitched stone
// courses) flanked by two 14-step stone 踏跺 flights, dressed 垂带 cheek strips,
// solid masonry flank walls, foot apron and sloping marble balustrades.
// Local frame: b = -run is foot (z = low), b = 0 is top terrace edge (z = high).
function buildApproach(rFrame, run, low, high) {
  const { block, quad } = rFrame
  const z0 = .085
  const rise = high - low
  const centerW = 5.04     // aligns with central 明间 (5.67 m c-c)
  const innerCurbW = .36
  const sideW = 4.24       // aligns with flanking 次间 (4.86 m c-c)
  const outerWallW = .40
  const innerCurbA = centerW / 2 + innerCurbW / 2   // 2.70
  const sideCenterA = centerW / 2 + innerCurbW + sideW / 2 // 5.00
  const outerWallA = centerW / 2 + innerCurbW + sideW + outerWallW / 2 // 7.32

  // Ground-level dressed granite threshold apron (clears court cross-road z=0.112).
  block('slab', 0, -run - .275, z0, (outerWallA + outerWallW / 2) * 2 + .08, .55, low - z0 + .01, stone, B, 1.4)

  // Solid sub-wedge under the central 礓磋 ramp + 30 serrated pitched stone courses.
  const courses = 30
  const cd = run / courses
  const cz = rise / courses
  for (let i = 0; i < courses; i++) {
    const b0 = -run + i * cd
    const b1 = b0 + cd
    const zStart = low + i * cz
    const zEnd = zStart + cz
    const lip = Math.min(cz * .86, .055)
    // Solid masonry course underneath
    block('base', 0, (b0 + b1) / 2, z0, centerW, cd, zStart - z0, 0xdcd6c9, B, 2.2)
    // Vertical serrated sawtooth nose riser (礓磋齿立面)
    quad('plain', [
      [-centerW / 2, b0, zStart], [centerW / 2, b0, zStart],
      [centerW / 2, b0, zStart + lip], [-centerW / 2, b0, zStart + lip],
    ], 0xb8b0a1, B)
    // Pitched stone tread sloping smoothly to next sawtooth groove
    quad('slab', [
      [-centerW / 2, b0, zStart + lip], [centerW / 2, b0, zStart + lip],
      [centerW / 2, b1, zEnd], [-centerW / 2, b1, zEnd],
    ], 0xe8e2d5, B, 4, .5)
  }

  // Two flanking 14-step stone 踏跺 flights (left & right 次间 axes).
  const steps = 14
  const sd = run / steps
  for (const s of signs) {
    const cx = s * sideCenterA
    for (let i = 0; i < steps; i++) {
      const topZ = low + rise * (i + 1) / steps
      const bm = -run + (i + .5) * sd
      block('base', cx, bm, z0, sideW, sd, topZ - z0, 0xe2ddd1, B, 1.8)
      block('slab', cx, -run + i * sd + .048, topZ - .042, sideW, .096, .046, stone, B)
    }
  }

  // Helper for sloping cheek strips & solid retaining walls (垂带).
  const slopePt = (a, t, dz) => [a, -run * (1 - t), low + rise * t + dz]
  const cheek = (centerA, halfW, dzLow, dzHigh, isOuter) => {
    const aL = centerA - halfW
    const aR = centerA + halfW
    const zL0 = low + dzLow
    const zH0 = high + dzHigh
    // Sloping top coping slab
    quad('slab', [
      [aL, -run, zL0], [aR, -run, zL0], [aR, 0, zH0], [aL, 0, zH0],
    ], white, B, 1, Math.max(2, Math.round(run / 2.2)))
    // Vertical cheek wall faces down to z0 (airtight, zero hover)
    for (const aSide of [aL, aR]) {
      quad('base', [
        [aSide, -run, z0], [aSide, 0, z0], [aSide, 0, zH0], [aSide, -run, zL0],
      ], isOuter ? 0xcac2b4 : stone, B, Math.round(run / 2.5), 1)
    }
    // End face at foot of ramp + carved stone foot pier (抱鼓端石)
    quad('panel', [
      [aL, -run, z0], [aR, -run, z0], [aR, -run, zL0], [aL, -run, zL0],
    ], white, B)
    block('panel', centerA, -run - .18, z0, halfW * 2 + .02, .38, zL0 - z0 + .06, white, B)
    block('slab', centerA, -run - .18, zL0 + .06, halfW * 2 + .06, .42, .05, stone, B)
    // Top coping bridge tying into terrace balustrade line cleanly
    if (isOuter) {
      block('slab', centerA, .08, high - .16, halfW * 2, .32, .16, white, B)
    }
  }

  for (const s of signs) {
    // Inner dividing cheek curbs (内垂带)
    cheek(s * innerCurbA, innerCurbW / 2, .09, .02, false)
    // Outer cheek retaining walls (外垂带) + sloping white marble balustrades
    cheek(s * outerWallA, outerWallW / 2, .10, 0, true)
    // End sloping balustrade at b = -0.22 so its top post clears the terrace
    // horizontal balustrade post at b = +0.18 with zero overlapping faces.
    balustrade(rFrame,
      slopePt(s * outerWallA, .18 / run, .10),
      slopePt(s * outerWallA, 1 - .22 / run, .01))
  }
}

// Kangxi fire-break palace connecting wall (顺墙防火墙, height ~7.25 m total,
// tucked 0.51 m beneath gatehouse gable eaves).
function buildFirewall(gate, w, deck) {
  const { block, quad, band } = gate
  const len = w.a1 - w.a0
  const thick = w.b1 - w.b0
  const am = (w.a0 + w.a1) / 2
  const bm = (w.b0 + w.b1) / 2
  const plinthH = .84
  const wallTop = 6.18
  const eaveZ = 6.32
  const ridgeZ = 7.06
  const overhang = .40

  // Stone base plinth (石碱) + red plastered palace wall body
  block('base', am, bm, deck, len, thick + .14, plinthH, 0xc7bfb2, B, 2.2)
  block('plaster', am, bm, deck + plinthH, len, thick, wallTop - deck - plinthH, plasterRed, 'wall')

  // Painted / glazed wall-eave frieze courses
  block('plain', am, bm, wallTop - .06, len, thick + .12, .12, teal, 'wall')
  block('plain', am, bm, wallTop + .06, len, thick + .18, .08, gilt, 'wall')
  block('plain', am, bm, wallTop + .14, len, thick + .24, .08, wood, R)

  // Double-pitched yellow-glazed tile gabled coping roof (黄琉璃瓦墙帽)
  for (const s of signs) {
    const bOut = bm + s * (thick / 2 + overhang)
    quad('glaze', [
      [w.a0, bOut, eaveZ], [w.a1, bOut, eaveZ],
      [w.a1, bm, ridgeZ], [w.a0, bm, ridgeZ],
    ], 0xffffff, R, Math.max(1, len / 2.2), .9)
    // Eave underside soffit & rafter trim
    band('rafterEnd', [w.a0, bOut, eaveZ - .14], [w.a1, bOut, eaveZ - .14],
      .14, 0xffedd5, R, Math.max(4, Math.round(len * 3.5)))
  }
  // Glazed ridge course & cap
  block('ridge', am, bm, ridgeZ - .04, len + .06, .28, .24, 0xffefd6, R, 2.4)
  block('plain', am, bm, ridgeZ + .19, len + .12, .32, .05, 0xf0b957, R)
}

// 5-bay through-hall gatehouse (面阔五间穿堂大门, 7-purlin central-column type,
// 3 open central passages with studded open red doors, 2 enclosed guard bays,
// and single-eave yellow-glazed xieshan roof).
function buildGatehouse(gate, deck) {
  const { block, quad } = gate
  const plinthZ = deck + .18   // 2.20 m gatehouse floor/plinth top
  const top = 6.65             // eave column cap & interior ceiling soffit
  const eave = 8.15            // roof eave springing (matches OSM height=8)
  const rise = 4.95            // ridge base 13.10 m, crest 13.68 m (OSM h=14)
  const W = 24.30              // 5-bay column center span
  const D = 9.50               // front-to-rear eave column span
  const halfD = D / 2          // 4.75 m
  const wallD = 3.15           // outer-bay enclosed wall half-depth (1.60 m veranda)
  const rEave = .27
  const rMid = .29

  // 5-bay pitch: [4.455, 4.86, 5.67, 4.86, 4.455] m (3 central bays = 15.40 m)
  const pitch = [66, 72, 84, 72, 66]
  const sum = pitch.reduce((a, b) => a + b, 0)
  const nodes = [-W / 2]
  for (const p of pitch) nodes.push(nodes.at(-1) + p * W / sum)

  // Subtle 18 cm gatehouse stone plinth pad + central passage stone thresholds.
  block('slab', 0, 0, deck, 25.24, 10.48, .18, stone, B, 1.45)
  block('path', 0, 0, plinthZ + .004, nodes[4] - nodes[1], 10.44, .016, 0xeee8dc, B, 1.25)

  // Enclosed outer bays (梢间, i=0 & i=4) solid cores, stone wainscot & gable walls.
  for (const s of signs) {
    const outerA = s * W / 2
    const innerA = s < 0 ? nodes[1] : nodes[4]
    const bayMid = (outerA + innerA) / 2
    const bayW = Math.abs(outerA - innerA)
    // Solid dark-wood backing inside outer bays (exterior only; no interior void)
    block('plain', bayMid, 0, plinthZ, bayW - .10, wallD * 2 - .12, top - plinthZ, wood, B)
    // Solid outer gable walls (南北山墙, full depth between front/rear corner columns)
    block('plaster', s * (W / 2 + .02), 0, plinthZ, .56, D + .36, top - plinthZ, plasterRed, 'wall')
    block('base', s * (W / 2 + .04), 0, plinthZ, .62, D + .42, .76, 0xc7bfb2, B, 2.8)
    // Inner cheek partition walls separating 梢间 from the flanking 次间 passages
    block('plaster', innerA, 0, plinthZ, .42, wallD * 2, top - plinthZ, plasterRed, 'wall')
    block('base', innerA, 0, plinthZ, .48, wallD * 2 + .06, .66, 0xc8c0b2, B, 2.4)
    block('tie', innerA, 0, top - .42, .46, wallD * 2 + .06, .42, 0xf2dfc0, B)
  }

  // Central row of golden middle columns (脊步中柱, b=0) + gable wall pilasters.
  for (let i = 1; i < nodes.length - 1; i++) {
    column(gate, nodes[i], 0, plinthZ, top, rMid)
  }

  // Three open through-passages (穿堂三槽, i=1, 2, 3): door frames, lintels,
  // gilt 门簪 bosses, stone 门枕石 piers, low threshold & open studded red doors.
  const doorTop = 5.55
  for (let i = 1; i <= 3; i++) {
    const l = nodes[i]
    const r = nodes[i + 1]
    const mid = (l + r) / 2
    const span = r - l
    const central = i === 2
    const clearW = span - .60
    const leafW = clearW * .485
    const leafH = doorTop - plinthZ - .12

    // Timber door jambs flanking the middle columns + carved stone 门枕石 piers
    // projecting on the plaza-facing front (-b) so doors swing clear rearward.
    for (const s of signs) {
      const u = s < 0 ? l + .34 : r - .34
      block('plain', u, 0, plinthZ, .18, .36, doorTop - plinthZ, red, B)
      block('panel', u, -.18, plinthZ, .22, .68, .44, stone, B)
      block('slab', u, -.18, plinthZ + .44, .25, .72, .06, white, B)
    }
    // Low stepped timber threshold beam (门槛)
    block('plain', mid, 0, plinthZ, clearW, .24, .11, wood, B)

    // Upper painted door lintel (中槛/门额), upper transom lattice & gilt 门簪 bosses
    block('tie', mid, 0, doorTop, span - .20, .44, .46, 0xffefda, B)
    block('plain', mid, 0, doorTop - .05, clearW + .16, .46, .08, red, B)
    block('lattice', mid, 0, doorTop + .46, clearW, .18, top - doorTop - .46, 0xead8be, B)
    const bossCount = central ? 4 : 2
    for (let k = 0; k < bossCount; k++) {
      const bx = mid + (k - (bossCount - 1) / 2) * (central ? .96 : 1.18)
      block('plain', bx, 0, doorTop + .10, .20, .74, .20, red, B)
      for (const s of signs) {
        block('plain', bx, s * .38, doorTop + .12, .16, .04, .16, gilt, B)
      }
    }

    // Open vermilion lacquered palace doors swung rearward against the passage
    // cheeks (clear of 门枕石 & rear eave columns), detailed with 9x9 gilt studs.
    for (const s of signs) {
      const u = s < 0 ? l + .44 : r - .44
      const bCenter = .22 + leafW / 2
      block('column', u, bCenter, plinthZ + .05, .13, leafW, leafH, 0xb83529, B)
      // Bronze threshold shoe & gilt vertical stile edging
      block('bronze', u, bCenter, plinthZ + .05, .15, leafW, .24, 0xd4a45c, B)
      block('plain', u, .22 + leafW - .05, plinthZ + .05, .15, .10, leafH, gilt, B)
      // 9x9 raised gilt brass door studs on the inward passage-facing surface
      const faceX = u - s * .078
      for (let row = 0; row < 9; row++) {
        const sz = plinthZ + .52 + (leafH - .82) * row / 8
        for (let col = 0; col < 9; col++) {
          const sb = .38 + (leafW - .32) * col / 8
          quad('plain', [
            [faceX, sb - .026, sz - .026], [faceX, sb + .026, sz - .026],
            [faceX, sb + .026, sz + .026], [faceX, sb - .026, sz + .026],
          ], gilt, B)
        }
      }
      // Gilt door-ring escutcheon (铺首衔环)
      const ringB = .22 + leafW * .78
      const ringZ = plinthZ + leafH * .48
      quad('bronze', [
        [faceX - s * .008, ringB - .11, ringZ - .14],
        [faceX - s * .008, ringB + .11, ringZ - .14],
        [faceX - s * .008, ringB + .11, ringZ + .14],
        [faceX - s * .008, ringB - .11, ringZ + .14],
      ], gilt, B)
    }
  }

  // Exposed overhead painted cross-beams (大梁 / 穿插枋) across the through-hall
  // + timber ceiling soffit sealing the roof underside cleanly.
  for (let i = 1; i < nodes.length - 1; i++) {
    block('tie', nodes[i], 0, top - .44, .34, D, .44, 0xf2dfc0, B, 2.6)
    block('tieLower', nodes[i], 0, top - .82, .24, D - .30, .30, 0xead4b2, B, 2.8)
  }
  quad('tie', polygon(0, 0, W, D).map(p => [...p, top + .01]), 0x918061, B, 5, 3)

  // Front (plaza-facing, side=0) & rear (outer-facing, side=2) colonnades,
  // outer-bay windows and richly detailed painted eave beams & bracket sets.
  for (const side of [0, 2]) {
    const pt = plane(0, 0, side)
    const bCol = side === 0 ? -halfD : halfD
    for (const u of nodes) column(gate, u, bCol, plinthZ, top, rEave)
    for (let i = 0; i < pitch.length; i++) {
      const l = nodes[i]
      const r = nodes[i + 1]
      const isOuter = i === 0 || i === pitch.length - 1
      if (isOuter) {
        windowBay(gate, pt, l + .18, r - .18, wallD, plinthZ, top - plinthZ)
      }
      eaveBeam(gate, pt, l, r, halfD, top, eave - top - .24, true, true, i === pitch.length - 1)
    }
  }

  // North & south gable-end eave friezes (side=1, 3)
  for (const side of [1, 3]) {
    const pt = plane(0, 0, side)
    const segs = 3
    for (let j = 0; j < segs; j++) {
      eaveBeam(gate, pt, D * (j / segs - .5), D * ((j + 1) / segs - .5),
        W / 2 + .24, top, eave - top - .24, false, false)
    }
  }

  // Dark timber bracket-zone core block preventing any light leak under eaves.
  block('plain', 0, 0, top, W + .38, D - .12, eave - top - .10, 0x43241e, B)

  // Single-eave yellow-glazed xieshan roof (单檐歇山顶, 28.04 m x 13.14 m eaves,
  // 21.60 m ridge, detail=1 ribbed tiles, eave end-tiles, 5-beast hip ridges,
  // gable bargeboards & scaled chiwen finials via palaceCining's roofKit).
  const roof = roofKit(gate, .56)
  palaceRoof(roof, 0, 0, 28.04, 13.14, eave, rise, 21.60, 0, 1, false, true)
}

function buildWingGate(shop, way, spec) {
  const deck = 2.02
  const rampHalf = 7.52
  const gate = frame(shop, way.x + spec.dx, way.n + spec.dn, spec.angle)

  // 1. Terrace deck, side passage walkways & edge balustrades
  buildTerrace(gate, spec, deck, rampHalf)

  // 2. Plaza-facing (-b) & outer-facing (+b) tripartite 礓磋 + 踏跺 approaches
  buildApproach(frame(gate, 0, spec.terr.bFront, 0), spec.frontRun, .125, deck)
  buildApproach(frame(gate, 0, spec.terr.bRear, pi), spec.rearRun, .125, deck)

  // 3. Short north & south Kangxi connecting firewalls (顺墙)
  for (const w of spec.walls) buildFirewall(gate, w, deck)

  // 4. 5-bay through-hall gatehouse & single-eave yellow-glazed xieshan roof
  buildGatehouse(gate, deck)
}

export function buildWings(shop, ways) {
  const modeled = []
  if (!ways) return modeled
  for (const spec of WING_SPECS) {
    const way = ways.get(spec.id)
    if (!way) continue
    buildWingGate(shop, way, spec)
    modeled.push(way.id)
  }
  return modeled
}
