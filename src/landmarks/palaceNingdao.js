import { polygon, plane, signs } from './palaceSurface.js'
import { frame, roofKit } from './palaceCining.js'

// 武英殿东西配殿：凝道殿 (OSM 40542455，东配殿，坐东朝西) 与 焕章殿 (OSM 40542456，西配殿，坐西朝东；OSM 标签误作“梚章殿”)。
//
// 参考资料与验证来源：
// - 故宫博物院建筑图录《武英殿》：
//   https://www.dpm.org.cn/shtml/116/@/17769.html
//   (存档 https://web.archive.org/web/20131013122347/http://www.dpm.org.cn/shtml/116/@/17769.html )
//   及故宫博物院官网 https://www.dpm.org.cn/ （记载武英殿建筑群、东西配殿凝道殿/焕章殿、1869/1901年焚毁重建与2002–2005年武英殿试点大修）。
// - 维基百科《武英殿》（引黄希明《紫禁城内武英殿》《紫禁城》2005年第1期及中国园林网建筑条目，明确记载东西配殿均面阔五间、黄琉璃瓦单檐悬山顶、原为前出廊后改为正间前出廊）：
//   https://zh.wikipedia.org/wiki/%E6%AD%A6%E8%8B%B1%E6%AE%BF
//   https://web.archive.org/web/20200401011320/https://www.yuanlin.com/gujian/Html/Detail/2006-4/1678.html
// - Wikimedia Commons 武英殿建筑群图集：
//   https://commons.wikimedia.org/wiki/Category:Hall_of_Military_Prowess
// - 匾额沿革参考：春花《清代紫禁城武英殿建筑群建筑名匾额变迁》，《紫禁城》2015年第12期。
// - 平面位置与邻接边界核验：© OpenStreetMap contributors, ODbL（palace.json.gz 40542455/40542456，
//   已核对北邻廊房 40542459/40542460、外院墙 42569640/42569638、南侧值房 42569637/42569635 及 palaceWuying.js 的 40542454/43512262，均无重叠）。
//
// 建议相机（紫禁城局部坐标 [向东, 向北, 高度]，单位：米）：
// 1. 院落双殿对景：pos=[-220, 145, 9.0]  target=[-219, 165, 4.8]  （自武英门北甬路总览东西配殿对称关系）
// 2. 凝道殿正面近景：pos=[-213, 159, 4.2] target=[-192, 163, 4.6]  （检验西立面“正间前出廊”、垂带踏跺、匾额与次梢间槛窗）
// 3. 凝道殿西南仰视：pos=[-206, 142, 6.2] target=[-192, 154, 6.4]  （检验单檐悬山顶出梢七檩、博风板、悬鱼、垂脊仙人走兽与山尖墙衔接）
// 4. 焕章殿东南仰视：pos=[-230, 154, 5.2] target=[-250, 164, 5.2]  （检验西配殿东立面及北端与廊房 40542460 边界无穿插）
// 5. 高空轴测俯视：pos=[-219, 134, 34.0]  target=[-219, 166, 4.0]  （核查屋面举折、正脊正吻及与武英殿/武英门净距）
//
// 无法核实的形制与估算项（仅建外部，不含室内）：
// 1. 精确进深与出檐尺寸：公开图录未载两殿实测进深；OSM 屋檐外框东西向宽度因航拍视差略有差异（凝道殿约 11.51 m，焕章殿约 9.53 m）。
//    模块按各自 OSM 实测外框定屋面总长总深（避免侵入外院墙及北邻廊房），并推算柱网进深（约 8.35 m / 7.23 m）与悬山出梢（每端约 0.86 m）。
// 2. 竖向标高与开间比例：参照 palaceWuying.js（武英门台明 0.94 m/檐高 6.56 m，武英殿台明 1.14 m/檐高 8.12 m）的等级递降关系，
//    估算两配殿台明顶 0.78 m、柱顶 4.68 m、檐口 5.95 m、脊底 9.20 m；面阔五间比例沿用武英殿 5 间比例 [0.182, 0.200, 0.236, 0.200, 0.182]。
// 3. 斗拱踩数与檐下彩画：未获两殿近景测绘立面，按紫禁城外朝黄琉璃瓦配殿常规等级以单昂/三踩尺度简化建出两层出挑斗拱、额枋与雀替。
// 4. 外檐装修与踏跺细部：依“原为前出廊，后改为正间前出廊”记载，明间内退 1.65 m 设四扇隔扇门、横披、门簪与两侧封廊墙，次梢间封齐前檐柱设青白石下碱红砖槛墙与四扇槛窗；
//    正间前设五级无栏杆垂带踏跺与步步石坪。具体棂格纹样与级数为官式通例估算。
// 5. 悬山屋顶走兽数量与山面雕饰：未获屋角近景照片核实确切走兽数目（可能为 3 或 5），按外朝黄瓦配殿常见规制于四条垂脊各置骑凤仙人 + 5 走兽 + 垂兽，
//    正吻以 roofKit(0.48) 缩放；七檩出梢、博风板、悬鱼及惹草依清代官式悬山顶营造通例推拟。
// 6. 匾额字形与隐蔽立面：匾额按官式蓝底金框红边云耳牌匾及示意性鎏金竖行笔划建模；背檐墙及贴邻廊房的北山墙因被遮挡，按清宫外围封护红墙加青白石下碱做法推拟。

const B = 'building', R = 'roof', W_KIND = 'wall'
const pi = Math.PI, tau = 2 * pi
const stone = 0xe8e0d1, white = 0xf4efe5, red = 0x8e2720, wood = 0x4f1e19
const gilt = 0xe2ac50, blue = 0x243d5c, teal = 0x215750, darkWood = 0x5c2e21, yellow = 0xe2a84e

const HALLS = [
  { id: 40542455, east: true, plaqueKind: 'ningdao' },
  { id: 40542456, east: false, plaqueKind: 'huanzhang' }
]

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

// Fit a tight oriented rectangle to the OSM polygon so each roof aligns with
// the courtyard's ~0.6–0.9 deg azimuth and never clips adjacent ways or walls.
function footprint(way, east) {
  const pts = Array.isArray(way.p) ? way.p : []
  const ring = pts.length > 1 && pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]
    ? pts.slice(0, -1) : pts
  if (ring.length < 4) {
    return {
      cx: way.x, cn: way.n,
      length: way.d ?? 26.8, depth: way.w ?? 10.5,
      angle: (east ? -pi / 2 : pi / 2) - 0.011
    }
  }
  let sumDx = 0, sumDn = 0
  for (let i = 0; i < ring.length; i++) {
    const [x0, n0] = ring[i], [x1, n1] = ring[(i + 1) % ring.length]
    const dx = x1 - x0, dn = n1 - n0
    if (Math.hypot(dx, dn) > 12 && Math.abs(dn) > Math.abs(dx)) {
      const s = dn >= 0 ? 1 : -1
      sumDx += s * dx
      sumDn += s * dn
    }
  }
  const tilt = sumDn > 0 ? -Math.atan2(sumDx, sumDn) : -0.011
  const c = Math.cos(tilt), s = Math.sin(tilt)
  // eEast = (c, s), eNorth = (-s, c)
  let minE = Infinity, maxE = -Infinity, minN = Infinity, maxN = -Infinity
  for (const [px, pn] of ring) {
    const uE = px * c + pn * s
    const uN = -px * s + pn * c
    if (uE < minE) minE = uE
    if (uE > maxE) maxE = uE
    if (uN < minN) minN = uN
    if (uN > maxN) maxN = uN
  }
  const cE = (minE + maxE) / 2, cN = (minN + maxN) / 2
  return {
    cx: cE * c - cN * s,
    cn: cE * s + cN * c,
    length: maxN - minN,
    depth: maxE - minE,
    angle: (east ? -pi / 2 : pi / 2) + tilt
  }
}

// Multi-course Qing stone platform (散水、土衬、台帮、压面、阶条石与台明海墁).
function plinth({ block, quad }, wBase, bFront, bRear, zTop) {
  const z0 = 0.085
  const dBase = bRear - bFront
  const bMid = (bFront + bRear) / 2
  // Rain apron (散水) slightly broader on exposed sides, kept inside the OSM north/south footprint.
  const apronFront = bFront - 0.52, apronRear = bRear + 0.12
  block('base', 0, (apronFront + apronRear) / 2, z0, wBase + 0.36, apronRear - apronFront, 0.048, 0xbab4a9, B, 2.2)
  // Footing (土衬石)
  block('base', 0, bMid, z0, wBase + 0.18, dBase + 0.14, 0.155, 0xc7c0b4, B, 3.0)
  // Plinth body (台帮陡板石)
  block('base', 0, bMid, 0.24, wBase, dBase, zTop - 0.42, 0xd9d2c5, B, 2.8)
  // Molded waist / belt course (压面下枋)
  block('panel', 0, bMid, zTop - 0.18, wBase + 0.07, dBase + 0.07, 0.07, stone, B, 1.8)
  // Coping slab (阶条石)
  block('slab', 0, bMid, zTop - 0.11, wBase + 0.16, dBase + 0.16, 0.11, white, B, 1.15)
  // Subtle terrace paving inset inside the coping border
  quad('paver', polygon(0, bMid, wBase - 0.36, dBase - 0.36).map(p => [...p, zTop + 0.005]), 0xe8e2d6, B, wBase / 1.5, dBase / 1.5)
}

// Five-step central stone flight with sloping cheek curbs (垂带踏跺) and landing pad.
function stairs({ block, quad }, bFront, width, run, low, high) {
  const steps = 5, tread = run / steps
  const bStart = bFront - run
  // Ground-level landing pad (步步石坪) in front of the stairs
  block('slab', 0, bStart - 0.68, 0.085, width + 1.28, 1.44, 0.032, 0xdcd6ca, B, 1.35)
  for (let i = 0; i < steps; i++) {
    const top = low + (high - low) * (i + 1) / steps
    const bMid = bStart + (i + 0.5) * tread
    block('base', 0, bMid, 0.085, width, tread + 0.01, top - 0.085, 0xe3ddd0, B, 1.6)
    block('plain', 0, bStart + i * tread + 0.025, top - 0.038, width, 0.056, 0.04, stone, B)
  }
  const cheek = (u, t, dz) => [u, bStart + run * t, low + (high - low) * t + dz]
  for (const s of signs) {
    const uIn = s * width / 2, uOut = uIn + s * 0.28
    const uL = Math.min(uIn, uOut), uR = Math.max(uIn, uOut)
    // Sloping curb top (垂带石顶面)
    quad('slab', [cheek(uL, 0, 0.11), cheek(uR, 0, 0.11), cheek(uR, 1, 0.11), cheek(uL, 1, 0.11)], white, B, 1, 4)
    // Outer & inner vertical cheek walls down to ground (象眼石)
    for (const u of [uIn, uOut]) {
      quad('base', [[u, bStart, 0.085], [u, bFront, 0.085], cheek(u, 1, 0.11), cheek(u, 0, 0.11)], stone, B, 2.2, 1)
    }
    // Front terminal end block (砚窝石端头)
    block('panel', (uIn + uOut) / 2, bStart - 0.07, 0.085, 0.30, 0.16, (low - 0.085) + 0.15, white, B)
  }
}

function column({ drum }, a, b, z, top, r) {
  drum('base', a, b, z, r * 1.46, r * 1.41, 0.12, stone, B, 12)
  drum('plain', a, b, z + 0.12, r * 1.36, r * 1.12, 0.10, 0xbcb3a3, B, 12)
  drum('column', a, b, z + 0.22, r, r * 0.94, top - z - 0.22, 0xcf8776, B, 16)
  drum('cuff', a, b, top - 0.10, r * 0.95, r * 1.04, 0.30, 0xfaebd2, B, 16)
}

// Four-leaf carved lattice door (明间隔扇门) or sill-mounted lattice window (次梢间槛窗).
function screenBay({ quad, block }, pt, l, r, vPlane, z, h, isWindow) {
  const panel = (mat, x0, x1, y0, y1, off, col = 0xffffff, u = 1, v = 1) =>
    quad(mat, [pt(x0, vPlane + off, y0), pt(x1, vPlane + off, y0), pt(x1, vPlane + off, y1), pt(x0, vPlane + off, y1)], col, B, u, v)

  const foot = z + (isWindow ? 1.24 : 0.16)
  const head = z + h - 0.62
  const lintelTop = z + h - 0.08

  // Deep shadow backing behind the woodwork
  panel('plain', l - 0.04, r + 0.04, z, z + h, -0.08, 0x261412)

  if (isWindow) {
    // Lower stone dado (下碱) + red masonry sill wall (槛墙) + molded sill (风槛)
    const dadoTop = z + 0.56
    const [cx, cb] = pt((l + r) / 2, vPlane - 0.16, z)
    block('base', cx, cb, z, r - l + 0.18, 0.42, dadoTop - z, 0xc4bcb0, B, 2.2)
    block('plaster', cx, cb, dadoTop, r - l + 0.16, 0.38, foot - dadoTop, 0xdc9d90, W_KIND)
    // Protruding stone & red timber window sill (窗台石 + 风槛)
    panel('base', l - 0.02, r + 0.02, foot - 0.10, foot, 0.09, 0xd9d2c5, 2, 1)
    panel('plain', l - 0.02, r + 0.02, foot - 0.02, foot + 0.08, 0.135, red)
  } else {
    // Raised wooden threshold (门槛) & flanking jambs (抱框)
    const [cx, cb] = pt((l + r) / 2, vPlane, z)
    block('plain', cx, cb, z, r - l + 0.12, 0.24, 0.16, 0x6b2219, B)
    for (const u of [l + 0.05, r - 0.05]) {
      const [jx, jb] = pt(u, vPlane + 0.02, z)
      block('plain', jx, jb, z, 0.12, 0.22, h, red, B)
    }
  }

  // Four individual door or window leaves
  const innerL = isWindow ? l + 0.04 : l + 0.12
  const innerR = isWindow ? r - 0.04 : r - 0.12
  const leafW = (innerR - innerL) / 4
  for (let i = 0; i < 4; i++) {
    const a0 = innerL + i * leafW, a1 = a0 + leafW
    const skirtTop = foot + (head - foot) * (isWindow ? 0.12 : 0.31)
    panel('door', a0, a1, foot, head, 0.035)
    panel('lattice', a0 + 0.068, a1 - 0.068, skirtTop, head - 0.095, 0.074)
    // Vertical stiles (边挺) & gilt inner fillets (金线)
    for (const t of [a0 + 0.038, a1 - 0.038]) {
      panel('plain', t - 0.034, t + 0.034, foot, head, 0.112, red)
      panel('plain', t - 0.008, t + 0.008, foot + 0.06, head - 0.05, 0.122, gilt)
    }
    // Horizontal rails (抹头)
    for (const y of [skirtTop, head - 0.088]) {
      panel('plain', a0 + 0.058, a1 - 0.058, y - 0.026, y + 0.012, 0.114, gilt)
    }
    if (!isWindow) {
      // Lower skirt bronze-gilt relief (裙板铜饰) & waist rail (绦环板)
      panel('bronze', a0 + leafW * 0.16, a1 - leafW * 0.16, foot + 0.11, skirtTop - 0.22, 0.090, 0xd9a864)
      panel('plain', a0 + 0.065, a1 - 0.065, skirtTop - 0.19, skirtTop - 0.11, 0.110, red)
    }
    // Upper transom grille (横披窗)
    panel('lattice', a0 + 0.055, a1 - 0.055, head + 0.075, lintelTop - 0.05, 0.078)
  }

  // Middle & top horizontal transom rails (中槛、上槛)
  panel('plain', l, r, head - 0.02, head + 0.078, 0.126, red)
  panel('plain', l, r, lintelTop - 0.05, z + h, 0.128, red)

  // Four gilded door pins (门簪) on the center doorway lintel
  if (!isWindow) {
    for (let j = 0; j < 4; j++) {
      const u = innerL + (j + 0.5) * leafW
      const [px, pb] = pt(u, vPlane + 0.14, head + 0.02)
      block('plain', px, pb, head - 0.02, 0.11, 0.11, 0.11, gilt, B)
    }
  }
}

// Architrave beams (小额枋/大额枋), carved spandrels (雀替) and restrained two-tier brackets (斗拱).
function eaveBeam(shop, pt, l, r, vEdge, top, hTruss, detailed, isCenter) {
  const { quad, block } = shop
  const panel = (mat, x0, x1, off, dy, H, col = 0xffffff, u = 1) =>
    quad(mat, [pt(x0, vEdge + off, top + dy), pt(x1, vEdge + off, top + dy), pt(x1, vEdge + off, top + dy + H), pt(x0, vEdge + off, top + dy + H)], col, B, u)

  panel('tieLower', l, r, 0.085, 0, hTruss * 0.27)
  panel('plain', l, r, 0.135, hTruss * 0.27, 0.032, gilt)
  panel('tie', l, r, 0.11, hTruss * 0.27, hTruss * 0.28)
  panel('dougong', l, r, 0.02, hTruss * 0.55, hTruss * 0.37, 0xefdec8, 2.2)
  panel('tie', l, r, 0.36, hTruss * 0.86, hTruss * 0.14, 0xf2e4c8, 2)

  if (!detailed) return

  // Carved spandrels (雀替) flanking the column tops
  for (const s of signs) {
    const start = s < 0 ? l : r
    const span = (r - l) * (isCenter ? 0.21 : 0.17)
    const q = (t, dz) => pt(start - s * t * span, vEdge + 0.13, top + hTruss * dz)
    quad('spandrel', [q(0, -0.22), q(0.55, -0.12), q(1, 0), q(0, 0)], 0xffebbf, B)
  }

  // Two stepped tiers of projecting brackets (柱头科 + 平身科, 简化三踩尺度)
  const sets = isCenter ? 5 : 4
  for (let i = 0; i < sets; i++) {
    const u = l + (r - l) * (i + 0.5) / sets
    for (let tier = 0; tier < 2; tier++) {
      const y = top + hTruss * (0.56 + 0.14 * tier)
      const bw = 0.26 + tier * 0.15
      const bd = 0.40 + tier * 0.22
      const [x0, b0] = pt(u, vEdge + bd * 0.35, y)
      const [x1, b1] = pt(u + bw, vEdge + bd * 1.35, y)
      block('plain', x0, b0, y, Math.abs(x1 - x0), Math.abs(b1 - b0), hTruss * 0.125, tier ? teal : blue, B)
      panel('cuff', u - 0.095, u + 0.095, bd * 0.86, hTruss * (0.56 + 0.14 * tier), hTruss * 0.12, 0xf0ddb8)
    }
  }
}

// Stylized imperial vertical hall plaque (凝道殿 / 焕章殿) hung under the center bay eave.
function plaque({ block, quad }, bFace, zCenter, w, kind) {
  const draw = (u, dz, aw, ah, off, col) =>
    block('plain', u * w, bFace - off, zCenter + dz * w, aw * w, 0.06, ah * w, col, B)

  // Red outer frame, cloud ears (云耳), gilded inner border, indigo-blue ground
  draw(0, -0.54, 0.84, 1.08, 0, red)
  draw(0, -0.45, 0.60, 0.90, 0.048, gilt)
  draw(0, -0.43, 0.555, 0.86, 0.062, 0x1e2858)
  for (const s of signs) {
    draw(s * 0.39, -0.35, 0.12, 0.66, 0.008, red)
    for (const k of signs) {
      draw(s * 0.37, 0.40 * k - 0.04, 0.28, 0.11, 0.025, red)
      draw(s * 0.35, 0.39 * k - 0.01, 0.22, 0.022, 0.058, gilt)
    }
  }
  // Stylized gilded relief strokes indicating the three-character hall title
  const stroke = (x1, y1, x2, y2, rad = 0.009) => {
    const ang = Math.atan2(y2 - y1, x2 - x1)
    const p = (u, dz, s) => [w * (u - s * rad * Math.sin(ang)), bFace - 0.098, zCenter + w * (dz + s * rad * Math.cos(ang))]
    quad('plain', [p(x1, y1, 1), p(x1, y1, -1), p(x2, y2, -1), p(x2, y2, 1)], 0xffdb80, B)
  }
  const rows = [0.27, 0.0, -0.27]
  rows.forEach((yc, idx) => {
    // Central vertical spine & paired horizontal/diagonal calligraphic bars
    stroke(0, yc + 0.095, 0, yc - 0.095, 0.010)
    const wide = idx === 2 ? 0.12 : 0.105
    stroke(-wide, yc + 0.072, wide, yc + 0.072)
    stroke(-wide * 0.85, yc, wide * 0.85, yc)
    stroke(-wide, yc - 0.072, wide, yc - 0.072)
    if (idx === 0 && kind === 'ningdao') {
      stroke(-0.11, yc + 0.05, -0.075, yc - 0.06)
      stroke(0.08, yc + 0.06, 0.11, yc - 0.05)
    } else if (idx === 0) {
      stroke(-0.10, yc - 0.02, -0.04, yc + 0.07)
      stroke(0.04, yc + 0.07, 0.11, yc - 0.05)
    } else if (idx === 1) {
      stroke(-0.085, yc + 0.04, -0.085, yc - 0.05)
      stroke(0.085, yc + 0.04, 0.085, yc - 0.05)
    } else {
      stroke(-0.09, yc + 0.06, -0.09, yc - 0.06)
      stroke(0.09, yc + 0.06, 0.09, yc - 0.06)
    }
  })
}

// Horizontal 8-sided prism along local a-axis for exposed overhanging purlins (出梢檩条).
// aInner is embedded in the gable wall; aOuter is the exposed projecting tip in direction capDir (±1).
function purlin({ quad, face }, aInner, aOuter, b, z, r, capDir) {
  const seg = 8
  const ring = (a) => Array.from({ length: seg }, (_, i) => {
    const t = i * tau / seg
    return [a, b + r * Math.cos(t), z + r * Math.sin(t)]
  })
  const p0 = ring(aInner), p1 = ring(aOuter)
  for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg
    quad('column', [p0[i], p1[i], p1[j], p0[j]], 0xb77463, R, 1, 1)
  }
  const tipA = aOuter + capDir * 0.012
  const endUV = p1.map(([,u,v])=>[.5+(u-b)/(2*r),.5+(v-z)/(2*r)])
  face('plain', p1, teal, R, endUV)
  face('plain', Array.from({ length: seg }, (_, i) => {
    const t = i * tau / seg
    return [tipA, b + r * 0.62 * Math.cos(t), z + r * 0.62 * Math.sin(t)]
  }), gilt, R, endUV)
}

// Single-eave imperial overhanging gable roof (黄琉璃瓦单檐悬山顶) with curved 举折 slopes,
// corrugated tube/pan tiles, round dragon eave caps, exposed overhanging purlins, bargeboards (博风板),
// hanging fish (悬鱼), swept verge ridges (垂脊) with guardian beasts, and main ridge with chiwen.
function xuanshanRoof(sideShop, L, dRoof, eave, rise, W, dBody) {
  const roof = roofKit(sideShop, 0.48)
  const { grid, quad, face, block, figure, profiles } = roof
  const halfL = L / 2, halfD = dRoof / 2
  const zCurve = (t) => eave + rise * (0.51 * t + 0.49 * t * t)
  const bCurve = (side, t) => side * halfD * (1 - t)
  const steps = 8
  const count = Math.max(24, Math.round(L / 0.356))
  const pitch = L / count

  // 1. Front (side=-1) and rear (side=+1) corrugated yellow-glazed roof slopes
  for (const side of signs) {
    const dir = side < 0 ? 1 : -1 // keeps outward normals pointing up & out
    const rows = []
    for (let j = 0; j <= steps; j++) {
      const t = j / steps
      const b = bCurve(side, t), z = zCurve(t)
      const len = Math.hypot(halfD * t, z - eave)
      const row = []
      for (let i = 0; i <= count * 5; i++) {
        const aRaw = -halfL + (Math.floor(i / 5) + [0, 0.253, 0.397, 0.603, 0.747][i % 5]) * pitch
        const a = dir > 0 ? aRaw : -aRaw
        const phase = (aRaw + halfL) / pitch
        const lift = 0.084 * Math.max(0, -Math.cos(tau * phase)) ** 0.5
        row.push([[a, b, z + lift], phase / 8, len / 1.67 + 0.045 * Math.sin(phase * 1.56)])
      }
      rows.push(row)
    }
    grid('glaze', rows)

    // Underside soffit boarding (望板 + 檐椽) and fascia edge
    for (let j = 0; j < 2; j++) {
      const t0 = j * 0.24, t1 = (j + 1) * 0.24
      const p = (a, t) => [a, bCurve(side, t), zCurve(t) - 0.21]
      quad('rafter', [p(-halfL, t1), p(halfL, t1), p(halfL, t0), p(-halfL, t0)], 0xb79877, R, Math.round(count / 2), 1)
    }
    quad('plain', [[-halfL, side * halfD, eave - 0.21], [halfL, side * halfD, eave - 0.21],
      [halfL, side * halfD, eave], [-halfL, side * halfD, eave]], 0x863e26, R)

    // Eave tube tile ends (勾头瓦当 endTile) and flying rafters (飞椽)
    for (let i = 0; i < count; i++) {
      const a = -halfL + (i + 0.5) * pitch
      const end = (ang, out, dz) => [a + Math.sin(ang) * 0.102, side * (halfD + out), eave + dz + Math.cos(ang) * 0.100]
      const center = end(0, 0.115, -0.100)
      for (let j = 0; j < 8; j++) {
        const a0 = j * tau / 8, a1 = (j + 1) * tau / 8
        const tex = (q) => [0.5 + 0.49 * Math.sin(q), 0.5 + 0.49 * Math.cos(q)]
        face('endTile', [center, end(a0, 0.115, 0), end(a1, 0.115, 0)], 0xffffff, R, [[0.5, 0.5], tex(a0), tex(a1)])
        if (j < 2 || j >= 6) {
          quad('plain', [end(a0, 0.115, 0), end(a1, 0.115, 0), end(a1, -0.22, 0.045), end(a0, -0.22, 0.045)], yellow, R)
        }
      }
      const plank = (da, out, dz) => [a + da, side * (halfD + out), eave + dz]
      quad('rafterEnd', [plank(-0.074, 0, -0.34), plank(0.074, 0, -0.34), plank(0.074, 0, -0.19), plank(-0.074, 0, -0.19)])
      quad('rafter', [plank(-0.074, -0.78, -0.52), plank(0.074, -0.78, -0.52), plank(0.074, 0, -0.34), plank(-0.074, 0, -0.34)])
      for (const s of signs) {
        quad('plain', [plank(s * 0.074, 0, -0.34), plank(s * 0.074, 0, -0.18),
          plank(s * 0.074, -0.78, -0.36), plank(s * 0.074, -0.78, -0.52)], darkWood, R)
      }
    }
  }

  // 2. Precompute arc-length table for accurate verge-ridge guardian spacing
  const samples = 24
  const arc = [0]
  for (let i = 1; i <= samples; i++) {
    const t0 = (i - 1) / samples, t1 = i / samples
    arc.push(arc[i - 1] + Math.hypot(halfD * (t1 - t0), zCurve(t1) - zCurve(t0)))
  }
  const slopeLen = arc[samples]
  const tAtDist = (dist) => {
    const d = clamp(dist, 0, slopeLen)
    let j = 1
    while (j < samples && arc[j] < d) j++
    const frac = (d - arc[j - 1]) / Math.max(1e-6, arc[j] - arc[j - 1])
    return (j - 1 + frac) / samples
  }

  // 3. Overhanging gable carpentry (悬山出梢), bargeboards (博风板), hanging fish (悬鱼),
  //    swept verge ridges (垂脊) and guardian processions (仙人 + 5走兽 + 垂兽)
  const wallOuter = W / 2 + 0.14
  const bargeA = halfL - 0.12
  const ridgeA = halfL - 0.24
  const purlinRatios = [-1, -0.67, -0.34, 0, 0.34, 0.67, 1]

  for (const k of signs) {
    // Seven overhanging timber purlins (出梢七檩) projecting past the gable wall
    for (const ratio of purlinRatios) {
      const b = ratio * (dBody / 2)
      const t = clamp(1 - Math.abs(b) / halfD, 0, 1)
      const zp = zCurve(t) - 0.33
      purlin(roof, k * (wallOuter - 0.06), k * (bargeA - 0.04), b, zp, ratio === 0 ? 0.13 : 0.115, k)
      // Painted pad board (垫板/枋头) directly beneath each projecting purlin
      block('tie', k * (wallOuter + bargeA) / 2, b, zp - 0.22, bargeA - wallOuter, 0.15, 0.14, 0xead4b3, R)
    }

    // Hanging fish ornament (悬鱼) at the gable apex beneath the bargeboard peak
    const fishA = k * (bargeA - 0.03)
    const apexZ = eave + rise - 0.14
    block('plain', fishA, 0, apexZ - 0.72, 0.09, 0.28, 0.54, teal, R)
    block('plain', fishA + k * 0.02, 0, apexZ - 0.64, 0.08, 0.18, 0.42, gilt, R)
    face('plain', [[fishA + k * 0.04, -0.18, apexZ - 0.68], [fishA + k * 0.04, 0.18, apexZ - 0.68], [fishA + k * 0.04, 0, apexZ - 0.96]], gilt, R)

    for (const side of signs) {
      // Overhanging roof soffit under the gable projection + curved bargeboard (博风板) + verge trim (排山勾滴)
      const segs = 12
      for (let j = 0; j < segs; j++) {
        const t0 = j / segs, t1 = (j + 1) / segs
        const b0 = bCurve(side, t0), b1 = bCurve(side, t1)
        const z0 = zCurve(t0), z1 = zCurve(t1)
        // Exposed timber soffit between gable wall and bargeboard
        quad('plain', [[k * wallOuter, b0, z0 - 0.20], [k * bargeA, b0, z0 - 0.20],
          [k * bargeA, b1, z1 - 0.20], [k * wallOuter, b1, z1 - 0.20]], 0x673624, R)
        // Bargeboard outer face, soffit thickness & gilt bottom fillet
        const aOut = k * (bargeA + 0.035), aIn = k * (bargeA - 0.035)
        quad('plain', [[aOut, b0, z0 - 0.42], [aOut, b1, z1 - 0.42], [aOut, b1, z1 - 0.04], [aOut, b0, z0 - 0.04]], 0x7b2b1e, R)
        quad('plain', [[aIn, b0, z0 - 0.42], [aOut, b0, z0 - 0.42], [aOut, b1, z1 - 0.42], [aIn, b1, z1 - 0.42]], 0x5c2017, R)
        quad('plain', [[aOut + k * 0.008, b0, z0 - 0.43], [aOut + k * 0.008, b1, z1 - 0.43],
          [aOut + k * 0.008, b1, z1 - 0.36], [aOut + k * 0.008, b0, z0 - 0.36]], gilt, R)
        // Yellow glazed gable verge edging (排山勾滴)
        quad('plain', [[k * (bargeA - 0.02), b0, z0 - 0.04], [k * (halfL + 0.02), b0, z0 + 0.06],
          [k * (halfL + 0.02), b1, z1 + 0.06], [k * (bargeA - 0.02), b1, z1 - 0.04]], yellow, R)
      }
      // Paired gilded foliage accents (惹草) halfway down each bargeboard
      const tMid = 0.48
      block('plain', k * (bargeA + 0.05), bCurve(side, tMid), zCurve(tMid) - 0.46, 0.05, 0.34, 0.16, gilt, R)

      // Swept molded yellow-glazed verge ridge (垂脊)
      const rad = 0.175
      const rib = []
      for (let i = 0; i <= steps; i++) {
        const t = i / steps
        const r = rad * (1 + 0.25 * t)
        const b = bCurve(side, t), z = zCurve(t)
        rib.push([[-r, -0.01], [-r, 0.12], [-r * 0.7, r + 0.07], [0, r + 0.13], [r * 0.7, r + 0.07], [r, 0.12], [r, -0.01]]
          .map(([da, dz], m) => [[k * ridgeA + da, b, z + dz], t * slopeLen / 1.7, m / 6]))
      }
      grid('ridge', rib)

      // Ridge guardian procession along the lower verge ridge: Immortal + 5 beasts + hanging guardian (垂兽)
      if (profiles?.figures?.length >= 12) {
        const beastCount = 5
        const stepDist = Math.min(0.36, (slopeLen - 0.5) / (beastCount + 4))
        const indices = [11, ...Array.from({ length: beastCount }, (_, j) => 10 - j), 0]
        indices.forEach((index, idx) => {
          const { profile, ratio } = profiles.figures[index]
          const along = (0.64 + idx + (index === 0 ? 0.56 : 0)) * stepDist
          const scale = stepDist * (index === 0 ? 2.05 : index === 11 ? 1.03 : 1.22)
          figure('guardians', profile, (u, v, cross) => {
            const dist = along - (u - 0.5) * scale * ratio
            const t = tAtDist(dist)
            return [k * ridgeA + cross * scale * 0.21, bCurve(side, t), zCurve(t) + rad + 0.08 + v * scale]
          }, index / 12, 1 / 12)
        })
      }
    }
  }

  // 4. Main ridge (正脊) & paired dragon finials (正吻/鸱吻) scaled via roofKit
  const zTop = eave + rise
  const ridgeBeamLen = 2 * ridgeA + 0.24
  const chiwenAnchor = halfL - 0.50
  block('ridge', 0, 0, zTop - 0.12, ridgeBeamLen, 0.63, 1.04, 0xffffff, R, 3.6)
  block('plain', 0, 0, zTop + 1.04 - 0.14, ridgeBeamLen + 0.10, 0.71, 0.14, 0xf0b957, R)
  if (profiles?.chiwen) {
    const size = 2.56
    for (const k of signs) {
      figure('chiwen', profiles.chiwen, (u, v, r) => [
        k * (chiwenAnchor + (u - 0.53) * size * 0.92),
        r * size * 0.23,
        zTop + v * size
      ])
    }
  }
}

// Build one 5-bay side hall (凝道殿 or 焕章殿) in its local courtyard-facing frame.
function buildHall(shop, way, spec) {
  const { cx, cn, length, depth, angle } = footprint(way, spec.east)
  const side = frame(shop, cx, cn, angle)
  const { block, quad } = side

  // Vertical hierarchy below Wuying Gate (z=0.94, eave=6.56) and Wuying Hall (z=1.14, eave=8.12)
  const z = 0.78, top = 4.68, eave = 5.95, rise = 3.25
  const hTruss = eave - top
  const rCol = 0.22

  // Inset roof slightly inside the OSM polygon so projecting eave caps & chiwen never clip adjacent ways/walls
  const L = length - 0.28, dRoof = depth - 0.24
  const gableOverhang = 1.00
  const eaveOverhang = clamp((dRoof - 7.1) / 2, 1.12, 1.54)
  const W = L - 2 * gableOverhang
  const D = dRoof - 2 * eaveOverhang
  const halfD = D / 2
  const porchD = 1.65 // Center bay open veranda depth (正间前出廊)

  // 5-bay column axes (matching Wuying Hall's bay proportions: 0.182, 0.200, 0.236, 0.200, 0.182)
  const nodes = [-0.5, -0.318, -0.118, 0.118, 0.318, 0.5].map(u => u * W)

  // 1. Stone plinth (台基) & central stone steps (正间垂带踏跺)
  const frontMargin = Math.min(0.82, eaveOverhang - 0.30)
  const rearMargin = Math.min(0.45, eaveOverhang - 0.35)
  const bFront = -halfD - frontMargin
  const bRear = halfD + rearMargin
  const wBase = W + 1.44
  plinth(side, wBase, bFront, bRear, z)
  stairs(side, bFront, 4.30, 1.72, 0.09, z)

  // 2. Opaque interior dark core preventing light leaks through window/door joints
  const coreFront = -halfD + porchD + 0.18
  const coreRear = halfD - 0.22
  block('plain', 0, (coreFront + coreRear) / 2, z, W - 0.44, coreRear - coreFront, eave - z - 0.14, 0x2a1613, B)

  // 3. Solid rear perimeter wall (封后檐墙: 青白石下碱 + 红墙墁面)
  const rearDado = z + 0.70
  block('base', 0, halfD - 0.04, z, W + 0.32, 0.56, rearDado - z, 0xc7bfb2, B, 2.8)
  block('plaster', 0, halfD - 0.04, rearDado, W + 0.32, 0.52, top - rearDado, 0xdca598, W_KIND)

  // 4. North & South masonry gable walls (山墙 + 贴合举折曲面的山尖墙)
  const zCurve = (t) => eave + rise * (0.51 * t + 0.49 * t * t)
  const gableSegs = 24
  for (const k of signs) {
    const aMid = k * (W / 2 - 0.10)
    const aOut = k * (W / 2 + 0.14), aIn = k * (W / 2 - 0.34)
    block('base', aMid, 0, z, 0.52, D + 0.24, 0.70, 0xc9c1b4, B, 2.6)
    block('plaster', aMid, 0, z + 0.70, 0.48, D + 0.20, top - z - 0.70, 0xdfa89b, W_KIND)

    // Curved gable tympanum (山尖墙) rising seamlessly to roof soffit (zCurve - 0.18)
    const bSpan = halfD + 0.10
    for (let j = 0; j < gableSegs; j++) {
      const b0 = -bSpan + 2 * bSpan * j / gableSegs
      const b1 = -bSpan + 2 * bSpan * (j + 1) / gableSegs
      const t0 = clamp(1 - Math.abs(b0) / (dRoof / 2), 0, 1)
      const t1 = clamp(1 - Math.abs(b1) / (dRoof / 2), 0, 1)
      const h0 = Math.max(top + 0.02, zCurve(t0) - 0.18)
      const h1 = Math.max(top + 0.02, zCurve(t1) - 0.18)
      quad('plaster', [[aOut, b0, top], [aOut, b1, top], [aOut, b1, h1], [aOut, b0, h0]], 0xdfa89b, W_KIND, (b1 - b0) / 14, (h0 + h1 - 2 * top) / 20)
      quad('plaster', [[aIn, b1, top], [aIn, b0, top], [aIn, b0, h0], [aIn, b1, h1]], 0xc99286, W_KIND, (b1 - b0) / 14, (h0 + h1 - 2 * top) / 20)
      quad('plain', [[aIn, b0, h0], [aOut, b0, h0], [aOut, b1, h1], [aIn, b1, h1]], 0x6a372a, W_KIND)
    }
  }

  // 5. Front eave colonnade (六根前檐柱), recessed center bay portico (正间前出廊),
  //    and enclosed intermediate/end bays (次梢间封廊槛墙槛窗)
  const ptFront = plane(0, 0, 0)
  const ptRear = plane(0, 0, 2)
  for (const u of nodes) column(side, u, -halfD, z, top, rCol)

  // Center bay inner gold columns (前金柱), porch side return walls (封廊侧墙), and porch ceiling
  const bDoor = -halfD + porchD
  for (const idx of [2, 3]) {
    const u = nodes[idx]
    const s = idx === 2 ? -1 : 1
    column(side, u, bDoor, z, top, rCol * 0.93)
    const wallA = u + s * 0.16
    const bStart = -halfD + 0.14
    const retLen = bDoor - bStart + 0.10
    const retMid = (bStart + bDoor + 0.10) / 2
    block('base', wallA, retMid, z, 0.34, retLen, 0.64, 0xc7bfb2, B, 2.0)
    block('plaster', wallA, retMid, z + 0.64, 0.32, retLen, top - z - 0.64, 0xdd9f92, W_KIND)
    // Overhead porch side tie beam (廊穿插枋) linking front eave column to gold column
    block('tie', u, (-halfD + bDoor) / 2, top - 0.32, 0.24, porchD, 0.34, 0xf2e2c6, B)
  }
  // Porch coffered soffit ceiling (明间廊顶天花)
  quad('tie', [[nodes[2] - 0.08, -halfD + 0.05, top + 0.02], [nodes[3] + 0.08, -halfD + 0.05, top + 0.02],
    [nodes[3] + 0.08, bDoor + 0.05, top + 0.02], [nodes[2] - 0.08, bDoor + 0.05, top + 0.02]], 0x9c8668, B, 3, 1.5)

  // Five front bays: center bay (i=2) recessed 4-leaf lattice doors; outer 4 bays enclosed sill wall + 4-leaf windows
  for (let i = 0; i < 5; i++) {
    const isCenter = i === 2
    const l = nodes[i] + 0.18, r = nodes[i + 1] - 0.18
    const vPlane = isCenter ? halfD - porchD : halfD - 0.14
    screenBay(side, ptFront, l, r, vPlane, z, top - z, !isCenter)
  }

  // 6. Upper eave shadow soffit, architraves (额枋), spandrels (雀替), brackets (斗拱) & hall plaque (匾额)
  block('plain', 0, 0, top, W + 0.28, D - 0.08, hTruss - 0.12, 0x3e221b, B)
  for (let i = 0; i < 5; i++) {
    const l = nodes[i], r = nodes[i + 1]
    eaveBeam(side, ptFront, l, r, halfD, top, hTruss, true, i === 2)
    eaveBeam(side, ptRear, -r, -l, halfD, top, hTruss, false, false)
  }
  // Imperial hall plaque centered over the front architrave of the center bay
  plaque(side, -halfD - 0.20, top + 0.10, 1.24, spec.plaqueKind)

  // 7. Yellow-glazed single-eave overhanging gable roof (黄琉璃瓦单檐悬山顶)
  xuanshanRoof(side, L, dRoof, eave, rise, W, D)
}

export function buildNingdao(shop, ways) {
  const built = []
  if (!shop || !ways || typeof ways.get !== 'function') return built
  for (const spec of HALLS) {
    const way = ways.get(spec.id) ?? ways.get(String(spec.id))
    if (!way) continue
    buildHall(shop, way, spec)
    built.push(way.id ?? spec.id)
  }
  return built
}
