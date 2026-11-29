// /**
//  * 쇠구슬 ↔ 벽 충돌.
//  *
//  * 통로 = 중심선에서 reach 이내.
//  * 핵심: 보정은 "현재/직전 위치 근처" 선분만 허용한다.
//  * 전역 최근접만 쓰면 코너·평행 통로에서 다른 통로로 순간이동한다.
//  */

// export interface WallHit {
//   x: number;
//   y: number;
//   hit: boolean;
//   /** 벽 바깥쪽 방향 법선 (hit 일 때만 의미 있음) */
//   nx: number;
//   ny: number;
//   segIndex: number;
// }

// function projectOnSeg(
//   segs: number[],
//   i: number,
//   x: number,
//   y: number,
// ): { px: number; py: number; d2: number } {
//   "worklet";
//   const k = i * 4;
//   const ax = segs[k];
//   const ay = segs[k + 1];
//   const ex = segs[k + 2] - ax;
//   const ey = segs[k + 3] - ay;
//   const len2 = ex * ex + ey * ey;
//   let t = len2 > 0 ? ((x - ax) * ex + (y - ay) * ey) / len2 : 0;
//   t = t < 0 ? 0 : t > 1 ? 1 : t;
//   const px = ax + ex * t;
//   const py = ay + ey * t;
//   const dx = x - px;
//   const dy = y - py;
//   return { px, py, d2: dx * dx + dy * dy };
// }

// /** 전역 최근접 (초기 배치·검증용) */
// export function nearestOnCenterline(
//   segs: number[],
//   count: number,
//   x: number,
//   y: number,
// ) {
//   "worklet";
//   let best = Infinity;
//   let bx = 0;
//   let by = 0;
//   let bestI = -1;
//   for (let i = 0; i < count; i++) {
//     const p = projectOnSeg(segs, i, x, y);
//     if (p.d2 < best) {
//       best = p.d2;
//       bx = p.px;
//       by = p.py;
//       bestI = i;
//     }
//   }
//   return { px: bx, py: by, d: Math.sqrt(best), segIndex: bestI };
// }

// /**
//  * 앵커(직전 구슬 위치) 근처 선분만 후보로 최근접.
//  * 물리 스텝에서는 반드시 이 경로를 쓴다.
//  */
// export function nearestOnCenterlineAnchored(
//   segs: number[],
//   count: number,
//   x: number,
//   y: number,
//   anchorX: number,
//   anchorY: number,
//   maxFromAnchor: number,
// ) {
//   "worklet";
//   const maxA2 = maxFromAnchor * maxFromAnchor;
//   let best = Infinity;
//   let bx = x;
//   let by = y;
//   let bestI = -1;
//   let found = false;

//   for (let i = 0; i < count; i++) {
//     const p = projectOnSeg(segs, i, x, y);
//     // 투영점이 앵커에서 너무 멀면 다른 통로로 간주 → 제외
//     const adx = p.px - anchorX;
//     const ady = p.py - anchorY;
//     if (adx * adx + ady * ady > maxA2) continue;
//     if (p.d2 < best) {
//       best = p.d2;
//       bx = p.px;
//       by = p.py;
//       bestI = i;
//       found = true;
//     }
//   }

//   if (found) {
//     return { px: bx, py: by, d: Math.sqrt(best), segIndex: bestI };
//   }

//   // 후보 없음: 앵커 기준으로 최근접 투영을 찾고, 보정은 앵커 쪽으로만 제한
//   let gBest = Infinity;
//   let gpx = anchorX;
//   let gpy = anchorY;
//   let gi = -1;
//   for (let i = 0; i < count; i++) {
//     const p = projectOnSeg(segs, i, anchorX, anchorY);
//     if (p.d2 < gBest) {
//       gBest = p.d2;
//       gpx = p.px;
//       gpy = p.py;
//       gi = i;
//     }
//   }
//   // (x,y) → 그 투영 방향으로 maxFromAnchor 이내만 이동
//   const dx = gpx - x;
//   const dy = gpy - y;
//   const d = Math.sqrt(dx * dx + dy * dy);
//   if (d > 1e-6) {
//     const allow = Math.min(d, maxFromAnchor * 0.5);
//     return {
//       px: x + (dx / d) * allow,
//       py: y + (dy / d) * allow,
//       d: allow,
//       segIndex: gi,
//     };
//   }
//   return { px: x, py: y, d: 0, segIndex: gi };
// }

// /**
//  * 구슬이 통로 밖이면 벽면으로 되돌림.
//  * anchorX/Y = 직전 위치 (한 스텝에서 다른 통로로 점프 방지).
//  */
// export function resolveWalls(
//   segs: number[],
//   count: number,
//   reach: number,
//   x: number,
//   y: number,
//   anchorX?: number,
//   anchorY?: number,
// ): WallHit {
//   "worklet";
//   if (count <= 0) return { x, y, hit: false, nx: 0, ny: 0, segIndex: -1 };

//   const ax = anchorX === undefined ? x : anchorX;
//   const ay = anchorY === undefined ? y : anchorY;
//   // 한 보정에서 허용하는 최대 통로 전환 거리
//   const maxFromAnchor = Math.max(reach * 2.25, 28);

//   const near = nearestOnCenterlineAnchored(
//     segs,
//     count,
//     x,
//     y,
//     ax,
//     ay,
//     maxFromAnchor,
//   );

//   if (near.d <= reach) {
//     return { x, y, hit: false, nx: 0, ny: 0, segIndex: near.segIndex };
//   }

//   const inv = 1 / (near.d + 1e-9);
//   const nx = (x - near.px) * inv;
//   const ny = (y - near.py) * inv;
//   return {
//     x: near.px + nx * reach,
//     y: near.py + ny * reach,
//     hit: true,
//     nx,
//     ny,
//     segIndex: near.segIndex,
//   };
// }

// /**
//  * 목표 방향으로 작은 걸음 이동 + 앵커 기반 벽 보정.
//  * (레거시/보조. ATTACHED 주 제어에서는 쓰지 않는 것을 권장)
//  */
// export function moveWithWalls(
//   segs: number[],
//   count: number,
//   reach: number,
//   x: number,
//   y: number,
//   tx: number,
//   ty: number,
//   step: number,
//   maxSteps: number,
// ) {
//   "worklet";
//   let cx = x;
//   let cy = y;
//   const maxStepJump = step * 1.75;

//   for (let k = 0; k < maxSteps; k++) {
//     const dx = tx - cx;
//     const dy = ty - cy;
//     const d = Math.sqrt(dx * dx + dy * dy);
//     if (d < 0.01) break;

//     const m = d < step ? d : step;
//     const nx = cx + (dx / d) * m;
//     const ny = cy + (dy / d) * m;

//     // 직전 위치를 앵커로 넘겨 다른 통로 점프 차단
//     const res = resolveWalls(segs, count, reach, nx, ny, cx, cy);

//     const jdx = res.x - cx;
//     const jdy = res.y - cy;
//     const jump = Math.sqrt(jdx * jdx + jdy * jdy);
//     if (jump > maxStepJump) {
//       const s = maxStepJump / (jump + 1e-9);
//       const lx = cx + jdx * s;
//       const ly = cy + jdy * s;
//       const res2 = resolveWalls(segs, count, reach, lx, ly, cx, cy);
//       cx = res2.x;
//       cy = res2.y;
//     } else {
//       cx = res.x;
//       cy = res.y;
//     }

//     const nd = Math.sqrt((tx - cx) * (tx - cx) + (ty - cy) * (ty - cy));
//     if (d - nd < 0.05) break;
//   }
//   return { x: cx, y: cy };
// }
/**
 * 쇠구슬 ↔ 벽 충돌.
 *
 * 통로 = 중심선에서 reach 이내.
 * 핵심: 보정은 "현재/직전 위치 근처" 선분만 허용한다.
 * 전역 최근접만 쓰면 코너·평행 통로에서 다른 통로로 순간이동한다.
 */

export interface WallHit {
  x: number;
  y: number;
  hit: boolean;
  /** 벽 바깥쪽 방향 법선 (hit 일 때만 의미 있음) */
  nx: number;
  ny: number;
  segIndex: number;
}

function projectOnSeg(
  segs: number[],
  i: number,
  x: number,
  y: number,
): { px: number; py: number; d2: number } {
  "worklet";
  const k = i * 4;
  const ax = segs[k];
  const ay = segs[k + 1];
  const ex = segs[k + 2] - ax;
  const ey = segs[k + 3] - ay;
  const len2 = ex * ex + ey * ey;
  let t = len2 > 0 ? ((x - ax) * ex + (y - ay) * ey) / len2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const px = ax + ex * t;
  const py = ay + ey * t;
  const dx = x - px;
  const dy = y - py;
  return { px, py, d2: dx * dx + dy * dy };
}

/** 전역 최근접 (초기 배치·검증용) */
export function nearestOnCenterline(
  segs: number[],
  count: number,
  x: number,
  y: number,
) {
  "worklet";
  let best = Infinity;
  let bx = 0;
  let by = 0;
  let bestI = -1;
  for (let i = 0; i < count; i++) {
    const p = projectOnSeg(segs, i, x, y);
    if (p.d2 < best) {
      best = p.d2;
      bx = p.px;
      by = p.py;
      bestI = i;
    }
  }
  return { px: bx, py: by, d: Math.sqrt(best), segIndex: bestI };
}

/**
 * 앵커(직전 구슬 위치) 근처 선분만 후보로 최근접.
 * 물리 스텝에서는 반드시 이 경로를 쓴다.
 */
export function nearestOnCenterlineAnchored(
  segs: number[],
  count: number,
  x: number,
  y: number,
  anchorX: number,
  anchorY: number,
  maxFromAnchor: number,
) {
  "worklet";
  const maxA2 = maxFromAnchor * maxFromAnchor;
  let best = Infinity;
  let bx = x;
  let by = y;
  let bestI = -1;
  let found = false;

  for (let i = 0; i < count; i++) {
    const p = projectOnSeg(segs, i, x, y);
    // 투영점이 앵커에서 너무 멀면 다른 통로로 간주 → 제외
    const adx = p.px - anchorX;
    const ady = p.py - anchorY;
    if (adx * adx + ady * ady > maxA2) continue;
    if (p.d2 < best) {
      best = p.d2;
      bx = p.px;
      by = p.py;
      bestI = i;
      found = true;
    }
  }

  if (found) {
    return { px: bx, py: by, d: Math.sqrt(best), segIndex: bestI };
  }

  // 후보 없음: 앵커 기준으로 최근접 투영을 찾고, 보정은 앵커 쪽으로만 제한
  let gBest = Infinity;
  let gpx = anchorX;
  let gpy = anchorY;
  let gi = -1;
  for (let i = 0; i < count; i++) {
    const p = projectOnSeg(segs, i, anchorX, anchorY);
    if (p.d2 < gBest) {
      gBest = p.d2;
      gpx = p.px;
      gpy = p.py;
      gi = i;
    }
  }
  // (x,y) → 그 투영 방향으로 maxFromAnchor 이내만 이동
  const dx = gpx - x;
  const dy = gpy - y;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d > 1e-6) {
    const allow = Math.min(d, maxFromAnchor * 0.5);
    return {
      px: x + (dx / d) * allow,
      py: y + (dy / d) * allow,
      d: allow,
      segIndex: gi,
    };
  }
  return { px: x, py: y, d: 0, segIndex: gi };
}

/**
 * 구슬이 통로 밖이면 벽면으로 되돌림.
 * anchorX/Y = 직전 위치 (한 스텝에서 다른 통로로 점프 방지).
 */
export function resolveWalls(
  segs: number[],
  count: number,
  reach: number,
  x: number,
  y: number,
  anchorX?: number,
  anchorY?: number,
): WallHit {
  "worklet";
  if (count <= 0) return { x, y, hit: false, nx: 0, ny: 0, segIndex: -1 };

  const ax = anchorX === undefined ? x : anchorX;
  const ay = anchorY === undefined ? y : anchorY;
  // 한 보정에서 허용하는 최대 통로 전환 거리
  const maxFromAnchor = Math.max(reach * 2.25, 28);

  const near = nearestOnCenterlineAnchored(
    segs,
    count,
    x,
    y,
    ax,
    ay,
    maxFromAnchor,
  );

  if (near.d <= reach) {
    return { x, y, hit: false, nx: 0, ny: 0, segIndex: near.segIndex };
  }

  const inv = 1 / (near.d + 1e-9);
  const nx = (x - near.px) * inv;
  const ny = (y - near.py) * inv;
  return {
    x: near.px + nx * reach,
    y: near.py + ny * reach,
    hit: true,
    nx,
    ny,
    segIndex: near.segIndex,
  };
}

/**
 * 목표 방향으로 작은 걸음 이동 + 앵커 기반 벽 보정.
 * (레거시/보조. ATTACHED 주 제어에서는 쓰지 않는 것을 권장)
 */
export function moveWithWalls(
  segs: number[],
  count: number,
  reach: number,
  x: number,
  y: number,
  tx: number,
  ty: number,
  step: number,
  maxSteps: number,
) {
  "worklet";
  let cx = x;
  let cy = y;
  const maxStepJump = step * 1.75;

  for (let k = 0; k < maxSteps; k++) {
    const dx = tx - cx;
    const dy = ty - cy;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.01) break;

    const m = d < step ? d : step;
    const nx = cx + (dx / d) * m;
    const ny = cy + (dy / d) * m;

    // 직전 위치를 앵커로 넘겨 다른 통로 점프 차단
    const res = resolveWalls(segs, count, reach, nx, ny, cx, cy);

    const jdx = res.x - cx;
    const jdy = res.y - cy;
    const jump = Math.sqrt(jdx * jdx + jdy * jdy);
    if (jump > maxStepJump) {
      const s = maxStepJump / (jump + 1e-9);
      const lx = cx + jdx * s;
      const ly = cy + jdy * s;
      const res2 = resolveWalls(segs, count, reach, lx, ly, cx, cy);
      cx = res2.x;
      cy = res2.y;
    } else {
      cx = res.x;
      cy = res.y;
    }

    const nd = Math.sqrt((tx - cx) * (tx - cx) + (ty - cy) * (ty - cy));
    if (d - nd < 0.05) break;
  }
  return { x: cx, y: cy };
}

// ───────────────────────────────────────────────────────────────
// 막대 장애물 (Level 13) 용: "선분 전체가 통로 안에 있는가"
// ───────────────────────────────────────────────────────────────

/**
 * 직선 P(t) = (ax + t*dx, ay + t*dy) 가 중심선 선분 i 의 통로(캡슐: 선분에서 reach 이내)와 겹치는 t 구간을 out 에 담는다.
 * 캡슐은 볼록하므로 겹치는 부분은 하나의 구간이다. (몸통 직사각형 구간 + 양 끝 원 구간의 합집합 = 그 구간)
 * 겹치지 않으면 false.
 */
function capsuleLineInterval(
  segs: number[],
  i: number,
  reach: number,
  ax: number,
  ay: number,
  dx: number,
  dy: number,
  out: number[],
): boolean {
  "worklet";
  const k = i * 4;
  const p0x = segs[k];
  const p0y = segs[k + 1];
  const ex = segs[k + 2] - p0x;
  const ey = segs[k + 3] - p0y;
  const len = Math.sqrt(ex * ex + ey * ey);
  const a = dx * dx + dy * dy;
  let lo = Infinity;
  let hi = -Infinity;

  // 양 끝 원 (|P(t) - p| <= reach)
  for (let end = 0; end < 2; end++) {
    const cx = end === 0 ? p0x : p0x + ex;
    const cy = end === 0 ? p0y : p0y + ey;
    if (a < 1e-12) {
      if ((ax - cx) * (ax - cx) + (ay - cy) * (ay - cy) <= reach * reach) {
        if (0 < lo) lo = 0;
        if (1 > hi) hi = 1;
      }
      continue;
    }
    const fx = ax - cx;
    const fy = ay - cy;
    const b = 2 * (dx * fx + dy * fy);
    const c = fx * fx + fy * fy - reach * reach;
    const disc = b * b - 4 * a * c;
    if (disc < 0) continue;
    const sq = Math.sqrt(disc);
    const t1 = (-b - sq) / (2 * a);
    const t2 = (-b + sq) / (2 * a);
    if (t1 < lo) lo = t1;
    if (t2 > hi) hi = t2;
  }

  // 몸통 직사각형 (0 <= u <= len, |v| <= reach)
  if (len > 1e-9) {
    const ux = ex / len;
    const uy = ey / len;
    const vx = -uy;
    const vy = ux;
    const u0 = (ax - p0x) * ux + (ay - p0y) * uy;
    const us = dx * ux + dy * uy;
    const v0 = (ax - p0x) * vx + (ay - p0y) * vy;
    const vs = dx * vx + dy * vy;
    let rlo = -Infinity;
    let rhi = Infinity;
    let empty = false;
    // [값0, 기울기, 최소, 최대] 두 쌍
    for (let q = 0; q < 2 && !empty; q++) {
      const v0q = q === 0 ? u0 : v0;
      const sq2 = q === 0 ? us : vs;
      const mn = q === 0 ? 0 : -reach;
      const mx = q === 0 ? len : reach;
      if (Math.abs(sq2) < 1e-12) {
        if (v0q < mn || v0q > mx) empty = true;
      } else {
        let t1 = (mn - v0q) / sq2;
        let t2 = (mx - v0q) / sq2;
        if (t1 > t2) {
          const tmp = t1;
          t1 = t2;
          t2 = tmp;
        }
        if (t1 > rlo) rlo = t1;
        if (t2 < rhi) rhi = t2;
      }
    }
    if (!empty && rlo <= rhi) {
      if (rlo < lo) lo = rlo;
      if (rhi > hi) hi = rhi;
    }
  }

  if (lo > hi) return false;
  out[0] = lo;
  out[1] = hi;
  return true;
}

/**
 * 선분 AB(막대 중심축) 전체가 "어느 중심선에서든 reach 이내" 영역(= 통로) 안에 있는가.
 * 점 몇 개를 찍어 보는 샘플링이 아니라, 각 통로와 AB 가 겹치는 구간을 계산해 이어 붙여서 AB 전체(0~1)가
 * 빈틈없이 덮이는지 확인한다. 그래서 막대 양 끝뿐 아니라 중간 구간이 벽에 걸리는 것도 정확히 잡는다.
 * (reach = 통로 반폭 - 막대 반두께. 막대의 반원 끝까지 합치면 막대 전체가 통로 안이다.)
 */
export function segmentInsideCorridor(
  segs: number[],
  count: number,
  reach: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): boolean {
  "worklet";
  if (count <= 0) return true;
  if (reach < 0) return false;
  const dx = bx - ax;
  const dy = by - ay;
  const EPS = 1e-4;
  const out = [0, 0];
  let covered = 0;
  let found = false;
  for (let i = 0; i < count; i++) {
    if (capsuleLineInterval(segs, i, reach, ax, ay, dx, dy, out)) {
      if (out[0] <= EPS && out[1] >= 1 - EPS) return true;
      found = true;
    }
  }
  if (!found) return false;
  // 구간 이어 붙이기: 지금까지 덮은 곳(covered)에서 이어지는 구간이 있으면 늘린다. 더 늘릴 수 없을 때까지 반복
  let changed = true;
  let guard = 0;
  while (changed && covered < 1 - EPS && guard++ <= count) {
    changed = false;
    for (let i = 0; i < count; i++) {
      if (!capsuleLineInterval(segs, i, reach, ax, ay, dx, dy, out)) continue;
      if (out[0] <= covered + EPS && out[1] > covered + EPS) {
        covered = out[1];
        changed = true;
        if (covered >= 1 - EPS) return true;
      }
    }
  }
  return covered >= 1 - EPS;
}
