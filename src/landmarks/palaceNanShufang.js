import { plane, signs } from './palaceSurface.js'
import { frame, roofKit } from './palaceCining.js'

// 南书房 (OSM 639048827) 与 上书房 (OSM 639048723) — 乾清宫内廷南庑与东西庑南段
//
// 参考资料 URL:
// - 故宫博物院·乾清宫（内廷后三宫正殿、东西庑与上书房等迁入记载）:
//   https://www.dpm.org.cn/explore/building/236472.html
// - 故宫博物院·乾清门（内廷正门尺度与两侧庑房空间关系）:
//   https://www.dpm.org.cn/explore/building/236473.html
// - 维基百科·乾清宫（据《国朝宫史》《日下旧闻考》记乾清门左右南庑各7间、
//   日精门/月华门以南东西庑各4间，以及上书房/祀孔处/御药房、敬事房/南书房/内奏事处开间与门向）:
//   https://zh.wikipedia.org/wiki/%E4%B9%BE%E6%B8%85%E5%AE%AB
// - 维基百科·南书房 / 上书房:
//   https://zh.wikipedia.org/wiki/%E5%8D%97%E4%B9%A6%E6%88%BF
//   https://zh.wikipedia.org/wiki/%E4%B8%8A%E4%B9%A6%E6%88%BF
// - Wikimedia Commons 乾清宫与乾清门院落实景分类:
//   https://commons.wikimedia.org/wiki/Category:Palace_of_Heavenly_Purity_(Forbidden_City)
//   https://commons.wikimedia.org/wiki/Category:Gate_of_Heavenly_Purity
// - © OpenStreetMap contributors, ODbL（轮廓与 building:part 实测边界拟合）:
//   https://www.openstreetmap.org/way/639048827
//   https://www.openstreetmap.org/way/639048723
//
// 建议验证相机（shop 局部坐标 [东, 北, 高度]，单位：米）:
// 1. 乾清宫月台俯瞰南书房、上书房与乾清门对称格局:
//    pos: [1, 668, 16] -> target: [1, 610, 4]
// 2. 南书房内院曲尺转角人视（核对南书房/敬事房/内奏事处门阶、前廊、天沟与月华门衔接）:
//    pos: [-24, 634, 3.2] -> target: [-46, 612, 4.2]
// 3. 上书房内院曲尺转角人视（核对上书房/祀孔处/御药房门阶、前廊、天沟与日精门衔接）:
//    pos: [27, 634, 3.2] -> target: [49, 612, 4.2]
// 4. 南书房西南外角与背檐披檐俯视（核对角脊走兽、西/南披檐交脊及避让西八字影壁斜角）:
//    pos: [-74, 588, 16] -> target: [-42, 608, 4.5]
// 5. 上书房东南外角与乾清门/日精门衔接俯视:
//    pos: [76, 588, 16] -> target: [42, 609, 4.5]
//
// 估算与无法核实的形制说明:
// 1. 建筑高程（台明 0.72m / 四步垂带踏跺，檐柱顶 4.32m，檐口 5.42m，屋面脊底 8.60m /
//    正脊顶 9.12m）未查得公开实测立面剖面图，系按 OSM 进深 10.2-11.5m、清式官式黄琉璃瓦
//    大式庑房举折比例，并与邻接乾清门、月华门、日精门屋檐高度协调推估。
// 2. 前出廊进深 1.60m、斗拱（按单层简化平身科彩画斗拱表现，实际系无斗拱大式或三踩斗拱待近景核实）、
//    外檐彩画贴图及门窗棂格（隔扇门/槛窗+横披四扇分格）均为依清代内廷庑房通制估算。
// 3. 外角斜脊（角脊）起翘量 0.24m、走兽数（仙人+5走兽+垂兽）以及两端接乾清门、月华门/日精门
//    处山墙排山收口细部待高清屋顶实拍核实。
// 4. 南书房南侧及西侧外挑低坡黄琉璃披檐（依 OSM 639048827 及 639048840/639048861 边界拟合，
//    坡高 4.10-4.96m）缺乏西一长街及南夹道近景实拍，后墙暂按红墙石碱实墙建模。
// 5. 匾额：据故宫博物院档案，刘墉书“南书房”匾（故00211598）藏于库房，“三天”匾悬于上书房室内，
//    室外檐下不设大型蓝底牌匾，未予臆造。

const stone = 0xe8e0d1, white = 0xf6f2e7, red = 0x922821, wood = 0x452019
const gilt = 0xe2ac50, blue = 0x223857, teal = 0x215750, darkWood = 0x5e3123
const wallTint = 0xd59f93, ridgeCap = 0xf0b957, tileGold = 0xe0a652
const B = 'building', W = 'wall', R = 'roof', pi = Math.PI, tau = 2 * pi

// 统一标高常量（两座对称曲尺庑房采用一致高程，低于邻接乾清门与日精/月华门檐口）
const GROUND_Z = 0.085
const BASE_Z = 0.72
const COL_TOP = 4.32
const EAVE_Z = 5.42
const ROOF_RISE = 3.18
const RIDGE_Z = EAVE_Z + ROOF_RISE // 8.60m（正脊顶约 9.12m）
const VERANDA_D = 1.60

// 将二维逆时针多边形沿各边外法向等距偏置，用于台明分层线脚（石碱/束腰/阶条石）
function offsetRing(ring, dist) {
  const n = ring.length, out = []
  for (let i = 0; i < n; i++) {
    const p0 = ring[(i + n - 1) % n], p1 = ring[i], p2 = ring[(i + 1) % n]
    const e1x = p1[0] - p0[0], e1y = p1[1] - p0[1], l1 = Math.hypot(e1x, e1y)
    const e2x = p2[0] - p1[0], e2y = p2[1] - p1[1], l2 = Math.hypot(e2x, e2y)
    // 逆时针环的外法向为 (dy, -dx)
    const n1x = e1y / l1, n1y = -e1x / l1
    const n2x = e2y / l2, n2y = -e2x / l2
    let bx = n1x + n2x, by = n1y + n2y
    const dot = n1x * n2x + n1y * n2y
    const denom = 1 + dot
    if (denom > 1e-4) {
      bx *= dist / denom
      by *= dist / denom
    } else {
      bx = n1x * dist
      by = n1y * dist
    }
    out.push([p1[0] + bx, p1[1] + by])
  }
  return out
}

// 曲尺形三层青白石台明：外立面整圈连续无接缝，顶面与最上层阶条石外缘齐平铺砌（无重影无缝隙）
function buildPlinth(site, ring, buildTopQuads) {
  const mid = offsetRing(ring, 0.035)
  const cap = offsetRing(ring, 0.075)
  site.wall('base', ring, GROUND_Z, 0.395, 0xc1bbb0, B, 3.0)
  site.wall('panel', mid, 0.48, 0.11, stone, B, 1.8)
  site.wall('slab', cap, 0.59, BASE_Z - 0.59, white, B, 1.2)
  for (const q of buildTopQuads(cap)) {
    const w = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1])
    const d = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1])
    site.quad('slab', q.map(([u, v]) => [u, v, BASE_Z]), white, B, w / 1.4, d / 1.4)
  }
}

// 廊前垂带踏跺（四步青白石台阶 + 两侧斜坡垂带石与象眼，无栏杆）
function flight(shop, x, n, width, run, low, high) {
  const { block, quad, face } = shop
  const steps = Math.max(3, Math.round((high - low) / 0.16))
  const d = run / steps
  for (let i = 0; i < steps; i++) {
    const top = low + (high - low) * (i + 1) / steps
    block('base', x, n + (i + 0.5) * d, GROUND_Z, width, d, top - GROUND_Z, 0xe4dfd3, B, 1.65)
    block('plain', x, n + i * d + 0.025, top - 0.038, width, 0.06, 0.04, stone, B)
  }
  const path = (off, t, r) => [x + off, n + run * t, low + (high - low) * t + r]
  for (const s of signs) {
    const u = s * width / 2, v = u + s * 0.22
    quad('slab', [path(u, 0, 0.08), path(v, 0, 0.08), path(v, 1, 0.08), path(u, 1, 0.08)], white, B, 1, 3)
    quad('base', [[x + v, n, GROUND_Z], [x + v, n + run, GROUND_Z], path(v, 1, 0.08), path(v, 0, 0.08)], stone, B)
    quad('base', [[x + u, n, GROUND_Z], [x + u, n + run, GROUND_Z], path(u, 1, 0.08), path(u, 0, 0.08)], stone, B)
    face('slab', [[x + u, n, GROUND_Z], [x + v, n, GROUND_Z], path(v, 0, 0.08), path(u, 0, 0.08)], white, B)
  }
}

function column({ drum }, x, n, z, y, r) {
  drum('base', x, n, z, r * 1.46, r * 1.42, 0.13, stone, B, 12)
  drum('plain', x, n, z + 0.13, r * 1.40, r * 1.15, 0.12, 0xbcb2a0, B, 12)
  drum('column', x, n, z + 0.25, r, r * 0.94, y - z - 0.24, 0xd68e7b, B, 16)
  drum('cuff', x, n, y - 0.08, r * 0.95, r * 1.03, r * 2.7, 0xffefd9, B, 16)
}

// 檐下额枋、雀替与单层简化斗拱（平身科）
function eaveBeam(shop, pt, l, r, b, y, h, detail) {
  const { quad, block } = shop
  const panel = (mat, L, U, off, v, H, col = 0xffffff, u = 1) => quad(mat,
    [pt(L, b + off, y + v), pt(U, b + off, y + v), pt(U, b + off, y + v + H), pt(L, b + off, y + v + H)],
    col, B, u)
  panel('tieLower', l, r, 0.09, 0, h * 0.27)
  panel('tie', l, r, 0.115, h * 0.27, h * 0.28)
  panel('dougong', l, r, 0.01, h * 0.55, h * 0.45, 0xeddbc4, 2)
  panel('plain', l, r, 0.145, h * 0.275, 0.03, gilt)
  if (!detail) return
  for (const s of signs) {
    const start = s < 0 ? l : r, w = (r - l) * 0.20
    const q = (t, z) => pt(start - s * t * w, b + 0.135, y + h * z)
    quad('spandrel', [q(0, -0.22), q(0.52, -0.12), q(1, 0), q(0, 0)], 0xffeabd, B)
  }
  const count = Math.max(2, Math.round((r - l) / 1.15))
  for (let i = 0; i < count; i++) {
    const u = l + (r - l) * (i + 0.5) / count
    for (let j = 0; j < 2; j++) {
      const Y = y + h * (0.57 + 0.155 * j), bw = 0.28 + j * 0.14, bd = 0.36 + j * 0.18
      const [x0, n0] = pt(u - bw * 0.5, b + bd * 0.2, Y)
      const [x1, n1] = pt(u + bw * 0.5, b + bd * 1.15, Y)
      block('plain', (x0 + x1) * 0.5, (n0 + n1) * 0.5, Y, Math.abs(x1 - x0), Math.abs(n1 - n0), h * 0.14, j ? teal : blue, B)
      panel('cuff', u - 0.095, u + 0.095, bd * 0.72, h * (0.57 + 0.155 * j), h * 0.13, 0xefdbb5)
    }
  }
}

// 廊内装修：窗间做石碱+红槛墙+四扇槛窗+横披窗；门间做石门槛+四扇隔扇门（带铜裙板）+横披窗
function bayScreen({ quad, block }, pt, l, r, b, z, h, isDoor) {
  const panel = (mat, x0, x1, y0, y1, off, col = 0xffffff, u = 1) => quad(mat,
    [pt(x0, b + off, y0), pt(x1, b + off, y0), pt(x1, b + off, y1), pt(x0, b + off, y1)], col, B, u)
  const head = z + h * 0.84
  const sill = z + (isDoor ? 0.13 : h * 0.33)
  // 深木色背板防漏光
  panel('plain', l, r, z, z + h, 0, wood)
  if (!isDoor) {
    const stoneH = z + 0.44
    panel('base', l, r, z, stoneH, 0.065, 0xa8a29b, Math.max(1, Math.round((r - l) / 1.5)))
    panel('plaster', l, r, stoneH, sill, 0.055, wallTint)
    panel('plain', l, r, sill - 0.09, sill + 0.035, 0.135, red)
    panel('plain', l, r, sill - 0.02, sill + 0.015, 0.142, gilt)
  } else {
    const [cx, cn] = pt((l + r) * 0.5, b + 0.11, z)
    const [x0, n0] = pt(l, b, z), [x1, n1] = pt(r, b + 0.22, z)
    block('slab', cx, cn, z, Math.max(0.22, Math.abs(x1 - x0)), Math.max(0.22, Math.abs(n1 - n0)), 0.13, white, B)
  }
  // 中槛横梁（隔扇/槛窗与上方横披窗之分界）
  panel('plain', l, r, head - 0.02, head + 0.08, 0.125, red)
  panel('plain', l, r, head + 0.015, head + 0.045, 0.132, gilt)
  // 顶槛（上檐额下）
  panel('plain', l, r, z + h - 0.07, z + h, 0.115, red)

  const leaves = 4, w = (r - l) / leaves
  for (let i = 0; i < leaves; i++) {
    const a = l + i * w, A = a + w
    const latticeLow = sill + (head - sill) * (isDoor ? 0.34 : 0.11)
    panel('door', a, A, sill, head, 0.038)
    panel('lattice', a + 0.068, A - 0.068, latticeLow, head - 0.095, 0.075)
    for (const t of [a + 0.038, A - 0.038]) {
      panel('plain', t - 0.034, t + 0.034, sill, head, 0.112, red)
      panel('plain', t - 0.008, t + 0.008, sill + 0.06, head - 0.05, 0.120, gilt)
    }
    for (const y of [latticeLow, head - 0.09]) {
      panel('plain', a + 0.058, A - 0.058, y - 0.024, y + 0.004, 0.108, gilt)
    }
    if (isDoor) {
      panel('bronze', a + w * 0.16, A - w * 0.16, sill + 0.10, latticeLow - 0.18, 0.092, 0xd6a665)
      panel('plain', a + 0.068, A - 0.068, latticeLow - 0.17, latticeLow - 0.09, 0.110, red)
    }
    // 上部横披窗
    panel('lattice', a + 0.055, A - 0.055, head + 0.085, z + h - 0.075, 0.080)
  }
}

// 单段院内前出廊立面：+x 沿面阔方向，-n 朝向院内，+n 朝向室内（n=0 为檐柱中线，n=VERANDA_D 为廊内墙面）
function colonnadeRun(shop, cfg) {
  const { length, bays, doorBays, partitionAfter, terraceOut, includeStartCol, includeEndCol } = cfg
  const { block, quad } = shop
  const pt = plane(0, 0, 0)
  const bayW = length / bays
  const colR = 0.195

  // 廊顶天花与檐上暗木顶棚
  quad('tie', [
    [-length / 2, -0.06, COL_TOP + 0.02], [length / 2, -0.06, COL_TOP + 0.02],
    [length / 2, VERANDA_D + 0.06, COL_TOP + 0.02], [-length / 2, VERANDA_D + 0.06, COL_TOP + 0.02]
  ], 0x9b896a, B, bays, 1)
  block('plain', 0, VERANDA_D * 0.5, COL_TOP + 0.02, length, VERANDA_D - 0.14, EAVE_Z - COL_TOP - 0.12, 0x452620, B)

  for (let i = 0; i <= bays; i++) {
    const x = -length / 2 + i * bayW
    const drawCol = (i > 0 || includeStartCol) && (i < bays || includeEndCol)
    if (drawCol) column(shop, x, 0, BASE_Z, COL_TOP, colR)
    // 廊内贴墙金柱及穿插枋
    if (i > 0 && i < bays) {
      column(shop, x, VERANDA_D - 0.05, BASE_Z, COL_TOP, colR * 0.84)
      block('tie', x, VERANDA_D * 0.5, COL_TOP - 0.02, 0.24, VERANDA_D - 0.12, 0.36, 0xecd8b8, B)
      if (partitionAfter.has(i - 1)) {
        // 机构隔断砖墩（如南书房与敬事房、上书房与祀孔处之间）
        block('plaster', x, VERANDA_D - 0.04, BASE_Z, 0.44, 0.24, COL_TOP - BASE_Z, wallTint, W)
      }
    }
    if (i === bays) continue
    const l = x, r = x + bayW
    const isDoor = doorBays.has(i)
    bayScreen(shop, pt, l + 0.16, r - 0.16, -VERANDA_D, BASE_Z, COL_TOP - BASE_Z, isDoor)
    eaveBeam(shop, pt, l, r, 0, COL_TOP, EAVE_Z - COL_TOP - 0.18, true)
    if (isDoor) {
      const stepW = Math.min(3.15, bayW - 0.95)
      flight(shop, (l + r) * 0.5, -terraceOut - 1.24, stepW, 1.24, GROUND_Z, BASE_Z)
    }
  }
}

// 曲尺形黄琉璃瓦屋顶（严密斜交天沟与外角起翘角脊，附角脊走兽、正脊、排山垂脊与椽望）
function curvedLRoof(site, cfg) {
  const {
    dirB, // +1: 南翼从拐角向 +u 延伸（南书房）；-1: 南翼向 -u 延伸（上书房）
    uEnd, vNorth,
    uRidge, vRidge,
    halfS, halfSide,
    eaveZ = EAVE_Z, rise = ROOF_RISE
  } = cfg
  const roof = roofKit(site, 0.50)
  const { grid, quad, face, block, band } = roof

  const zCurve = t => eaveZ + rise * (0.50 * t + 0.50 * t * t)
  const cornerZone = 4.2
  const liftAt = (t, distFromMiter, isOuter) => {
    if (!isOuter || distFromMiter >= cornerZone) return 0
    const f = 1 - distFromMiter / cornerZone
    return 0.24 * (f ** 5) * ((1 - t) ** 3)
  }

  // 生成沿翼方向的采样序列（外角起翘区加密，保证角脊曲线平滑）
  function makeSamples(len, isOuter) {
    const pts = [0]
    if (isOuter) {
      for (const d of [0.35, 0.8, 1.35, 2.0, 2.8, 3.6, 4.4]) {
        if (d < len - 0.4) pts.push(d)
      }
    }
    const start = pts[pts.length - 1]
    const segs = Math.max(4, Math.round((len - start) / 2.2))
    for (let i = 1; i <= segs; i++) pts.push(start + (len - start) * i / segs)
    return pts
  }

  const tSteps = 10

  // 1) 南翼两坡（side=+1 内院北坡，side=-1 外侧南坡）
  for (const side of signs) {
    const isOuter = side < 0
    const uMiter0 = uRidge + dirB * side * halfSide
    const len0 = Math.abs(uEnd - uMiter0)
    const fracs = makeSamples(len0, isOuter).map(d => d / len0)
    const rows = []
    for (let j = 0; j <= tSteps; j++) {
      const t = j / tSteps
      const v = vRidge + side * halfS * (1 - t)
      const uMiter = uRidge + dirB * side * halfSide * (1 - t)
      const runLen = Math.hypot(halfS * t, zCurve(t) - eaveZ)
      const row = []
      for (const f of fracs) {
        const u = uMiter + (uEnd - uMiter) * f
        const dist = Math.abs(u - uMiter)
        const z = zCurve(t) + liftAt(t, dist, isOuter)
        row.push([[u, v, z], u / 2.68, runLen / 1.70])
      }
      rows.push(row)
    }
    grid('glaze', rows)

    // 檐口椽望底衬、檐头板与飞椽
    const vEave = vRidge + side * halfS
    const vInner = vRidge + side * halfS * 0.72
    const zSoff0 = zCurve(0) - 0.21, zSoff1 = zCurve(0.28) - 0.21
    const uM0 = uRidge + dirB * side * halfSide
    const uM1 = uRidge + dirB * side * halfSide * 0.72
    for (let i = 0; i < fracs.length - 1; i++) {
      const f0 = fracs[i], f1 = fracs[i + 1]
      const ua0 = uM0 + (uEnd - uM0) * f0, ua1 = uM0 + (uEnd - uM0) * f1
      const ub0 = uM1 + (uEnd - uM1) * f0, ub1 = uM1 + (uEnd - uM1) * f1
      const l0 = liftAt(0, Math.abs(ua0 - uM0), isOuter)
      const l1 = liftAt(0, Math.abs(ua1 - uM0), isOuter)
      const m0 = liftAt(0.28, Math.abs(ub0 - uM1), isOuter)
      const m1 = liftAt(0.28, Math.abs(ub1 - uM1), isOuter)
      const segW = Math.abs(ua1 - ua0)
      quad('rafter', [
        [ub0, vInner, zSoff1 + m0], [ub1, vInner, zSoff1 + m1],
        [ua1, vEave, zSoff0 + l1], [ua0, vEave, zSoff0 + l0]
      ], 0xb79877, R, Math.max(1, Math.round(segW / 0.36)), 1)
      quad('plain', [
        [ua0, vEave, zSoff0 + l0], [ua1, vEave, zSoff0 + l1],
        [ua1, vEave, zCurve(0) + l1], [ua0, vEave, zCurve(0) + l0]
      ], 0x863e26, R)
      band('rafterEnd', [ua0, vEave - side * 0.04, zSoff0 + l0 - 0.16],
        [ua1, vEave - side * 0.04, zSoff0 + l1 - 0.16], 0.16, 0xffedd5, R, Math.max(1, Math.round(segW / 0.36)))
    }
    // 内院檐口筒瓦瓦当（避开内转角 0.35m 防交叉）
    if (!isOuter) {
      const startU = uM0 + dirB * 0.36, span = Math.abs(uEnd - startU)
      const cnt = Math.max(4, Math.round(span / 0.36)), pitch = span / cnt
      for (let i = 0; i < cnt; i++) {
        const u = startU + dirB * (i + 0.5) * pitch
        const ctr = [u, vEave + 0.09, eaveZ - 0.08]
        const ringPt = a => [u + Math.sin(a) * 0.092, vEave + 0.09, eaveZ - 0.08 + Math.cos(a) * 0.092]
        for (let k = 0; k < 6; k++) {
          const a = k * tau / 6, b = (k + 1) * tau / 6
          const tx = q => [0.5 + 0.48 * Math.sin(q), 0.5 + 0.48 * Math.cos(q)]
          face('endTile', [ctr, ringPt(a), ringPt(b)], 0xffffff, R, [[0.5, 0.5], tx(a), tx(b)])
        }
        quad('plain', [
          [u - 0.085, vEave + 0.09, eaveZ + 0.005], [u + 0.085, vEave + 0.09, eaveZ + 0.005],
          [u + 0.085, vEave - 0.18, eaveZ + 0.04], [u - 0.085, vEave - 0.18, eaveZ + 0.04]
        ], tileGold, R)
      }
    }
  }

  // 2) 东西侧翼两坡（side=+1 朝内院坡，side=-1 朝外街坡）
  for (const side of signs) {
    const isOuter = side < 0
    const vMiter0 = vRidge + side * halfS
    const len0 = Math.abs(vNorth - vMiter0)
    const fracs = makeSamples(len0, isOuter).map(d => d / len0)
    const rows = []
    for (let j = 0; j <= tSteps; j++) {
      const t = j / tSteps
      const u = uRidge + dirB * side * halfSide * (1 - t)
      const vMiter = vRidge + side * halfS * (1 - t)
      const runLen = Math.hypot(halfSide * t, zCurve(t) - eaveZ)
      const row = []
      for (const f of fracs) {
        const v = vMiter + (vNorth - vMiter) * f
        const dist = Math.abs(v - vMiter)
        const z = zCurve(t) + liftAt(t, dist, isOuter)
        row.push([[u, v, z], v / 2.68, runLen / 1.70])
      }
      rows.push(row)
    }
    grid('glaze', rows)

    const uEave = uRidge + dirB * side * halfSide
    const uInner = uRidge + dirB * side * halfSide * 0.72
    const zSoff0 = zCurve(0) - 0.21, zSoff1 = zCurve(0.28) - 0.21
    const vM0 = vRidge + side * halfS
    const vM1 = vRidge + side * halfS * 0.72
    for (let i = 0; i < fracs.length - 1; i++) {
      const f0 = fracs[i], f1 = fracs[i + 1]
      const va0 = vM0 + (vNorth - vM0) * f0, va1 = vM0 + (vNorth - vM0) * f1
      const vb0 = vM1 + (vNorth - vM1) * f0, vb1 = vM1 + (vNorth - vM1) * f1
      const l0 = liftAt(0, Math.abs(va0 - vM0), isOuter)
      const l1 = liftAt(0, Math.abs(va1 - vM0), isOuter)
      const m0 = liftAt(0.28, Math.abs(vb0 - vM1), isOuter)
      const m1 = liftAt(0.28, Math.abs(vb1 - vM1), isOuter)
      const segW = Math.abs(va1 - va0)
      quad('rafter', [
        [uInner, vb0, zSoff1 + m0], [uInner, vb1, zSoff1 + m1],
        [uEave, va1, zSoff0 + l1], [uEave, va0, zSoff0 + l0]
      ], 0xb79877, R, Math.max(1, Math.round(segW / 0.36)), 1)
      quad('plain', [
        [uEave, va0, zSoff0 + l0], [uEave, va1, zSoff0 + l1],
        [uEave, va1, zCurve(0) + l1], [uEave, va0, zCurve(0) + l0]
      ], 0x863e26, R)
      band('rafterEnd', [uEave - dirB * side * 0.04, va0, zSoff0 + l0 - 0.16],
        [uEave - dirB * side * 0.04, va1, zSoff0 + l1 - 0.16], 0.16, 0xffedd5, R, Math.max(1, Math.round(segW / 0.36)))
    }
    if (!isOuter) {
      const startV = vM0 + 0.36, span = Math.abs(vNorth - startV)
      const cnt = Math.max(4, Math.round(span / 0.36)), pitch = span / cnt
      for (let i = 0; i < cnt; i++) {
        const v = startV + (i + 0.5) * pitch
        const ctr = [uEave + dirB * 0.09, v, eaveZ - 0.08]
        const ringPt = a => [uEave + dirB * 0.09, v + Math.sin(a) * 0.092, eaveZ - 0.08 + Math.cos(a) * 0.092]
        for (let k = 0; k < 6; k++) {
          const a = k * tau / 6, b = (k + 1) * tau / 6
          const tx = q => [0.5 + 0.48 * Math.sin(q), 0.5 + 0.48 * Math.cos(q)]
          face('endTile', [ctr, ringPt(a), ringPt(b)], 0xffffff, R, [[0.5, 0.5], tx(a), tx(b)])
        }
        quad('plain', [
          [uEave + dirB * 0.09, v - 0.085, eaveZ + 0.005], [uEave + dirB * 0.09, v + 0.085, eaveZ + 0.005],
          [uEave - dirB * 0.18, v + 0.085, eaveZ + 0.04], [uEave - dirB * 0.18, v - 0.085, eaveZ + 0.04]
        ], tileGold, R)
      }
    }
  }

  // 3) 水平正脊（无重影直角交脊，两端收于屋面边界内不越界）
  const rW = 0.42, rH = 0.50, capH = 0.10
  const uStart = uRidge - dirB * rW * 0.5
  const sLen = Math.abs(uEnd - uStart)
  block('ridge', (uStart + uEnd) * 0.5, vRidge, eaveZ + rise - 0.08, sLen, rW, rH, 0xffffff, R, 3.2)
  block('plain', (uStart + uEnd) * 0.5, vRidge, eaveZ + rise - 0.08 + rH, sLen, rW + 0.06, capH, ridgeCap, R)

  const vStart = vRidge + rW * 0.5
  const wLen = Math.abs(vNorth - vStart)
  block('ridge', uRidge, (vStart + vNorth) * 0.5, eaveZ + rise - 0.08, rW, wLen, rH, 0xffffff, R, 3.2)
  block('plain', uRidge, (vStart + vNorth) * 0.5, eaveZ + rise - 0.08 + rH, rW + 0.06, wLen, capH, ridgeCap, R)

  // 4) 外转角斜脊（角脊）立体脊瓦与走兽列队
  const hipPt = t => [
    uRidge - dirB * halfSide * (1 - t),
    vRidge - halfS * (1 - t),
    zCurve(t) + liftAt(t, 0, true)
  ]
  const [hx0, hn0] = hipPt(0), [hx1, hn1] = hipPt(1)
  const hipLen = Math.hypot(hx0 - hx1, hn0 - hn1)
  const hdx = (hx0 - hx1) / hipLen, hdn = (hn0 - hn1) / hipLen
  const hipFrame = (t, p, z) => {
    const [a, b, c] = hipPt(t)
    return [a + hdn * p, b - hdx * p, c + z]
  }
  const rad = 0.17, hipRib = []
  for (let i = 0; i <= tSteps; i++) {
    const t = i / tSteps, r = rad * (1 + 0.22 * t)
    hipRib.push([[-r, -0.02], [-r, 0.10], [-r * 0.7, r + 0.07], [0, r + 0.13], [r * 0.7, r + 0.07], [r, 0.10], [r, -0.02]]
      .map(([p, z], k) => [hipFrame(t, p, z), t * hipLen / 1.65, k / 6]))
  }
  grid('ridge', hipRib)

  // 走兽：仙人骑凤(11) + 5 走兽(10..6) + 垂兽(0)
  if (roof.profiles?.figures?.length >= 12) {
    const indices = [11, 10, 9, 8, 7, 6, 0]
    const pitch = Math.min(0.42, (hipLen - 0.8) / (indices.length + 2.4))
    indices.forEach((index, i) => {
      const { profile, ratio } = roof.profiles.figures[index]
      const along = (0.62 + i + (index === 0 ? 0.55 : 0)) * pitch
      const sc = pitch * (index === 0 ? 1.95 : index === 11 ? 1.0 : 1.18)
      roof.figure('guardians', profile, (u, v, a) => {
        const dist = along - (u - 0.5) * sc * ratio
        const t = Math.max(0.01, Math.min(0.95, dist / hipLen))
        return hipFrame(t, a * sc * 0.20, rad + 0.08 + v * sc)
      }, index / 12, 1 / 12)
    })
  }

  // 5) 内转角天沟收边条（黄琉璃天沟瓦）
  const valPt = t => [uRidge + dirB * halfSide * (1 - t), vRidge + halfS * (1 - t), zCurve(t)]
  const [vx0, vn0] = valPt(0), [vx1, vn1] = valPt(1)
  const vLen = Math.hypot(vx0 - vx1, vn0 - vn1)
  const vdx = (vx0 - vx1) / vLen, vdn = (vn0 - vn1) / vLen
  const valRows = []
  for (let i = 0; i <= tSteps; i++) {
    const t = i / tSteps, [a, b, c] = valPt(t)
    valRows.push([-0.14, 0, 0.14].map((p, k) => [
      [a + vdn * p, b - vdx * p, c + (p === 0 ? 0.02 : 0.055)], k / 2, t * vLen / 1.5
    ]))
  }
  grid('ridge', valRows)

  // 6) 两端衔接山墙之曲面山尖封堵 + 排山垂脊（严守边界不侵入乾清门及月华/日精门）
  function gableEnd(isSouthWing) {
    const inset = 0.12
    for (const side of signs) {
      const verge = []
      for (let i = 0; i <= tSteps; i++) {
        const t = i / tSteps
        const z = zCurve(t)
        if (isSouthWing) {
          const u = uEnd - dirB * inset
          const v = vRidge + side * halfS * (1 - t)
          verge.push([[-0.11, 0], [-0.11, 0.12], [0, 0.18], [0.11, 0.12], [0.11, 0]]
            .map(([du, dz], k) => [[u + du, v, z + dz], t * halfS / 1.5, k / 4]))
        } else {
          const v = vNorth - inset
          const u = uRidge + dirB * side * halfSide * (1 - t)
          verge.push([[-0.11, 0], [-0.11, 0.12], [0, 0.18], [0.11, 0.12], [0.11, 0]]
            .map(([dv, dz], k) => [[u, v + dv, z + dz], t * halfSide / 1.5, k / 4]))
        }
      }
      grid('ridge', verge)
      // 随曲率贴合的山尖封板（避免直线三角形穿出凹曲瓦面）
      for (let i = 0; i < tSteps; i++) {
        const t0 = i / tSteps, t1 = (i + 1) / tSteps
        const z0 = zCurve(t0) - 0.12, z1 = zCurve(t1) - 0.12
        const zBot = eaveZ - 0.18
        if (isSouthWing) {
          const u = uEnd - dirB * 0.24
          const v0 = vRidge + side * halfS * (1 - t0)
          const v1 = vRidge + side * halfS * (1 - t1)
          quad('plain', [[u, v0, zBot], [u, v1, zBot], [u, v1, z1], [u, v0, z0]], 0x7a392a, R)
        } else {
          const v = vNorth - 0.24
          const u0 = uRidge + dirB * side * halfSide * (1 - t0)
          const u1 = uRidge + dirB * side * halfSide * (1 - t1)
          quad('plain', [[u0, v, zBot], [u1, v, zBot], [u1, v, z1], [u0, v, z0]], 0x7a392a, R)
        }
      }
    }
  }
  gableEnd(true)
  gableEnd(false)
}

// 南书房西南外背檐黄琉璃披檐（拟合 OSM 639048840 南披檐与 639048861 西披檐，含东南避让斜切）
function nanShufangRearLeanTo(site, cfg) {
  const { uBack, vBack, uLeanW, vLeanS, vNorthRoof, vNorthWall, uChamfTop, uChamfBot } = cfg
  const { quad, grid, band, face } = site
  const zTop = 4.96, zEave = 4.10
  const wallW = uLeanW + 0.48 // 檐口外挑 0.48m
  const wallS = vLeanS + 0.48
  const cTopX = uChamfTop - 0.06, cBotX = uChamfBot - 0.16

  // 外围红墙与石碱（贴合披檐檐下，南端按斜切边收拢以避让 638807616 八字影壁）
  const wallRing = [
    [wallW, vNorthWall], [wallW, wallS], [cBotX, wallS], [cTopX, vBack]
  ]
  for (let i = 0; i < wallRing.length - 1; i++) {
    const a = wallRing[i], b = wallRing[i + 1]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    band('base', [a[0], a[1], BASE_Z], [b[0], b[1], BASE_Z], 0.44, 0xb5aea4, B, Math.max(1, Math.round(len / 2.2)))
    band('plaster', [a[0], a[1], BASE_Z + 0.44], [b[0], b[1], BASE_Z + 0.44], zEave - BASE_Z - 0.44, wallTint, W, Math.max(1, Math.round(len / 12)))
    band('tie', [a[0], a[1], zEave - 0.28], [b[0], b[1], zEave - 0.28], 0.28, 0xe8d5b8, B, Math.max(1, Math.round(len / 3.2)))
  }
  // 西披檐北端山墙封堵（接月华门南侧，退让边界内）
  quad('plaster', [
    [wallW, vNorthWall, BASE_Z], [uBack, vNorthWall, BASE_Z],
    [uBack, vNorthWall, zTop - 0.05], [wallW, vNorthWall, zEave]
  ], wallTint, W)
  // 披檐内侧封顶防透空
  quad('plain', [[wallW, wallS, zEave - 0.04], [cBotX, wallS, zEave - 0.04], [cTopX, vBack, zEave - 0.04], [uBack, vBack, zEave - 0.04]], darkWood, B)
  quad('plain', [[wallW, wallS, zEave - 0.04], [uBack, vBack, zEave - 0.04], [uBack, vNorthWall, zEave - 0.04], [wallW, vNorthWall, zEave - 0.04]], darkWood, B)

  // 西披檐坡面（uBack -> uLeanW）与南披檐坡面（vBack -> vLeanS），西南角严密斜交
  const steps = 4
  const wRows = [], sRows = []
  for (let j = 0; j <= steps; j++) {
    const t = j / steps // 0=檐口，1=贴主墙顶缘
    const z = zEave + (zTop - zEave) * (0.62 * t + 0.38 * t * t)
    const u = uLeanW + (uBack - uLeanW) * t
    const vMiter = vLeanS + (vBack - vLeanS) * t
    const v = vMiter
    const uMiter = u
    const uRight = uChamfBot + (uChamfTop - uChamfBot) * t
    wRows.push([
      [[u, vMiter, z], vMiter / 2.68, t * 1.65],
      [[u, vNorthRoof, z], vNorthRoof / 2.68, t * 1.65]
    ])
    sRows.push([
      [[uMiter, v, z], uMiter / 2.68, t * 1.65],
      [[uRight, v, z], uRight / 2.68, t * 1.65]
    ])
  }
  grid('glaze', wRows)
  grid('glaze', sRows)

  // 披檐檐口椽望与飞椽封檐
  quad('rafter', [[wallW, vNorthRoof, zEave - 0.14], [wallW, wallS, zEave - 0.14], [uLeanW, vLeanS, zEave - 0.16], [uLeanW, vNorthRoof, zEave - 0.16]], 0xb79877, R, 36, 1)
  quad('rafter', [[wallW, wallS, zEave - 0.14], [cBotX, wallS, zEave - 0.14], [uChamfBot, vLeanS, zEave - 0.16], [uLeanW, vLeanS, zEave - 0.16]], 0xb79877, R, 44, 1)
  band('rafterEnd', [uLeanW, vNorthRoof, zEave - 0.16], [uLeanW, vLeanS, zEave - 0.16], 0.16, 0xffedd5, R, Math.round((vNorthRoof - vLeanS) / 0.36))
  band('rafterEnd', [uLeanW, vLeanS, zEave - 0.16], [uChamfBot, vLeanS, zEave - 0.16], 0.16, 0xffedd5, R, Math.round((uChamfBot - uLeanW) / 0.36))

  // 西南角披檐斜脊与东南斜切收边脊
  for (const [p0, p1] of [
    [[uLeanW, vLeanS], [uBack, vBack]],
    [[uChamfBot, vLeanS], [uChamfTop, vBack]]
  ]) {
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
    const dx = (p1[0] - p0[0]) / len, dy = (p1[1] - p0[1]) / len
    const rib = []
    for (let j = 0; j <= steps; j++) {
      const t = j / steps
      const x = p0[0] + (p1[0] - p0[0]) * t, y = p0[1] + (p1[1] - p0[1]) * t
      const z = zEave + (zTop - zEave) * (0.62 * t + 0.38 * t * t)
      rib.push([[-0.11, 0], [-0.11, 0.10], [0, 0.16], [0.11, 0.10], [0.11, 0]]
        .map(([p, dz], k) => [[x + dy * p, y - dx * p, z + dz], t * len / 1.5, k / 4]))
    }
    grid('ridge', rib)
  }
  // 东南斜切端面三角封堵
  face('plain', [[cBotX, wallS, zEave], [uChamfBot, vLeanS, zEave], [uChamfTop, vBack, zTop], [cTopX, vBack, zTop - 0.15]], 0x7a392a, R)
}

// 通用曲尺形庑房组装器（分别按南书房与上书房真实非对称轮廓拟合）
function buildGalleryL(site, spec) {
  const {
    dirB, uEnd, vNorth,
    uIn, uOut, vIn, vOut,
    uCol, vCol, uBack, vBack,
    terraceOut,
    southDoors, southParts,
    sideDoors, sideParts,
    leanTo
  } = spec

  const { block, quad, band } = site
  const uWall = uCol - dirB * VERANDA_D
  const vWall = vCol - VERANDA_D
  const uRidge = (uIn + uOut) * 0.5
  const vRidge = (vIn + vOut) * 0.5
  const halfS = Math.abs(vIn - vOut) * 0.5
  const halfSide = Math.abs(uIn - uOut) * 0.5

  // 端头退让：确保檐柱柱础、台明阶条石与屋檐均严守邻接宫门（乾清门/月华门/日精门）边界零侵入
  const uEndRoof = uEnd - dirB * 0.04
  const vNorthRoof = vNorth - 0.04
  const uEndPlinth = uEnd - dirB * 0.10
  const vNorthPlinth = vNorth - 0.10
  const uEndWall = uEnd - dirB * 0.24
  const vNorthWall = vNorth - 0.24
  const uEndCol = uEnd - dirB * 0.34
  const vNorthCol = vNorth - 0.34

  // 1) 台明（按真实曲尺外框及南书房背檐披檐轮廓分别拟合，严守边界不碰撞邻殿）
  const vTFront = vCol + terraceOut
  const uTFront = uCol + dirB * terraceOut
  if (leanTo) {
    const uLW = leanTo.uLeanW + 0.42
    const vLS = leanTo.vLeanS + 0.42
    const cBotX = leanTo.uChamfBot - 0.12
    const cTopX = leanTo.uChamfTop - 0.04
    const ring = [
      [uLW, vNorthPlinth], [uLW, vLS], [cBotX, vLS], [cTopX, vBack],
      [uEndPlinth, vBack], [uEndPlinth, vTFront], [uTFront, vTFront], [uTFront, vNorthPlinth]
    ]
    buildPlinth(site, ring, cap => [
      // 顶面分三块紧贴 cap 阶条石外缘，零缝隙零重影
      [[cap[0][0], cap[6][1]], cap[6], cap[7], cap[0]],
      [[cap[0][0], cap[4][1]], cap[4], cap[5], [cap[0][0], cap[5][1]]],
      [cap[1], cap[2], cap[3], [cap[0][0], cap[4][1]]]
    ])
  } else {
    // 上书房（dirB = -1，拐角在东南，院落开口在西北）
    const ring = [
      [uEndPlinth, vBack], [uBack, vBack], [uBack, vNorthPlinth],
      [uTFront, vNorthPlinth], [uTFront, vTFront], [uEndPlinth, vTFront]
    ]
    buildPlinth(site, ring, cap => [
      [cap[0], cap[1], [cap[1][0], cap[5][1]], cap[5]],
      [cap[4], [cap[1][0], cap[4][1]], cap[2], cap[3]]
    ])
  }

  // 2) 主体实墙与背墙（内退 0.06m 防与廊内门窗背板重影，外立面全红墙+石碱+后檐额枋）
  const bodyH = COL_TOP - BASE_Z
  const friezeH = EAVE_Z - COL_TOP - 0.16
  // 主房背墙与山墙（分块无重叠）
  const uSouthMin = Math.min(uBack, uEndWall), uSouthMax = Math.max(uBack, uEndWall)
  const uSideMin = Math.min(uBack, uWall), uSideMax = Math.max(uBack, uWall)

  // 南翼主墙体（含转角间）：从 vBack 到 vWall - 0.05
  block('plain', (uSouthMin + uSouthMax) * 0.5, (vBack + vWall - 0.05) * 0.5, BASE_Z,
    uSouthMax - uSouthMin - 0.08, vWall - 0.05 - vBack, EAVE_Z - BASE_Z - 0.12, wood, B)
  // 侧翼主墙体（vWall - 0.05 到 vNorthWall）
  block('plain', (uSideMin + uSideMax) * 0.5, (vWall - 0.05 + vNorthWall) * 0.5, BASE_Z,
    uSideMax - uSideMin - 0.08, vNorthWall - (vWall - 0.05), EAVE_Z - BASE_Z - 0.12, wood, B)

  // 外背墙红墙抹灰 + 石碱 + 后檐简化彩画额枋
  const rearWall = (a, b) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    band('base', [a[0], a[1], BASE_Z], [b[0], b[1], BASE_Z], 0.52, 0xbcb5aa, B, Math.max(1, Math.round(len / 2.5)))
    band('plaster', [a[0], a[1], BASE_Z + 0.52], [b[0], b[1], BASE_Z + 0.52], bodyH - 0.52, wallTint, W, Math.max(1, Math.round(len / 14)))
    band('tieLower', [a[0], a[1], COL_TOP], [b[0], b[1], COL_TOP], friezeH * 0.28, 0xffffff, B, Math.max(1, Math.round(len / 4.2)))
    band('tie', [a[0], a[1], COL_TOP + friezeH * 0.28], [b[0], b[1], COL_TOP + friezeH * 0.28], friezeH * 0.30, 0xffffff, B, Math.max(1, Math.round(len / 4.2)))
    band('dougong', [a[0], a[1], COL_TOP + friezeH * 0.58], [b[0], b[1], COL_TOP + friezeH * 0.58], friezeH * 0.42, 0xeddbc4, B, Math.max(1, Math.round(len / 2.1)))
  }
  rearWall([uBack, vBack], [uEndWall, vBack])
  rearWall([uBack, vBack], [uBack, vNorthWall])

  // 两端衔接山墙（封实廊端至山墙线，含石碱+红墙+檐枋，确保与乾清门/日精门/月华门衔接无缝不透空）
  const endWall = (a, b) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    band('base', [a[0], a[1], BASE_Z], [b[0], b[1], BASE_Z], 0.52, 0xbcb5aa, B, Math.max(1, Math.round(len / 2.5)))
    band('plaster', [a[0], a[1], BASE_Z + 0.52], [b[0], b[1], BASE_Z + 0.52], bodyH - 0.52, wallTint, W, 1)
    band('tie', [a[0], a[1], COL_TOP], [b[0], b[1], COL_TOP], friezeH * 0.55, 0xead8be, B, 2)
    band('dougong', [a[0], a[1], COL_TOP + friezeH * 0.55], [b[0], b[1], COL_TOP + friezeH * 0.55], friezeH * 0.45, 0xd9cbb2, B, 3)
  }
  endWall([uEndWall, vBack], [uEndWall, vCol])
  endWall([uBack, vNorthWall], [uCol, vNorthWall])

  // 3) 曲尺转角前廊节点（公共角柱、角廊天花、拐角穿插枋与廊内折角实墙）
  column(site, uCol, vCol, BASE_Z, COL_TOP, 0.195)
  column(site, uWall, vCol, BASE_Z, COL_TOP, 0.165)
  column(site, uCol, vWall, BASE_Z, COL_TOP, 0.165)
  // 转角穿插枋
  block('tie', (uCol + uWall) * 0.5, vCol, COL_TOP - 0.02, VERANDA_D - 0.12, 0.24, 0.36, 0xecd8b8, B)
  block('tie', uCol, (vCol + vWall) * 0.5, COL_TOP - 0.02, 0.24, VERANDA_D - 0.12, 0.36, 0xecd8b8, B)
  // 转角廊顶天花与暗木封顶
  const cUMin = Math.min(uCol, uWall), cUMax = Math.max(uCol, uWall)
  quad('tie', [
    [cUMin, vWall, COL_TOP + 0.02], [cUMax, vWall, COL_TOP + 0.02],
    [cUMax, vCol, COL_TOP + 0.02], [cUMin, vCol, COL_TOP + 0.02]
  ], 0x9b896a, B, 1, 1)
  block('plain', (cUMin + cUMax) * 0.5, (vWall + vCol) * 0.5, COL_TOP + 0.02,
    VERANDA_D - 0.06, VERANDA_D - 0.06, EAVE_Z - COL_TOP - 0.12, 0x452620, B)
  // 廊内折角处 1.60m 实墙封边（连接两翼廊内墙面）
  for (const [p0, p1] of [[[uWall, vWall], [uCol, vWall]], [[uWall, vWall], [uWall, vCol]]]) {
    band('base', [p0[0], p0[1], BASE_Z], [p1[0], p1[1], BASE_Z], 0.44, 0xa8a29b, B, 1)
    band('plaster', [p0[0], p0[1], BASE_Z + 0.44], [p1[0], p1[1], BASE_Z + 0.44], bodyH - 0.44, wallTint, W, 1)
  }

  // 4) 南翼院内立面（7间，面向北 +v，局部坐标系旋转 pi 使 -n 朝北）
  const southLen = Math.abs(uEndCol - uCol)
  const southMidU = (uCol + uEndCol) * 0.5
  // 注意：rot = pi 时局部 +x 指向西（-u），故南书房（自西向东 0..6）需映射为局部右到左
  const southFrame = frame(site, southMidU, vCol, pi)
  const mapSouth = set => new Set([...set].map(i => 6 - i))
  colonnadeRun(southFrame, {
    length: southLen,
    bays: 7,
    doorBays: mapSouth(southDoors),
    partitionAfter: new Set([...southParts].map(i => 5 - i)),
    terraceOut,
    includeStartCol: dirB > 0, // 东端柱（南书房 uEndCol 在局部 -x 端，即 index=0；上书房 uCol 在局部 -x 端）
    includeEndCol: dirB < 0    // 西端柱（南书房 uCol 在局部 +x 端，已由转角柱绘制；上书房 uEndCol 在局部 +x 端）
  })

  // 5) 侧翼院内立面（4间，南书房西翼面向东 +u 用 rot=+pi/2，上书房东翼面向西 -u 用 rot=-pi/2）
  const sideLen = Math.abs(vNorthCol - vCol)
  const sideMidV = (vCol + vNorthCol) * 0.5
  const sideRot = dirB > 0 ? pi / 2 : -pi / 2
  const sideFrame = frame(site, uCol, sideMidV, sideRot)
  // rot = +pi/2: 局部 +x 朝北（+v），索引 0..3 由南向北；rot = -pi/2: 局部 +x 朝南（-v），索引需反转
  const mapSide = set => dirB > 0 ? set : new Set([...set].map(i => 3 - i))
  const mapSidePart = set => dirB > 0 ? set : new Set([...set].map(i => 2 - i))
  colonnadeRun(sideFrame, {
    length: sideLen,
    bays: 4,
    doorBays: mapSide(sideDoors),
    partitionAfter: mapSidePart(sideParts),
    terraceOut,
    includeStartCol: dirB < 0, // 上书房 rot=-pi/2 时 index=0 在北端 vNorthCol；南书房 index=0 在转角 vCol
    includeEndCol: dirB > 0    // 南书房 rot=+pi/2 时 index=4 在北端 vNorthCol；上书房 index=4 在转角 vCol
  })

  // 6) 南书房独有背檐披檐（OSM 639048840 & 639048861）
  if (leanTo) {
    nanShufangRearLeanTo(site, { ...leanTo, uBack, vBack, vNorthRoof, vNorthWall })
  }

  // 7) 主屋顶（曲尺形连檐通脊黄琉璃瓦屋顶）
  curvedLRoof(site, { dirB, uEnd: uEndRoof, vNorth: vNorthRoof, uRidge, vRidge, halfS, halfSide })
}

export function buildNanShufang(shop, ways) {
  const built = []
  const nan = ways?.get?.(639048827)
  if (nan) {
    // 南书房 639048827：南翼7间（西4间南书房，门在自西向东第2间 index=1；东3间敬事房，门在西梢间 index=4），
    // 西翼4间（南1间属南书房；北3间内奏事处，门在明间 index=2）
    const site = frame(shop, nan.x, nan.n, -0.0162)
    buildGalleryL(site, {
      dirB: 1,
      uEnd: 20.36,
      vNorth: 14.05,
      uIn: -9.32,
      uOut: -18.42,
      vIn: -2.17,
      vOut: -12.30,
      uCol: -10.15,
      vCol: -3.02,
      uBack: -17.52,
      vBack: -11.46,
      terraceOut: 0.40,
      southDoors: new Set([1, 4]),
      southParts: new Set([3]),
      sideDoors: new Set([2]),
      sideParts: new Set([0]),
      leanTo: {
        uLeanW: -20.07,
        vLeanS: -14.15,
        uChamfTop: 16.40,
        uChamfBot: 14.98
      }
    })
    built.push(639048827)
  }

  const shang = ways?.get?.(639048723)
  if (shang) {
    // 上书房 639048723：南翼7间（西5间上书房，门在明间 index=2；东2间祀孔处，门在西梢间 index=5），
    // 东翼4间（南1间属祀孔处；北3间御药房，门在明间 index=2）
    const site = frame(shop, shang.x, shang.n, -0.0243)
    buildGalleryL(site, {
      dirB: -1,
      uEnd: -20.92,
      vNorth: 14.65,
      uIn: 9.45,
      uOut: 20.91,
      vIn: -2.68,
      vOut: -13.80,
      uCol: 10.87,
      vCol: -3.92,
      uBack: 19.70,
      vBack: -12.68,
      terraceOut: 0.44,
      southDoors: new Set([2, 5]),
      southParts: new Set([4]),
      sideDoors: new Set([2]),
      sideParts: new Set([0]),
      leanTo: null
    })
    built.push(639048723)
  }

  return built
}
