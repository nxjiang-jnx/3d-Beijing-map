import { plane, polygon, signs } from './palaceSurface.js'
import { palaceRoof } from './palaceRoofs.js'
import { frame, roofKit } from './palaceCining.js'

// 月华门 (OSM 639048970, rel 8861581, west of Qianqinggong forecourt, facing west)
// and 日精门 (OSM 639048965, rel 8861580, east of Qianqinggong forecourt, facing east).
//
// Reference URLs:
// - Map footprints & passageways (© OpenStreetMap contributors, ODbL):
//   https://www.openstreetmap.org/way/639048970
//   https://www.openstreetmap.org/relation/8861581
//   https://www.openstreetmap.org/way/639048965
//   https://www.openstreetmap.org/relation/8861580
// - Palace Museum architectural catalog (neither gate has a standalone entry in
//   the 142-item catalog; sibling inner-court and lateral gates used for Ming-Qing
//   construction standards and elevation benchmarks):
//   https://www.dpm.org.cn/explore/building/236472.html (乾清宫)
//   https://www.dpm.org.cn/explore/building/236473.html (乾清门)
//   https://www.dpm.org.cn/explore/building/236582.html (坤宁门: 3-bay single-eave xieshan sibling)
//   https://www.dpm.org.cn/explore/building/236496.html (隆宗门)
//   https://www.dpm.org.cn/explore/building/236497.html (景运门)
//   https://www.dpm.org.cn/explore/building/236540.html (协和门: 11.43 m deck-to-ridge benchmark)
// - Layout & neighboring wing agencies (东庑、西庑):
//   https://zh.wikipedia.org/wiki/乾清宫
// - Public photographs (Wikimedia Commons):
//   https://commons.wikimedia.org/wiki/File:月华门.JPG
//   https://commons.wikimedia.org/wiki/File:中国北京市西城区China_Beijing,_Xicheng_District,_China_Xinjiang_-_panoramio_(54).jpg
//   https://commons.wikimedia.org/wiki/File:中国北京市西城区China_Beijing,_Xicheng_District,_China_Xinjiang_-_panoramio_(55).jpg
//   https://commons.wikimedia.org/wiki/File:Jinghemen_Gate_of_Forbidden_City_20160826.jpg
//   https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_406.jpg
//
// Suggested cameras (palace frame [east, north, height] in metres):
// - 月华门 courtyard 3/4 (east face): [-24, 622, 7.5] -> [-51.1, 640.1, 5.2]
// - 月华门 alley front (west face, clear of 遵义门): [-65.0, 631.5, 4.2] -> [-53.5, 640.1, 4.6]
// - 日精门 courtyard 3/4 (west face): [28, 622, 7.5] -> [55.9, 640.0, 5.2]
// - 日精门 alley front (east face, clear of east wall): [68.2, 630.0, 4.2] -> [58.0, 640.0, 4.6]
// - Qianqinggong forecourt twin-gate overview: [2, 608, 28] -> [2, 642, 4.5]
//
// Verified vs. estimated / unverified architectural details:
// - Verified from OSM + Commons photos: 3-bay wide (面阔三间, ~0.29:0.42:0.29),
//   yellow glazed single-eave xieshan roof (黄琉璃瓦单檐歇山顶), unbalustraded
//   single-tier stone terrace (台明) with central E/W staircases (踏跺) of unequal
//   runs matching the map, open central walk-through gate passage (明间穿堂) with
//   double red palace doors, courtyard-facing open veranda (出廊) with 4 columns
//   and flanking square-lattice windows (方格槛窗) over gray-brick sill walls
//   (青砖槛墙), and vertical red-bordered dark-blue bilingual plaque (竖匾).
// - Estimated / unverified (could not be confirmed from measured drawings or full
//   alley-side elevation photos):
//   1. Exact heights (terrace 1.05 m, column top 5.05 m, eave 6.85 m, roof rise
//      4.40 m, ridge base 11.25 m) are photogrammetrically fitted from the Commons
//      courtyard views and DPM catalog benchmarks rather than official surveys
//      (OSM 3D tags of 10-15 m appear exaggerated relative to adjacent wings).
//   2. Outer alley-facing side bays (west face of 月华门, east face of 日精门) lack
//      unobstructed full-elevation public photos and are modeled as solid red walls
//      behind the outer veranda (前檐为墙) by analogy with sibling 3-bay gate 坤宁门
//      (DPM 236582) and Commons Beijing (November 2016) - 406.jpg.
//   3. Bracket set tiering (2-tier painted projection approximating 单昂三踩斗栱),
//      ridge beast count (driven by palaceRoof hip length), stair step count (6
//      steps vs. sloped 礓礤), 9x9 gilded door studs, door-pins (门簪), stone
//      door-pillows (门枕石), stylized bilingual plaque strokes (relief only, not
//      calligraphic transcription), and exact north/south abutment joints against
//      南书房/懋勤殿 and 上书房/端凝殿 are estimates.

const stone = 0xe4ddd0, white = 0xf3eee3, brick = 0x9b9994
const red = 0x8f241d, plasterCol = 0xc2867c, wood = 0x4b211a
const gilt = 0xe4ae52, bronze = 0x9a7241, blue = 0x223a5c, teal = 0x225850
const B = 'building', pi = Math.PI

// Place an axis-aligned local box via a face plane so all four sides remain
// symmetric regardless of plane orientation.
function putBox(shop, pt, u, v, z, w, d, h, mat, col) {
  const [x0, n0] = pt(u - w / 2, v, z)
  const [x1, n1] = pt(u + w / 2, v + d, z)
  shop.block(mat, (x0 + x1) / 2, (n0 + n1) / 2, z, Math.abs(x1 - x0), Math.abs(n1 - n0), h, col, B)
}

function terrace(shop, w, d, h) {
  const { block } = shop
  block('base', 0, 0, .08, w - .16, d - .16, h - .37, 0xc4beb2, B, 3.2)
  block('panel', 0, 0, h - .29, w - .10, d - .10, .14, stone, B, 1.8)
  block('slab', 0, 0, h - .15, w, d, .15, white, B, 1.15)
}

// Plain stone flight (踏跺) with sloped stone cheek walls (垂带) and no balustrades.
// Local origin is at the terrace edge (b = 0), climbing from b = -run (low) to b = 0 (high).
function stairFlight(shop, width, run, low, high) {
  const { block, quad } = shop
  const steps = 6
  const tread = run / steps
  const cheek = .36
  for (let i = 0; i < steps; i++) {
    const top = low + (high - low) * (i + 1) / steps
    const b = -run + (i + .5) * tread
    block('base', 0, b, low, width, tread, top - low, 0xddd7cb, B, 1.7)
    block('slab', 0, b - tread * .5 + .035, top - .04, width, .07, .042, white, B)
  }
  const p = (u, t, dz) => [u, -run * (1 - t), low + (high - low) * t + dz]
  for (const s of signs) {
    const u0 = s * (width / 2), u1 = s * (width / 2 + cheek)
    const [lo, hi] = s > 0 ? [u0, u1] : [u1, u0]
    quad('slab', [p(lo, 0, .12), p(hi, 0, .12), p(hi, 1, .06), p(lo, 1, .06)], white, B, 1, 3)
    quad('base', [[u1, -run, low], [u1, 0, low], p(u1, 1, .06), p(u1, 0, .12)], stone, B)
    quad('base', [[u0, -run, low], [u0, 0, low], p(u0, 1, .06), p(u0, 0, .12)], 0xd1cabd, B)
    quad('base', [[lo, -run, low], [hi, -run, low], p(hi, 0, .12), p(lo, 0, .12)], stone, B)
  }
}

function column({ drum }, x, n, z, top, r) {
  drum('base', x, n, z, r * 1.46, r * 1.42, .14, stone, B, 12)
  drum('plain', x, n, z + .14, r * 1.38, r * 1.14, .11, 0xbfb5a3, B, 12)
  drum('column', x, n, z + .25, r, r * .94, top - z - .23, 0xd48b78, B, 14)
  drum('cuff', x, n, top - .10, r * .96, r * 1.05, r * 2.8, 0xffefd9, B, 14)
}

// Painted eave beams (额枋), spandrels (雀替), and 2-tier bracket sets (斗栱).
function entablature(shop, pt, l, r, b, y, h, detail) {
  const { quad } = shop
  const panel = (mat, L, U, off, v, H, col = 0xffffff, rep = 1) => quad(
    mat,
    [pt(L, b + off, y + v), pt(U, b + off, y + v), pt(U, b + off, y + v + H), pt(L, b + off, y + v + H)],
    col, B, rep
  )
  panel('tieLower', l, r, .09, 0, h * .27)
  panel('tie', l, r, .115, h * .27, h * .28)
  panel('plain', l, r, .145, h * .275, .035, gilt)
  panel('dougong', l, r, 0, h * .55, h * .45, 0xeddbc4, 2)
  if (!detail) return
  for (const s of signs) {
    const start = s < 0 ? l : r
    const span = (r - l) * .20
    const q = (t, z) => pt(start - s * t * span, b + .13, y + h * z)
    quad('spandrel', [q(0, -.18), q(.52, -.105), q(1, 0), q(0, 0)], 0xffeabd, B)
  }
  const count = Math.max(3, Math.round((r - l) / 1.15))
  for (let i = 0; i < count; i++) {
    const u = l + (r - l) * (i + .5) / count
    for (let j = 0; j < 2; j++) {
      const Y = y + h * (.57 + .16 * j)
      putBox(shop, pt, u, b + .05 + j * .14, Y, .28 + j * .14, .44 + j * .20, h * .13, 'plain', j ? teal : blue)
      panel('cuff', u - .10, u + .10, .49 + j * .34, h * (.57 + .16 * j), h * .12, 0xefdbb5)
    }
  }
}

// Courtyard-side flanking bay: gray-brick sill wall (青砖槛墙), red sill trim,
// 4-panel square-lattice window (方格槛窗), and upper transom grille (风窗).
function sideBayWindow({ quad }, pt, l, r, b, z, h) {
  const panel = (mat, x0, x1, y0, y1, off, col = 0xffffff, rep = 1) => quad(
    mat,
    [pt(x0, b + off, y0), pt(x1, b + off, y0), pt(x1, b + off, y1), pt(x0, b + off, y1)],
    col, B, rep
  )
  const sillTop = z + h * .31
  const winTop = z + h * .84
  panel('base', l, r, z, z + .22, .08, 0xb8b2a8, 2)
  panel('base', l, r, z + .22, sillTop, .06, brick, 2)
  panel('plain', l, r, sillTop - .06, sillTop + .14, .11, red)
  panel('plain', l, r, winTop, winTop + .08, .11, red)
  panel('plain', l, r, z + h - .08, z + h, .10, red)
  const n = 4, w = (r - l) / n
  for (let i = 0; i < n; i++) {
    const a = l + i * w, A = a + w
    panel('plain', a, A, sillTop + .14, z + h - .08, .025, 0x2c1b18)
    panel('lattice', a + .065, A - .065, sillTop + .19, winTop - .06, .065, 0xeeebe4)
    panel('lattice', a + .06, A - .06, winTop + .08, z + h - .08, .065, 0xe8e3d9)
    for (const u of [a + .035, A - .035]) {
      panel('plain', u - .035, u + .035, sillTop + .14, z + h - .05, .095, red)
    }
    panel('plain', a + .05, A - .05, sillTop + .14, sillTop + .19, .095, red)
    panel('plain', a + .05, A - .05, winTop - .05, winTop, .095, red)
  }
}

// Swung-open red palace door leaf (朱红实榻大门) with 9x9 gilded door studs (鎏金门钉),
// bronze knocker plate (铺首), and gilt corner straps.
function palaceDoorLeaf(shop, aFace, bHinge, z, leafW, leafH, inwardSign) {
  const { block, quad } = shop
  const thick = .13
  const bMid = bHinge - leafW / 2
  const aMid = aFace + inwardSign * (thick / 2)
  block('column', aMid, bMid, z, thick, leafW, leafH, 0xba4b3d, B)
  block('plain', aMid, bHinge - .05, z, thick + .03, .10, leafH, red, B)
  block('plain', aMid, bHinge - leafW + .05, z, thick + .03, .10, leafH, red, B)
  block('plain', aMid, bMid, z, thick + .02, leafW, .14, gilt, B)
  block('plain', aMid, bMid, z + leafH - .10, thick + .02, leafW, .10, gilt, B)
  // Visible face pointing toward the center of the walk-through passage.
  const aVis = aFace + inwardSign * (thick + .018)
  const stud = (bv, zv, r, col) => {
    const p = (db, dz) => [aVis, bv + db, zv + dz]
    quad('plain', [p(-r, -r), p(r, -r), p(r, r), p(-r, r)], col, B)
  }
  const marginB = .24, marginTop = .26, marginBot = .92
  for (let row = 0; row < 9; row++) {
    const zv = z + marginBot + (leafH - marginBot - marginTop) * row / 8
    for (let col = 0; col < 9; col++) {
      const bv = bHinge - marginB - (leafW - 2 * marginB) * col / 8
      stud(bv, zv, .036, gilt)
    }
  }
  // Bronze knocker boss and ring (铺首衔环) near the latch edge.
  const bk = bHinge - leafW + .36, zk = z + leafH * .44
  stud(bk, zk, .11, bronze)
  stud(bk, zk - .11, .065, gilt)
}

// Vertical imperial gate plaque (竖匾) on the outer/front eave face (side = 2).
// Red frame with cloud ears, gilt inner bead, deep indigo field, and stylized
// bilingual relief columns (Manchu on viewer's left, Chinese on viewer's right).
function gatePlaque(shop, pt, b, zCenter, w, h, isYuehua) {
  const { quad } = shop
  const rect = (u0, u1, v0, v1, off, col) => quad(
    'plain',
    [pt(u0, b + off, zCenter + v0), pt(u1, b + off, zCenter + v0),
      pt(u1, b + off, zCenter + v1), pt(u0, b + off, zCenter + v1)],
    col, B
  )
  const hw = w / 2, hh = h / 2
  putBox(shop, pt, 0, b, zCenter - hh, w, .08, h, 'plain', red)
  for (const s of signs) {
    putBox(shop, pt, s * (hw + .05), b + .01, zCenter - hh * .74, .10, .06, h * .74, 'plain', red)
    for (const k of signs) {
      putBox(shop, pt, s * (hw + .02), b + .02, zCenter + k * hh * .82 - .055, .20, .065, .11, 'plain', red)
      rect(s * hw * .72, s * (hw + .09), k * hh * .82 - .018, k * hh * .82 + .018, .09, gilt)
    }
  }
  rect(-hw * .80, hw * .80, -hh * .84, hh * .84, .085, gilt)
  rect(-hw * .73, hw * .73, -hh * .78, hh * .78, .095, 0x1e2958)
  const stroke = (u0, v0, u1, v1, t = .012) => {
    const du = u1 - u0, dv = v1 - v0, L = Math.hypot(du, dv) || 1
    const nx = -dv / L * t, ny = du / L * t
    quad('plain', [
      pt(u0 + nx, b + .108, zCenter + v0 + ny),
      pt(u0 - nx, b + .108, zCenter + v0 - ny),
      pt(u1 - nx, b + .108, zCenter + v1 - ny),
      pt(u1 + nx, b + .108, zCenter + v1 + ny)
    ], 0xffdc80, B)
  }
  const path = (...c) => { for (let i = 2; i < c.length; i += 2) stroke(c[i - 2], c[i - 1], c[i], c[i + 1]) }
  // Manchu vertical relief column on viewer's left (u < 0 in plane side=2).
  for (let j = 0; j < 3; j++) {
    const y0 = hh * (.64 - .48 * j)
    stroke(-hw * .30, y0, -hw * .30, y0 - hh * .34, .011)
    for (let k = 0; k < 5; k++) {
      stroke(-hw * .30, y0 - k * .055, -hw * .30 + (k % 2 ? -.045 : .055), y0 - k * .055 - .025, .009)
    }
  }
  // Chinese vertical relief column on viewer's right (u > 0): 月華門 or 日精門.
  const cx = hw * .28
  if (isYuehua) {
    // 月
    path(cx - .06, .34, cx - .06, .16, cx + .06, .16, cx + .06, .34, cx - .06, .34)
    stroke(cx - .05, .28, cx + .05, .28)
    stroke(cx - .05, .22, cx + .05, .22)
    // 華
    stroke(cx - .08, .08, cx + .08, .08)
    stroke(cx - .04, .11, cx - .04, .05)
    stroke(cx + .04, .11, cx + .04, .05)
    stroke(cx - .09, .01, cx + .09, .01)
    stroke(cx - .07, -.05, cx + .07, -.05)
    stroke(cx, .06, cx, -.10)
  } else {
    // 日
    path(cx - .06, .34, cx + .06, .34, cx + .06, .17, cx - .06, .17, cx - .06, .34)
    stroke(cx - .05, .255, cx + .05, .255)
    // 精
    stroke(cx - .07, .09, cx - .07, -.09)
    stroke(cx - .10, .02, cx - .04, .02)
    stroke(cx - .01, .08, cx + .09, .08)
    stroke(cx + .04, .10, cx + .04, .01)
    path(cx, -.01, cx + .08, -.01, cx + .08, -.09, cx, -.09, cx, -.01)
  }
  // 門 (bottom character, shared by both gates)
  path(cx - .08, -.38, cx - .08, -.18, cx - .01, -.18, cx - .01, -.25, cx - .08, -.25)
  path(cx + .08, -.38, cx + .08, -.18, cx + .01, -.18, cx + .01, -.25, cx + .08, -.25)
}

// Build one 3-bay inner-court lateral gate in its local rotated frame:
// local +a/-a = ridge axis (N-S, 3 bays), local -b (side=0) = Qianqinggong
// courtyard side, local +b (side=2) = outer alley front side (西一长街 / 东一长街).
function buildGate(shop, runIn, runOut, isYuehua) {
  const { block, quad } = shop
  const deck = 1.05
  const top = 5.05
  const eave = 6.85
  const rise = 4.40
  // Keep roofW + 2*0.121 m end-tile projection strictly inside ±10.30 m neighbor bounds.
  const roofW = 20.30
  const roofD = 15.26
  const ridgeW = 13.40
  const terraceW = 20.52
  const terraceD = 17.30

  // 3 bays wide: [5.02, 7.26, 5.02] m across 17.30 m column span.
  const colA = [-8.65, -3.63, 3.63, 8.65]
  const outerB = 5.95
  const courtWallB = -4.25
  const alleyWallB = 4.65
  const doorB = 1.30
  const clearHalfA = 3.52
  const doorHalfA = 2.28
  const doorH = 3.48
  const colR = .255

  // 1. Single-tier stone terrace and asymmetric E/W staircases.
  terrace(shop, terraceW, terraceD, deck)
  stairFlight(frame(shop, 0, -terraceD / 2, 0), 6.40, runIn, .08, deck)
  stairFlight(frame(shop, 0, terraceD / 2, pi), 6.32, runOut, .08, deck)

  // 2. Flanking side chambers (两次间) and north/south gable end walls (山墙).
  const wallDepth = alleyWallB - courtWallB
  const wallMidB = (alleyWallB + courtWallB) / 2
  const chamberW = 8.78 - clearHalfA
  const chamberMidA = (8.78 + clearHalfA) / 2
  for (const s of signs) {
    // Solid chamber core behind side bays (exterior-only; corridor walls form the inner faces).
    block('plaster', s * chamberMidA, wallMidB, deck, chamberW, wallDepth, top - deck, plasterCol, 'wall')
    block('base', s * chamberMidA, wallMidB, deck, chamberW + .04, wallDepth + .04, .80, 0xb5afa5, B, 2.5)
    // Continuous north/south gable wall spanning between outer veranda columns.
    block('plaster', s * 8.72, 0, deck, .42, outerB * 2, top - deck, plasterCol, 'wall')
    block('base', s * 8.72, 0, deck, .48, outerB * 2 + .06, .80, 0xb8b2a8, B, 2.5)
    for (const bv of [-2.0, 2.0]) column(shop, s * 8.65, bv, deck, top, .235)
    // Inner corridor golden columns (金柱) aligned on the exact transverse frame axes (a = ±3.63).
    for (const bv of [courtWallB, doorB, alleyWallB]) column(shop, s * 3.63, bv, deck, top, .24)
    // Longitudinal veranda tie beams (抱头梁/穿插枋) linking eave and golden columns.
    block('tie', s * 3.63, (-outerB + courtWallB) / 2, top - .32, .32, outerB + courtWallB, .32, 0xf2dfc2, B)
    block('tie', s * 3.63, (outerB + alleyWallB) / 2, top - .32, .32, outerB - alleyWallB, .32, 0xf2dfc2, B)
  }

  // 3. Central through-passage (明间穿堂) and veranda soffits: continuous paved
  // floor, overhead timber ceiling & transverse tie beams, palace door frame,
  // door-pins, stone pillows, and swung-open 9x9 studded red palace doors.
  quad('slab', polygon(0, 0, clearHalfA * 2 + .16, terraceD - .20).map(p => [...p, deck + .006]), white, B, 4, 10)
  quad('tie', polygon(0, 0, 17.50, outerB * 2).map(p => [...p, top - .01]), 0x7b6a52, B, 5, 5)
  for (const bv of [-outerB, courtWallB, doorB, alleyWallB, outerB]) {
    block('tie', 0, bv, top - .34, clearHalfA * 2 + .2, .38, .34, 0xf2dfc2, B, 2)
  }
  // Doorway frame (门框) and upper transom wall (走马板) at b = doorB.
  const lintelZ = deck + doorH
  block('plain', 0, doorB, lintelZ, clearHalfA * 2 + .12, .44, top - lintelZ, red, B)
  block('tie', 0, doorB, lintelZ, doorHalfA * 2 + .4, .48, .28, 0xf0d8b6, B, 2)
  block('plain', 0, doorB, deck, doorHalfA * 2, .22, .11, 0x6e251b, B) // low threshold (门槛)
  for (const s of signs) {
    const returnW = clearHalfA - doorHalfA
    block('plaster', s * (doorHalfA + returnW / 2), doorB, deck, returnW, .42, doorH, plasterCol, 'wall')
    block('plain', s * (doorHalfA + .09), doorB, deck, .22, .48, doorH + .12, red, B) // jamb
    block('base', s * (doorHalfA + .14), doorB + .18, deck, .34, .68, .48, stone, B) // stone door-pillow (门枕石)
    // Swung-open red palace door leaf folded inward toward the courtyard.
    palaceDoorLeaf(shop, s * (doorHalfA - .05), doorB - .08, deck + .04, 2.18, doorH - .10, -s)
  }
  // Four carved door-pins (门簪) on the outer/front (+b) face of the door lintel.
  for (const u of [-1.52, -.52, .52, 1.52]) {
    block('plain', u, doorB + .34, lintelZ + .02, .22, .28, .24, red, B)
    block('plain', u, doorB + .49, lintelZ + .05, .17, .03, .17, gilt, B)
  }

  // 4. Outer eave columns, courtyard side-bay lattice windows, alley-side front
  // plaque (positioned proud of the tie/gilt molding), and 4-sided entablature.
  for (const side of [0, 2]) {
    const pt = plane(0, 0, side)
    const courtyard = side === 0
    for (const a of colA) column(shop, a, courtyard ? -outerB : outerB, deck, top, colR)
    for (let i = 0; i < 3; i++) {
      const l = colA[i], r = colA[i + 1]
      if (courtyard && i !== 1) {
        sideBayWindow(shop, pt, l + .22, r - .22, -courtWallB, deck, top - deck)
      }
      entablature(shop, pt, l, r, outerB, top, eave - top - .24, true)
    }
    if (!courtyard) {
      gatePlaque(shop, pt, outerB + .16, top + .14, .88, 1.24, isYuehua)
    }
  }
  for (const side of [1, 3]) {
    const pt = plane(0, 0, side)
    for (let j = 0; j < 3; j++) {
      const l = outerB * (2 * j / 3 - 1)
      const r = outerB * (2 * (j + 1) / 3 - 1)
      entablature(shop, pt, l, r, 8.78, top, eave - top - .24, false)
    }
  }

  // 5. Shadowed entablature core recessed behind the dougong panels, plus yellow glazed xieshan roof.
  block('plain', 0, 0, top, 17.44, outerB * 2 - .14, eave - top - .18, 0x3f221b, B)
  const roof = roofKit(shop, .52)
  palaceRoof(roof, 0, 0, roofW, roofD, eave, rise, ridgeW, 0, 1, false, true)
}

// Gate definitions keyed by OSM outline way ID:
// [id, centerOffsetX, centerOffsetN, frameAngle, courtyardStairRun, alleyStairRun, isYuehua]
// Center offsets align the symmetric hall/roof axis inside each asymmetric stair bbox.
const GATES = [
  [639048970, -.359, .000, pi / 2 - .0200, 3.35, 2.70, true],   // 月华门 (west, facing west)
  [639048965, .507, -.003, -pi / 2 - .0258, 2.95, 1.93, false], // 日精门 (east, facing east)
]

// Short wall sections beneath the gate's overhanging hips. The adjacent
// wings stop at the mapped eave lines, beyond the gate's actual end walls.
function joinWing(site, side, offset, depth, end) {
  const { block, quad } = site
  const start = 8.88, x = side * (start + end) / 2, w = end - start
  block('base', x, offset, .08, w, depth + .09, 1.52, brick, B, 1.75)
  block('plaster', x, offset, 1.60, w, depth, 3.35, plasterCol, 'wall')
  block('tie', x, offset, 4.95, w, depth + .08, .34, 0xf2dfc2, B)
  block('plain', x, offset, 5.29, w, depth + .09, .28, wood, B)
  for (const s of signs) {
    const eave = offset + s * (depth / 2 + .24)
    const point = (a, b, z) => [x + a * w / 2, b, z]
    quad('glaze', [point(-1, eave, 5.51), point(1, eave, 5.51),
      point(1, offset, 6.21), point(-1, offset, 6.21)], 0xffefd3, 'roof', w / 2.65, 2.4)
  }
}

export function buildYuehua(shop, ways) {
  const built = []
  for (const [id, dx, dn, angle, runIn, runOut, isYuehua] of GATES) {
    const way = ways?.get(id)
    if (!way) continue
    const x = way.x + dx, n = way.n + dn
    const site = frame(shop, x, n, angle)
    buildGate(site, runIn, runOut, isYuehua)
    const attach = (id, side, depth, end) => {
      const joint = ways.get(id)
      if (!joint) return
      const offset = (joint.n - n) * Math.cos(angle) - (joint.x - x) * Math.sin(angle)
      joinWing(site, side, offset, depth, end)
    }
    // South to 南书房 / 上书房. The northwestern joint 639070155 is
    // supplied with 懋勤殿. At 端凝殿 the wall sits 1.16 m inside its eaves.
    if (isYuehua) attach(639048814, -1, 7.27, 10.56)
    else {
      attach(639048698, 1, 8.62, 10.56)
      if (ways.has(639080214)) attach(639080226, -1, 8.72, 11.58)
    }
    built.push(id)
  }
  return built
}
