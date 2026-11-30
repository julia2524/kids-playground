// import type { GeneratedRound, Point, WallSettings } from "../levels/levelTypes";
// import { nearestOnCenterline, segmentInsideCorridor } from "./wallCollision";

// /**
//  * 중심선(Centerline) → 통로(Corridor) → 벽(Wall) 변환.
//  *
//  * 게임판 = 정사각형 전체가 벽. 거기서 통로만 비워 둔다.
//  *     벽 영역 = 보드 전체 − 통로 영역
//  *     통로 영역 = 중심선에서 corridorWidth/2 이내인 점들 (끝은 반원으로 닫힘)
//  *  - 그리기: 보드 전체 사각형을 벽으로 채우고, 같은 통로 영역(중심선 + 폭)을 mask 로 뚫는다 (PathWall)
//  *  - 충돌:   "구슬 중심은 중심선에서 reach(= 통로 반폭 - 구슬 반지름) 이내"만 허용 (wallCollision)
//  *  두 가지가 같은 중심선·같은 폭에서 나오기 때문에 보이는 통로와 충돌 영역이 항상 일치한다.
//  *  통로 끝은 둥글게 닫혀 있고(반지름 = 통로 반폭) 보드 테두리와는 항상 wallThickness 이상 떨어진다.
//  *
//  * 모든 좌표는 보드 픽셀 단위다. (정규화 좌표 → px 변환은 buildWallGeometry 에서 한 번만 한다)
//  */

// const DEG = Math.PI / 180;

// export interface WallGeometry {
//   hasWalls: boolean;
//   /** 보드 크기(px). 벽 영역 = 이 사각형 전체 − 통로 */
//   boardWidth: number;
//   boardHeight: number;
//   /** 통로 양 끝(= 출발지 / 목적지 쪽). 중심선의 첫 점과 끝 점 */
//   start: Point;
//   goal: Point;
//   /** 코너를 둥글게 깎은 최종 중심선 (px) */
//   centerline: Point[];
//   /** 충돌용 선분 [ax, ay, bx, by, ...] */
//   segs: number[];
//   segCount: number;
//   corridorWidth: number; // 벽 안쪽 면 사이 거리
//   wallThickness: number;
//   /** 벽 바깥 면까지의 전체 폭 = corridorWidth + 2 * wallThickness */
//   outerWidth: number;
//   ballRadius: number;
//   /** 구슬 중심이 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - ballRadius */
//   reach: number;
//   /** SVG path 문자열 (렌더링용) */
//   pathD: string;
// }

// const EMPTY: WallGeometry = {
//   hasWalls: false,
//   boardWidth: 0,
//   boardHeight: 0,
//   start: { x: 0, y: 0 },
//   goal: { x: 0, y: 0 },
//   centerline: [],
//   segs: [],
//   segCount: 0,
//   corridorWidth: 0,
//   wallThickness: 0,
//   outerWidth: 0,
//   ballRadius: 0,
//   reach: 0,
//   pathD: "",
// };

// function clamp1(v: number) {
//   return v < -1 ? -1 : v > 1 ? 1 : v;
// }

// /** 꺾이는 코너를 반지름 radius 의 원호로 깎는다. 촘촘한 곡선의 점들(거의 일직선)은 건드리지 않는다. */
// export function filletPolyline(pts: Point[], radius: number): Point[] {
//   if (radius <= 0 || pts.length < 3) return pts.slice();
//   const out: Point[] = [pts[0]];
//   for (let i = 1; i < pts.length - 1; i++) {
//     const P = pts[i];
//     const l1 = Math.hypot(pts[i - 1].x - P.x, pts[i - 1].y - P.y);
//     const l2 = Math.hypot(pts[i + 1].x - P.x, pts[i + 1].y - P.y);
//     if (l1 < 1e-6 || l2 < 1e-6) {
//       out.push(P);
//       continue;
//     }
//     const v1x = (pts[i - 1].x - P.x) / l1;
//     const v1y = (pts[i - 1].y - P.y) / l1;
//     const v2x = (pts[i + 1].x - P.x) / l2;
//     const v2y = (pts[i + 1].y - P.y) / l2;
//     const phi = Math.acos(clamp1(v1x * v2x + v1y * v2y)); // 코너의 안쪽 각도
//     if (phi > Math.PI - 20 * DEG) {
//       out.push(P);
//       continue;
//     }
//     const half = phi / 2;
//     let t = radius / Math.tan(half); // 코너에서 원호 시작점까지 거리
//     const tMax = 0.5 * Math.min(l1, l2); // 이웃한 코너의 원호와 겹치지 않게
//     if (t > tMax) t = tMax;
//     const rEff = t * Math.tan(half);
//     const ax = P.x + v1x * t;
//     const ay = P.y + v1y * t;
//     const bx = P.x + v2x * t;
//     const by = P.y + v2y * t;
//     const bisX = v1x + v2x;
//     const bisY = v1y + v2y;
//     const bl = Math.hypot(bisX, bisY);
//     const cx = P.x + (bisX / bl) * (rEff / Math.sin(half));
//     const cy = P.y + (bisY / bl) * (rEff / Math.sin(half));
//     const a0 = Math.atan2(ay - cy, ax - cx);
//     const a1 = Math.atan2(by - cy, bx - cx);
//     let sweep = a1 - a0;
//     while (sweep > Math.PI) sweep -= 2 * Math.PI;
//     while (sweep < -Math.PI) sweep += 2 * Math.PI;
//     const n = Math.max(2, Math.ceil(Math.abs(sweep) / (6 * DEG)));
//     for (let k = 0; k <= n; k++) {
//       const ang = a0 + (sweep * k) / n;
//       out.push({ x: cx + Math.cos(ang) * rEff, y: cy + Math.sin(ang) * rEff });
//     }
//   }
//   out.push(pts[pts.length - 1]);
//   return out;
// }

// /** 일정한 간격(px)으로 다시 찍은 점들 (검증용) */
// export function resamplePolyline(pts: Point[], spacing: number): Point[] {
//   if (pts.length < 2) return pts.slice();
//   const cum: number[] = [0];
//   for (let i = 1; i < pts.length; i++) {
//     cum.push(
//       cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y),
//     );
//   }
//   const total = cum[cum.length - 1];
//   const n = Math.max(1, Math.ceil(total / spacing));
//   const out: Point[] = [];
//   let seg = 0;
//   for (let k = 0; k <= n; k++) {
//     const s = (total * k) / n;
//     while (seg < pts.length - 2 && cum[seg + 1] < s) seg++;
//     const len = cum[seg + 1] - cum[seg];
//     const u = len > 1e-9 ? (s - cum[seg]) / len : 0;
//     out.push({
//       x: pts[seg].x + (pts[seg + 1].x - pts[seg].x) * u,
//       y: pts[seg].y + (pts[seg + 1].y - pts[seg].y) * u,
//     });
//   }
//   return out;
// }

// /** 경로에서 가장 급한 커브의 반지름(px). 작을수록 급커브. 직선이면 Infinity */
// export function minTurnRadius(pts: Point[]): number {
//   const r = resamplePolyline(pts, 5);
//   const m = 4;
//   let best = Infinity;
//   for (let i = m; i < r.length - m; i++) {
//     const a = r[i - m];
//     const b = r[i];
//     const c = r[i + m];
//     const cr = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
//     if (cr < 1e-9) continue;
//     const ab = Math.hypot(b.x - a.x, b.y - a.y);
//     const bc = Math.hypot(c.x - b.x, c.y - b.y);
//     const ca = Math.hypot(a.x - c.x, a.y - c.y);
//     best = Math.min(best, (ab * bc * ca) / (2 * cr));
//   }
//   return best;
// }

// /**
//  * 경로를 따라 minSeparation 이상 떨어진 두 지점 사이의 최소 직선거리(px).
//  * 이 값이 작으면 서로 다른 구간의 통로가 맞닿아 지름길이 생긴다.
//  */
// export function minShortcutGap(pts: Point[], minSeparation: number): number {
//   const step = 6;
//   const r = resamplePolyline(pts, step);
//   const total = (r.length - 1) * step; // 근사
//   const skip = Math.ceil(minSeparation / (total / Math.max(1, r.length - 1)));
//   let best = Infinity;
//   for (let i = 0; i < r.length; i++) {
//     for (let j = i + skip; j < r.length; j++) {
//       const d = Math.hypot(r[i].x - r[j].x, r[i].y - r[j].y);
//       if (d < best) best = d;
//     }
//   }
//   return best;
// }

// /** 정규화된 경로 → px 로 바꾸고 코너를 둥글게 깎은 중심선 */
// export function buildCenterline(
//   pointsPx: Point[],
//   cornerRadius: number,
// ): Point[] {
//   return filletPolyline(pointsPx, cornerRadius);
// }

// /** 라운드 데이터 + 벽 설정 → 렌더링/충돌에 쓰는 벽 데이터 (라운드 시작 때 한 번만 호출) */
// export function buildWallGeometry(
//   round: GeneratedRound,
//   walls: WallSettings,
//   ballRadius: number,
//   boardW: number,
//   boardH: number,
// ): WallGeometry {
//   if (!walls.hasWalls || round.pathPoints.length < 2) return EMPTY;

//   const toPx = (p: { x: number; y: number }) => ({
//     x: p.x * boardW,
//     y: p.y * boardH,
//   });

//   // 메인 경로 + (BRANCHED) 추가 분기 통로를 모두 중심선으로 만든다.
//   // 충돌(segs)과 렌더링(pathD)이 동일한 기하에서 파생되도록 한다.
//   const polylinesPx: Point[][] = [
//     buildCenterline(round.pathPoints.map(toPx), walls.cornerRadius),
//   ];
//   if (round.extraPathPoints) {
//     for (const branch of round.extraPathPoints) {
//       if (branch.length >= 2) {
//         polylinesPx.push(buildCenterline(branch.map(toPx), walls.cornerRadius));
//       }
//     }
//   }

//   const segs: number[] = [];
//   const pathParts: string[] = [];
//   for (const line of polylinesPx) {
//     for (let i = 0; i < line.length - 1; i++) {
//       const a = line[i];
//       const b = line[i + 1];
//       if (Math.hypot(b.x - a.x, b.y - a.y) < 1e-6) continue;
//       segs.push(a.x, a.y, b.x, b.y);
//     }
//     if (line.length > 0) {
//       pathParts.push(
//         line
//           .map(
//             (p, i) =>
//               `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`,
//           )
//           .join(" "),
//       );
//     }
//   }

//   const main = polylinesPx[0];
//   // verifyBoardGeometry 등에서 메인 중심선을 쓰므로 합친 점열을 보관
//   const allCenterline = polylinesPx.flat();

//   return {
//     hasWalls: true,
//     boardWidth: boardW,
//     boardHeight: boardH,
//     start: main[0],
//     goal: main[main.length - 1],
//     centerline: allCenterline,
//     segs,
//     segCount: segs.length / 4,
//     corridorWidth: walls.corridorWidth,
//     wallThickness: walls.wallThickness,
//     outerWidth: walls.corridorWidth + 2 * walls.wallThickness,
//     ballRadius,
//     reach: Math.max(0, walls.corridorWidth / 2 - ballRadius),
//     pathD: pathParts.join(" "),
//   };
// }

// /**
//  * 점이 "보이는 통로" 안인지 (반지름 extra 만큼 여유를 두고). 렌더링과 같은 기준이다.
//  * 구슬이 갈 수 있는 곳은 extra = ballRadius 일 때의 이 영역과 정확히 같다.
//  */
// export function isInCorridor(
//   g: WallGeometry,
//   x: number,
//   y: number,
//   extra = 0,
// ): boolean {
//   if (!g.hasWalls) return true;
//   if (x < 0 || y < 0 || x > g.boardWidth || y > g.boardHeight) return false;
//   return (
//     nearestOnCenterline(g.segs, g.segCount, x, y).d <=
//     g.corridorWidth / 2 - extra
//   );
// }

// /**
//  * 보드 구조 검사 (지침서 5단계). 문제가 있으면 설명 문자열 목록, 없으면 빈 배열.
//  *  - 통로가 보드 안에 있고, 테두리와 최소 wallThickness 만큼 벽이 남는가 (= 테두리와 연결되지 않음)
//  *  - 출발지/목적지(통로 양 끝)가 보드 안쪽에 있는가
//  *  - 구슬이 지나갈 폭(reach > 0)이 있는가
//  *  - 다른 구간의 통로가 서로 너무 가깝지 않은가 (벽 한 겹 이상 유지 = 지름길 없음)
//  */
// export function verifyBoardGeometry(g: WallGeometry): string[] {
//   if (!g.hasWalls) return [];
//   const issues: string[] = [];
//   const half = g.corridorWidth / 2;
//   const need = half + g.wallThickness - 0.5; // 통로 끝(반원)까지 포함해 테두리에서 떨어져야 하는 거리
//   for (const p of g.centerline) {
//     const edge = Math.min(p.x, p.y, g.boardWidth - p.x, g.boardHeight - p.y);
//     if (edge < need) {
//       issues.push(
//         `통로가 보드 테두리에 너무 가까움 (남는 벽 ${(edge - half).toFixed(1)}px < ${g.wallThickness}px)`,
//       );
//       break;
//     }
//   }
//   if (g.reach <= 0) issues.push("통로가 쇠구슬보다 좁음");
//   // BRANCHED 처럼 여러 폴리라인을 flat 한 centerline 은 갈림길에서 점 거리가 0이 되어
//   // 잘못된 "지름길" 경고가 난다. pathD 에 서브패스(M)가 2개 이상이면 분기 미로로 보고 스킵.
//   // (단일 경로 Level 1~7 은 기존과 동일하게 검사)
//   const subpathCount = (g.pathD.match(/\bM/g) || []).length;
//   if (subpathCount <= 1) {
//     const gap = minShortcutGap(
//       g.centerline,
//       Math.PI * (g.corridorWidth + g.wallThickness),
//     );
//     if (gap < g.corridorWidth + g.wallThickness - 0.5) {
//       issues.push("다른 구간의 통로가 서로 너무 가까움");
//     }
//   }
//   return issues;
// }

// // ───────────────────────────────────────────────────────────────
// // 막대 장애물 (Level 13). 원형 반지름 하나로 판정하지 않고, 길이/두께/고정 방향으로 막대 전체를 검사한다.
// //
// // 막대 = 중앙 자석 좌석(cx, cy)에서 방향 (dirX, dirY)로 양쪽으로 뻗은 둥근 막대(스타디움).
// //   중심축 선분 = 좌석 ± dir × coreHalf   (coreHalf = (길이 - 두께) / 2)
// //   막대 영역   = 중심축 선분에서 halfThickness 이내
// // 막대 전체가 통로 안 ⇔ 중심축 선분의 모든 점이 "통로 중심선에서 wallReach(= 통로 반폭 - 막대 반두께) 이내".
// // (쇠구슬이 쓰는 reach = 통로 반폭 - 구슬 반지름 과는 별개의 값이다. 서로 섞어 쓰지 않는다.)
// // ───────────────────────────────────────────────────────────────

// export interface BarSpec {
//   /** 막대 전체 길이 / 두께 (px) */
//   length: number;
//   thickness: number;
//   halfLength: number;
//   halfThickness: number;
//   /** 중심축 선분의 반길이 = (길이 - 두께) / 2 */
//   coreHalf: number;
//   /** 중심축이 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - halfThickness */
//   wallReach: number;
//   /** 두께가 통로보다 작고 길이가 두께보다 긴가 */
//   passable: boolean;
// }

// /** 통로 폭과 비율에서 막대 크기를 정한다. 두께는 통로를 지나갈 여유(minReach)가 남도록 제한한다. */
// export function computeBarSpec(
//   corridorWidth: number,
//   lengthRatio: number,
//   thicknessRatio: number,
//   minReach: number,
// ): BarSpec {
//   const half = corridorWidth / 2;
//   const thickness = Math.min(
//     corridorWidth * thicknessRatio,
//     2 * (half - minReach),
//   );
//   const length = Math.max(corridorWidth * lengthRatio, thickness * 1.5);
//   const halfThickness = thickness / 2;
//   return {
//     length,
//     thickness,
//     halfLength: length / 2,
//     halfThickness,
//     coreHalf: (length - thickness) / 2,
//     wallReach: half - halfThickness,
//     passable: thickness > 0 && half - halfThickness > 0 && length > thickness,
//   };
// }

// /** 막대 중심축의 양 끝점 (좌석 ± 방향 × coreHalf) */
// export function barCoreEnds(
//   cx: number,
//   cy: number,
//   dirX: number,
//   dirY: number,
//   spec: BarSpec,
// ) {
//   return {
//     ax: cx - dirX * spec.coreHalf,
//     ay: cy - dirY * spec.coreHalf,
//     bx: cx + dirX * spec.coreHalf,
//     by: cy + dirY * spec.coreHalf,
//   };
// }

// /** 막대 전체(몸체 + 양 끝)가 보드 안이고 통로 안인가 */
// export function isBarInCorridor(
//   g: WallGeometry,
//   cx: number,
//   cy: number,
//   dirX: number,
//   dirY: number,
//   spec: BarSpec,
// ): boolean {
//   const ex = Math.abs(dirX) * spec.coreHalf + spec.halfThickness;
//   const ey = Math.abs(dirY) * spec.coreHalf + spec.halfThickness;
//   if (
//     cx - ex < 0 ||
//     cy - ey < 0 ||
//     cx + ex > g.boardWidth ||
//     cy + ey > g.boardHeight
//   )
//     return false;
//   if (!g.hasWalls) return true;
//   const e = barCoreEnds(cx, cy, dirX, dirY, spec);
//   return segmentInsideCorridor(
//     g.segs,
//     g.segCount,
//     spec.wallReach,
//     e.ax,
//     e.ay,
//     e.bx,
//     e.by,
//   );
// }

// function distPointToSegment(
//   px: number,
//   py: number,
//   ax: number,
//   ay: number,
//   bx: number,
//   by: number,
// ): number {
//   const ex = bx - ax;
//   const ey = by - ay;
//   const l2 = ex * ex + ey * ey;
//   let u = l2 > 0 ? ((px - ax) * ex + (py - ay) * ey) / l2 : 0;
//   u = u < 0 ? 0 : u > 1 ? 1 : u;
//   return Math.hypot(px - (ax + ex * u), py - (ay + ey * u));
// }

// export interface BarPlacement {
//   /** 좌석(막대 중심) 위치. 보드 px */
//   x: number;
//   y: number;
//   /** 고정 방향 단위벡터 (가로 (1,0) / 세로 (0,1)) */
//   dirX: number;
//   dirY: number;
// }

// /**
//  * 막대의 시작 위치와 방향. 라운드가 시작될 때 한 번 정하고, 막대는 그 방향을 끝까지 유지한다.
//  *  - 후보 = 미로의 곧은 통로(가로/세로)마다 그 통로 방향으로 놓은 막대
//  *  - 막대 전체(몸체+양 끝)가 통로 안이고 보드 안일 것 (isBarInCorridor)
//  *  - 쇠구슬 시작점/목적지와 충분히 떨어져 있을 것 (막대 몸체까지의 거리 기준)
//  *  - 정답(최단) 경로 밖의 통로를 먼저 쓴다 → 처음부터 길을 막고 있지 않다
//  *  - 같은 라운드(seed)에서는 항상 같은 결과, 라운드마다 다른 자리
//  * 조건에 맞는 후보가 하나도 없으면 null (호출한 쪽이 라운드 배치 실패로 처리한다).
//  */
// export function chooseBarStart(
//   round: GeneratedRound,
//   g: WallGeometry,
//   ballStart: Point,
//   goal: Point,
//   ballRadius: number,
//   spec: BarSpec,
// ): BarPlacement | null {
//   if (!spec.passable) return null;
//   const toPx = (p: Point): Point => ({
//     x: p.x * g.boardWidth,
//     y: p.y * g.boardHeight,
//   });
//   const farFromBall = (spec.halfThickness + ballRadius) * 2.2;
//   const farFromGoal = (spec.halfThickness + ballRadius) * 1.6;

//   const cands: BarPlacement[] = [];
//   const collect = (line: Point[], list: BarPlacement[]) => {
//     for (let i = 0; i < line.length - 1; i++) {
//       const a = toPx(line[i]);
//       const b = toPx(line[i + 1]);
//       const len = Math.hypot(b.x - a.x, b.y - a.y);
//       if (len < spec.coreHalf * 2) continue; // 막대 중심축이 이 통로 안에 다 들어가야 한다
//       const ux = (b.x - a.x) / len;
//       const uy = (b.y - a.y) / len;
//       // 가로/세로 통로만 쓴다 (막대 방향은 가로 또는 세로)
//       let dirX = 0;
//       let dirY = 0;
//       if (Math.abs(uy) < 1e-6) dirX = 1;
//       else if (Math.abs(ux) < 1e-6) dirY = 1;
//       else continue;
//       // 통로 안에서 막대가 놓일 수 있는 범위 중 시드로 한 곳 (아래 정렬 단계에서 고른다)
//       const s0 = spec.coreHalf;
//       const s1 = len - spec.coreHalf;
//       const frac =
//         0.25 +
//         0.5 *
//           (((Math.imul(round.seed ^ ((i + 1) * 40503), 2654435761) >>> 0) %
//             1000) /
//             1000);
//       const s = s0 + (s1 - s0) * frac;
//       list.push({ x: a.x + ux * s, y: a.y + uy * s, dirX, dirY });
//     }
//   };
//   const side: BarPlacement[] = [];
//   const main: BarPlacement[] = [];
//   for (const line of round.extraPathPoints ?? []) collect(line, side);
//   collect(round.pathPoints, main);

//   const valid = (c: BarPlacement) => {
//     if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) return false;
//     const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
//     if (
//       distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
//       farFromBall
//     )
//       return false;
//     if (
//       distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) < farFromGoal
//     )
//       return false;
//     return true;
//   };

//   const pick = (list: BarPlacement[]): BarPlacement | null => {
//     const good = list.filter(valid);
//     if (good.length === 0) return null;
//     const h = Math.imul(round.seed ^ 0x5bd1e995, 2654435761) >>> 0;
//     return good[h % good.length];
//   };
//   return pick(side) ?? pick(main);
// }

// // ───────────────────────────────────────────────────────────────
// // Level 14: 막대 2개 배치. 막대 1은 Level 13 과 같은 chooseBarStart 를 그대로 쓰고,
// // 막대 2는 독립적으로(다른 시드 값으로) 방향과 위치를 뽑은 뒤 겹침 검사를 통과할 때까지 재추첨한다.
// // ───────────────────────────────────────────────────────────────

// /** 두 선분 (a-b), (c-d) 사이의 최단 거리. 교차하면 0 (배치 검사용) */
// function distSegmentToSegment(
//   ax: number,
//   ay: number,
//   bx: number,
//   by: number,
//   cx: number,
//   cy: number,
//   dx: number,
//   dy: number,
// ): number {
//   const r1x = bx - ax;
//   const r1y = by - ay;
//   const r2x = dx - cx;
//   const r2y = dy - cy;
//   const den = r1x * r2y - r1y * r2x;
//   if (Math.abs(den) > 1e-9) {
//     const t = ((cx - ax) * r2y - (cy - ay) * r2x) / den;
//     const u = ((cx - ax) * r1y - (cy - ay) * r1x) / den;
//     if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return 0;
//   }
//   return Math.min(
//     distPointToSegment(ax, ay, cx, cy, dx, dy),
//     distPointToSegment(bx, by, cx, cy, dx, dy),
//     distPointToSegment(cx, cy, ax, ay, bx, by),
//     distPointToSegment(dx, dy, ax, ay, bx, by),
//   );
// }

// /** 두 막대가 겹치지 않고 (두께 합 + 쇠구슬 반지름) 이상 떨어져 있는가. 시작부터 서로 끼어 있는 배치를 막는다 */
// export function barsClear(
//   a: BarPlacement,
//   b: BarPlacement,
//   spec: BarSpec,
//   ballRadius: number,
// ): boolean {
//   const ea = barCoreEnds(a.x, a.y, a.dirX, a.dirY, spec);
//   const eb = barCoreEnds(b.x, b.y, b.dirX, b.dirY, spec);
//   const d = distSegmentToSegment(
//     ea.ax,
//     ea.ay,
//     ea.bx,
//     ea.by,
//     eb.ax,
//     eb.ay,
//     eb.bx,
//     eb.by,
//   );
//   return d >= spec.halfThickness * 2 + ballRadius;
// }

// /**
//  * 막대 후보 전체(조건을 만족하는 것만). 통로마다 여러 위치를 시드로 뽑는다. 가로/세로 통로가 섞여 있어서
//  * 방향 조합(가로+가로, 가로+세로, 세로+가로, 세로+세로)이 모두 나올 수 있다.
//  * salt 가 다르면 같은 라운드에서도 다른 후보 순서가 나온다 → 막대 2를 막대 1과 독립적으로 뽑는다.
//  */
// function listBarCandidates(
//   round: GeneratedRound,
//   g: WallGeometry,
//   ballStart: Point,
//   goal: Point,
//   ballRadius: number,
//   spec: BarSpec,
//   salt: number,
// ): BarPlacement[] {
//   const toPx = (p: Point): Point => ({
//     x: p.x * g.boardWidth,
//     y: p.y * g.boardHeight,
//   });
//   const farFromBall = (spec.halfThickness + ballRadius) * 2.2;
//   const farFromGoal = (spec.halfThickness + ballRadius) * 1.6;
//   const PER_LINE = 5;

//   const raw: { c: BarPlacement; key: number }[] = [];
//   const collect = (lines: Point[][], side: boolean) => {
//     lines.forEach((line, li) => {
//       for (let i = 0; i < line.length - 1; i++) {
//         const a = toPx(line[i]);
//         const b = toPx(line[i + 1]);
//         const len = Math.hypot(b.x - a.x, b.y - a.y);
//         if (len < spec.coreHalf * 2) continue;
//         const ux = (b.x - a.x) / len;
//         const uy = (b.y - a.y) / len;
//         let dirX = 0;
//         let dirY = 0;
//         if (Math.abs(uy) < 1e-6) dirX = 1;
//         else if (Math.abs(ux) < 1e-6) dirY = 1;
//         else continue;
//         const s0 = spec.coreHalf;
//         const s1 = len - spec.coreHalf;
//         for (let k = 0; k < PER_LINE; k++) {
//           const h =
//             Math.imul(
//               round.seed ^
//                 Math.imul(salt + 1, 0x9e3779b1) ^
//                 ((li * 131 + i * 17 + k * 7 + 1) * 40503),
//               2654435761,
//             ) >>> 0;
//           const frac = (h % 1000) / 1000;
//           const s = s0 + (s1 - s0) * frac;
//           const key = Math.imul(h ^ 0x85ebca6b, 2246822519) >>> 0;
//           raw.push({
//             c: { x: a.x + ux * s, y: a.y + uy * s, dirX, dirY },
//             // 정답 경로 밖(갈래) 후보를 앞으로: 키의 최상위 비트로 구분
//             key: (side ? 0 : 0x80000000) + (key >>> 1),
//           });
//         }
//       }
//     });
//   };
//   collect(round.extraPathPoints ?? [], true);
//   collect([round.pathPoints], false);
//   raw.sort((p, q) => p.key - q.key);

//   return raw
//     .map((r) => r.c)
//     .filter((c) => {
//       if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) return false;
//       const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
//       if (
//         distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
//         farFromBall
//       )
//         return false;
//       if (
//         distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) < farFromGoal
//       )
//         return false;
//       return true;
//     });
// }

// /**
//  * Level 14: 막대 2개의 시작 위치와 방향.
//  *  1) 막대 1 = Level 13 과 같은 chooseBarStart 결과 (전체 형상 검증 포함)
//  *  2) 막대 2 = 독립적으로 뽑은 후보 중 막대 1과 겹치지 않는 첫 번째 (전체 형상 검증 포함)
//  *  3) 둘 다 쇠구슬 시작점/목적지와 떨어져 있고 서로 겹치지 않아야 확정
//  *  4) 막대 2 후보가 없으면 막대 1도 다른 후보로 바꿔 가며 재시도한다 (최대 maxTries 번의 막대 1 후보)
//  * 결정적이다 (같은 시드 → 같은 결과). 끝내 못 찾으면 null → 호출한 쪽이 미로를 다시 뽑는다.
//  */
// export function chooseTwoBarStarts(
//   round: GeneratedRound,
//   g: WallGeometry,
//   ballStart: Point,
//   goal: Point,
//   ballRadius: number,
//   spec: BarSpec,
//   maxTries = 12,
// ): [BarPlacement, BarPlacement] | null {
//   if (!spec.passable) return null;
//   const first = chooseBarStart(round, g, ballStart, goal, ballRadius, spec);
//   const pool2 = listBarCandidates(
//     round,
//     g,
//     ballStart,
//     goal,
//     ballRadius,
//     spec,
//     2,
//   );

//   const findSecond = (bar1: BarPlacement) =>
//     pool2.find((c) => barsClear(bar1, c, spec, ballRadius)) ?? null;

//   if (first) {
//     const second = findSecond(first);
//     if (second) return [first, second];
//   }
//   // 대체 배치: 막대 1을 다른 후보로 바꿔서 다시 시도
//   const alt1 = listBarCandidates(
//     round,
//     g,
//     ballStart,
//     goal,
//     ballRadius,
//     spec,
//     1,
//   );
//   for (let i = 0; i < Math.min(maxTries, alt1.length); i++) {
//     const second = findSecond(alt1[i]);
//     if (second) return [alt1[i], second];
//   }
//   return null;
// }

// // ───────────────────────────────────────────────────────────────
// // Level 15: 막대 A(출발점 근처) / 막대 B(목적지 근처) 배치.
// // 막대를 반드시 치워야 하는 레벨이 아니므로, 확정하기 전에 다음 세 가지를 쇠구슬이 갈 수 있는 길 기준으로 직접 확인한다.
// //   1) 막대 둘이 모두 놓여 있어도 목적지에 갈 수 있다 (막대 없는 다른 갈래로 우회)
// //   2) 막대 하나만으로도 가장 짧은 길이 막혀서 길이 실제로 길어진다 (막대가 "실질적인 영향"을 준다)
// //   3) 각 막대는 자기 축을 따라 밀어서 길을 열 수 있다 (옮겨서 가는 길이 실제로 있다)
// // 쇠구슬이 갈 수 있는 곳 = 통로 중심선에서 reach(통로 반폭 - 쇠구슬 반지름) 이내이고 막대 몸체 밖인 곳.
// // ───────────────────────────────────────────────────────────────

// const BALL_GRID_STEP = 3;

// interface BallGrid {
//   cols: number;
//   rows: number;
//   step: number;
//   /** 1 = 막대가 없을 때 쇠구슬 중심이 있을 수 있는 칸 */
//   free: Uint8Array;
// }

// function buildBallGrid(g: WallGeometry): BallGrid {
//   const step = BALL_GRID_STEP;
//   const cols = Math.floor(g.boardWidth / step) + 1;
//   const rows = Math.floor(g.boardHeight / step) + 1;
//   const free = new Uint8Array(cols * rows);
//   for (let r = 0; r < rows; r++) {
//     for (let c = 0; c < cols; c++) {
//       const x = c * step;
//       const y = r * step;
//       if (nearestOnCenterline(g.segs, g.segCount, x, y).d <= g.reach)
//         free[r * cols + c] = 1;
//     }
//   }
//   return { cols, rows, step, free };
// }

// /** 막대들(중심축 선분 + 반두께 + 쇠구슬 반지름)에 막힌 칸을 뺀 칸 지도 */
// function blockedByBars(
//   grid: BallGrid,
//   bars: { x: number; y: number; dirX: number; dirY: number }[],
//   spec: BarSpec,
//   ballRadius: number,
// ): Uint8Array {
//   const open = grid.free.slice();
//   const need = spec.halfThickness + ballRadius;
//   for (const b of bars) {
//     const e = barCoreEnds(b.x, b.y, b.dirX, b.dirY, spec);
//     const c0 = Math.max(
//       0,
//       Math.floor((Math.min(e.ax, e.bx) - need) / grid.step),
//     );
//     const c1 = Math.min(
//       grid.cols - 1,
//       Math.ceil((Math.max(e.ax, e.bx) + need) / grid.step),
//     );
//     const r0 = Math.max(
//       0,
//       Math.floor((Math.min(e.ay, e.by) - need) / grid.step),
//     );
//     const r1 = Math.min(
//       grid.rows - 1,
//       Math.ceil((Math.max(e.ay, e.by) + need) / grid.step),
//     );
//     for (let r = r0; r <= r1; r++) {
//       for (let c = c0; c <= c1; c++) {
//         if (
//           distPointToSegment(
//             c * grid.step,
//             r * grid.step,
//             e.ax,
//             e.ay,
//             e.bx,
//             e.by,
//           ) < need
//         )
//           open[r * grid.cols + c] = 0;
//       }
//     }
//   }
//   return open;
// }

// /** 출발 칸에서 목적지 칸까지의 최소 칸 수 (4방향). 못 가면 -1 */
// function gridDistance(
//   grid: BallGrid,
//   open: Uint8Array,
//   from: Point,
//   to: Point,
// ): number {
//   const { cols, rows, step } = grid;
//   const sc = Math.round(from.x / step);
//   const sr = Math.round(from.y / step);
//   const tc = Math.round(to.x / step);
//   const tr = Math.round(to.y / step);
//   const s = sr * cols + sc;
//   const t = tr * cols + tc;
//   if (!open[s] || !open[t]) return -1;
//   const dist = new Int32Array(cols * rows).fill(-1);
//   const queue = new Int32Array(cols * rows);
//   let qh = 0;
//   let qt = 0;
//   queue[qt++] = s;
//   dist[s] = 0;
//   while (qh < qt) {
//     const cur = queue[qh++];
//     if (cur === t) return dist[cur];
//     const c = cur % cols;
//     const r = (cur - c) / cols;
//     if (c > 0 && open[cur - 1] && dist[cur - 1] < 0) {
//       dist[cur - 1] = dist[cur] + 1;
//       queue[qt++] = cur - 1;
//     }
//     if (c < cols - 1 && open[cur + 1] && dist[cur + 1] < 0) {
//       dist[cur + 1] = dist[cur] + 1;
//       queue[qt++] = cur + 1;
//     }
//     if (r > 0 && open[cur - cols] && dist[cur - cols] < 0) {
//       dist[cur - cols] = dist[cur] + 1;
//       queue[qt++] = cur - cols;
//     }
//     if (r < rows - 1 && open[cur + cols] && dist[cur + cols] < 0) {
//       dist[cur + cols] = dist[cur] + 1;
//       queue[qt++] = cur + cols;
//     }
//   }
//   return -1;
// }

// /** 막대가 자기 축을 따라 밀려서 갈 수 있는 위치들 (시작 위치에서 이어진 구간만, 다른 막대는 없는 것으로 본다) */
// function slidePositions(
//   g: WallGeometry,
//   bar: BarPlacement,
//   spec: BarSpec,
//   stride: number,
// ): BarPlacement[] {
//   const out: BarPlacement[] = [bar];
//   for (const sign of [1, -1]) {
//     for (let k = 1; k < 400; k++) {
//       const p: BarPlacement = {
//         x: bar.x + bar.dirX * sign * k * BALL_GRID_STEP,
//         y: bar.y + bar.dirY * sign * k * BALL_GRID_STEP,
//         dirX: bar.dirX,
//         dirY: bar.dirY,
//       };
//       if (!isBarInCorridor(g, p.x, p.y, p.dirX, p.dirY, spec)) break;
//       if (k % stride === 0) out.push(p);
//     }
//   }
//   return out;
// }

// /**
//  * Level 15 막대 배치: [막대 A(출발점 근처), 막대 B(목적지 근처)]. 못 찾으면 null (호출한 쪽이 미로를 다시 뽑는다).
//  * 후보 = 가장 짧은 경로(round.pathPoints, 출발 → 목적지)의 곧은 구간 위. 가로/세로 방향은 그 구간이 정한다.
//  * 결정적이다 (같은 라운드 → 같은 결과).
//  */
// export function chooseNearEndBars(
//   round: GeneratedRound,
//   g: WallGeometry,
//   ballStart: Point,
//   goal: Point,
//   ballRadius: number,
//   spec: BarSpec,
// ): [BarPlacement, BarPlacement] | null {
//   if (!spec.passable || !g.hasWalls) return null;
//   const toPx = (p: Point): Point => ({
//     x: p.x * g.boardWidth,
//     y: p.y * g.boardHeight,
//   });
//   const pts = round.pathPoints.map(toPx);
//   const cum: number[] = [0];
//   for (let i = 1; i < pts.length; i++)
//     cum.push(
//       cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y),
//     );
//   const total = cum[cum.length - 1];

//   const farFromBall = (spec.halfThickness + ballRadius) * 1.35;
//   const farFromGoal = (spec.halfThickness + ballRadius) * 1.35;
//   const NEAR_MAX = g.corridorWidth * 8; // "가까이" = 출발점/목적지에서 경로를 따라 통로 폭의 8배 이내
//   const STRIDE = 8;

//   interface Cand {
//     c: BarPlacement;
//     d: number; // 출발점(A) 또는 목적지(B)에서 경로를 따라간 거리
//   }
//   const gather = (fromGoal: boolean): Cand[] => {
//     const list: Cand[] = [];
//     for (let i = 0; i < pts.length - 1; i++) {
//       const a = pts[i];
//       const b = pts[i + 1];
//       const len = cum[i + 1] - cum[i];
//       if (len < spec.coreHalf * 2) continue;
//       const ux = (b.x - a.x) / len;
//       const uy = (b.y - a.y) / len;
//       let dirX = 0;
//       let dirY = 0;
//       if (Math.abs(uy) < 1e-6) dirX = 1;
//       else if (Math.abs(ux) < 1e-6) dirY = 1;
//       else continue;
//       // 구간 끝 너머(통로가 곧게 이어지는 곳)까지 후보를 넓힌다: 갈림길 위에 걸쳐 앉은 막대도 후보가 된다
//       // (통로 안에 완전히 들어가는 자리만 아래 isBarInCorridor 에서 살아남는다)
//       const ext = g.corridorWidth * 1.2;
//       for (let s = -ext; s <= len + ext + 1e-6; s += STRIDE) {
//         const c: BarPlacement = {
//           x: a.x + ux * s,
//           y: a.y + uy * s,
//           dirX,
//           dirY,
//         };
//         const along = cum[i] + Math.min(Math.max(s, 0), len);
//         const d = fromGoal ? total - along : along;
//         if (d > NEAR_MAX) continue;
//         if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) continue;
//         const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
//         if (
//           distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
//           farFromBall
//         )
//           continue;
//         if (
//           distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) <
//           farFromGoal
//         )
//           continue;
//         list.push({ c, d });
//       }
//     }
//     // 가까운 것부터. 같은 라운드에서는 항상 같은 순서 (시드로 약간 흔들어 라운드마다 자리가 달라지게)
//     const jit = (k: number) =>
//       ((Math.imul(
//         round.seed ^ Math.imul(k + 1, 0x9e3779b1) ^ (fromGoal ? 7 : 3),
//         2654435761,
//       ) >>>
//         0) %
//         1000) /
//       1000;
//     return list
//       .map((x, k) => ({ x, key: x.d + jit(k) * g.corridorWidth * 1.5 }))
//       .sort((p, q) => p.key - q.key)
//       .map((p) => p.x);
//   };
//   const candA = gather(false).slice(0, 80);
//   const candB = gather(true).slice(0, 80);
//   if (candA.length === 0 || candB.length === 0) return null;

//   const grid = buildBallGrid(g);
//   const noBars = blockedByBars(grid, [], spec, ballRadius);
//   const base = gridDistance(grid, noBars, ballStart, goal);
//   if (base < 0) return null;

//   // "정답 경로(가장 짧은 길)만" 지도: 두 갈래 길은 길이가 비슷할 수 있어서, 막대의 영향은
//   // "막대가 정답 경로를 실제로 막는가"로 본다 (우회로가 더 길어지는지로 보지 않는다).
//   const mainSegs: number[] = [];
//   for (let i = 1; i < pts.length; i++)
//     mainSegs.push(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y);
//   const mainCount = mainSegs.length / 4;
//   const mainFree = grid.free.slice();
//   for (let r = 0; r < grid.rows; r++) {
//     for (let c = 0; c < grid.cols; c++) {
//       const k = r * grid.cols + c;
//       if (
//         mainFree[k] &&
//         nearestOnCenterline(mainSegs, mainCount, c * grid.step, r * grid.step)
//           .d > g.reach
//       )
//         mainFree[k] = 0;
//     }
//   }
//   const mainGrid: BallGrid = { ...grid, free: mainFree };
//   if (gridDistance(mainGrid, mainFree, ballStart, goal) < 0) return null;
//   const mainWith = (bars: BarPlacement[]) =>
//     gridDistance(
//       mainGrid,
//       blockedByBars(mainGrid, bars, spec, ballRadius),
//       ballStart,
//       goal,
//     );

//   /**
//    * 막대 하나만 놓았을 때:
//    *  - 영향: 정답 경로가 막힌다 (막대 없이는 열려 있다)
//    *  - 우회: 그래도 다른 갈래로 목적지에 갈 수 있다
//    *  - 이동: 막대를 자기 축으로 밀면 정답 경로가 다시 열리는 자리가 있다
//    */
//   const works = (c: BarPlacement, needOpen: boolean): boolean => {
//     if (mainWith([c]) >= 0) return false;
//     if (
//       gridDistance(
//         grid,
//         blockedByBars(grid, [c], spec, ballRadius),
//         ballStart,
//         goal,
//       ) < 0
//     )
//       return false;
//     if (!needOpen) return true;
//     for (const p of slidePositions(g, c, spec, 5)) {
//       if (mainWith([p]) >= 0) return true;
//     }
//     return false;
//   };
//   // 1차: 모든 조건 (영향 + 우회 + 옮겨서 열림). 그런 자리가 없는 미로는 2차로 "옮겨서 열림"만 뺀다
//   // (미로 모양을 Level 14 와 똑같이 지키는 것이 우선이라, 미로를 바꾸기 전에 막대 조건을 한 단계 낮춘다).
//   for (const needOpen of [true, false]) {
//     const okA = candA.filter((x) => works(x.c, needOpen));
//     const okB = candB.filter((x) => works(x.c, needOpen));
//     for (const a of okA) {
//       for (const b of okB) {
//         if (!barsClear(a.c, b.c, spec, ballRadius)) continue;
//         // 둘 다 놓여 있어도 우회해서 갈 수 있어야 한다
//         const both = gridDistance(
//           grid,
//           blockedByBars(grid, [a.c, b.c], spec, ballRadius),
//           ballStart,
//           goal,
//         );
//         if (both < 0) continue;
//         return [a.c, b.c];
//       }
//     }
//   }
//   return null;
// }

import type { GeneratedRound, Point, WallSettings } from "../levels/levelTypes";
import { nearestOnCenterline, segmentInsideCorridor } from "./wallCollision";

/**
 * 중심선(Centerline) → 통로(Corridor) → 벽(Wall) 변환.
 *
 * 게임판 = 정사각형 전체가 벽. 거기서 통로만 비워 둔다.
 *     벽 영역 = 보드 전체 − 통로 영역
 *     통로 영역 = 중심선에서 corridorWidth/2 이내인 점들 (끝은 반원으로 닫힘)
 *  - 그리기: 보드 전체 사각형을 벽으로 채우고, 같은 통로 영역(중심선 + 폭)을 mask 로 뚫는다 (PathWall)
 *  - 충돌:   "구슬 중심은 중심선에서 reach(= 통로 반폭 - 구슬 반지름) 이내"만 허용 (wallCollision)
 *  두 가지가 같은 중심선·같은 폭에서 나오기 때문에 보이는 통로와 충돌 영역이 항상 일치한다.
 *  통로 끝은 둥글게 닫혀 있고(반지름 = 통로 반폭) 보드 테두리와는 항상 wallThickness 이상 떨어진다.
 *
 * 모든 좌표는 보드 픽셀 단위다. (정규화 좌표 → px 변환은 buildWallGeometry 에서 한 번만 한다)
 */

const DEG = Math.PI / 180;

export interface WallGeometry {
  hasWalls: boolean;
  /** 보드 크기(px). 벽 영역 = 이 사각형 전체 − 통로 */
  boardWidth: number;
  boardHeight: number;
  /** 통로 양 끝(= 출발지 / 목적지 쪽). 중심선의 첫 점과 끝 점 */
  start: Point;
  goal: Point;
  /** 코너를 둥글게 깎은 최종 중심선 (px) */
  centerline: Point[];
  /** 충돌용 선분 [ax, ay, bx, by, ...] */
  segs: number[];
  segCount: number;
  corridorWidth: number; // 벽 안쪽 면 사이 거리
  wallThickness: number;
  /** 벽 바깥 면까지의 전체 폭 = corridorWidth + 2 * wallThickness */
  outerWidth: number;
  ballRadius: number;
  /** 구슬 중심이 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - ballRadius */
  reach: number;
  /** SVG path 문자열 (렌더링용) */
  pathD: string;
}

const EMPTY: WallGeometry = {
  hasWalls: false,
  boardWidth: 0,
  boardHeight: 0,
  start: { x: 0, y: 0 },
  goal: { x: 0, y: 0 },
  centerline: [],
  segs: [],
  segCount: 0,
  corridorWidth: 0,
  wallThickness: 0,
  outerWidth: 0,
  ballRadius: 0,
  reach: 0,
  pathD: "",
};

function clamp1(v: number) {
  return v < -1 ? -1 : v > 1 ? 1 : v;
}

/** 꺾이는 코너를 반지름 radius 의 원호로 깎는다. 촘촘한 곡선의 점들(거의 일직선)은 건드리지 않는다. */
export function filletPolyline(pts: Point[], radius: number): Point[] {
  if (radius <= 0 || pts.length < 3) return pts.slice();
  const out: Point[] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const P = pts[i];
    const l1 = Math.hypot(pts[i - 1].x - P.x, pts[i - 1].y - P.y);
    const l2 = Math.hypot(pts[i + 1].x - P.x, pts[i + 1].y - P.y);
    if (l1 < 1e-6 || l2 < 1e-6) {
      out.push(P);
      continue;
    }
    const v1x = (pts[i - 1].x - P.x) / l1;
    const v1y = (pts[i - 1].y - P.y) / l1;
    const v2x = (pts[i + 1].x - P.x) / l2;
    const v2y = (pts[i + 1].y - P.y) / l2;
    const phi = Math.acos(clamp1(v1x * v2x + v1y * v2y)); // 코너의 안쪽 각도
    if (phi > Math.PI - 20 * DEG) {
      out.push(P);
      continue;
    }
    const half = phi / 2;
    let t = radius / Math.tan(half); // 코너에서 원호 시작점까지 거리
    const tMax = 0.5 * Math.min(l1, l2); // 이웃한 코너의 원호와 겹치지 않게
    if (t > tMax) t = tMax;
    const rEff = t * Math.tan(half);
    const ax = P.x + v1x * t;
    const ay = P.y + v1y * t;
    const bx = P.x + v2x * t;
    const by = P.y + v2y * t;
    const bisX = v1x + v2x;
    const bisY = v1y + v2y;
    const bl = Math.hypot(bisX, bisY);
    const cx = P.x + (bisX / bl) * (rEff / Math.sin(half));
    const cy = P.y + (bisY / bl) * (rEff / Math.sin(half));
    const a0 = Math.atan2(ay - cy, ax - cx);
    const a1 = Math.atan2(by - cy, bx - cx);
    let sweep = a1 - a0;
    while (sweep > Math.PI) sweep -= 2 * Math.PI;
    while (sweep < -Math.PI) sweep += 2 * Math.PI;
    const n = Math.max(2, Math.ceil(Math.abs(sweep) / (6 * DEG)));
    for (let k = 0; k <= n; k++) {
      const ang = a0 + (sweep * k) / n;
      out.push({ x: cx + Math.cos(ang) * rEff, y: cy + Math.sin(ang) * rEff });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** 일정한 간격(px)으로 다시 찍은 점들 (검증용) */
export function resamplePolyline(pts: Point[], spacing: number): Point[] {
  if (pts.length < 2) return pts.slice();
  const cum: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(
      cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y),
    );
  }
  const total = cum[cum.length - 1];
  const n = Math.max(1, Math.ceil(total / spacing));
  const out: Point[] = [];
  let seg = 0;
  for (let k = 0; k <= n; k++) {
    const s = (total * k) / n;
    while (seg < pts.length - 2 && cum[seg + 1] < s) seg++;
    const len = cum[seg + 1] - cum[seg];
    const u = len > 1e-9 ? (s - cum[seg]) / len : 0;
    out.push({
      x: pts[seg].x + (pts[seg + 1].x - pts[seg].x) * u,
      y: pts[seg].y + (pts[seg + 1].y - pts[seg].y) * u,
    });
  }
  return out;
}

/** 경로에서 가장 급한 커브의 반지름(px). 작을수록 급커브. 직선이면 Infinity */
export function minTurnRadius(pts: Point[]): number {
  const r = resamplePolyline(pts, 5);
  const m = 4;
  let best = Infinity;
  for (let i = m; i < r.length - m; i++) {
    const a = r[i - m];
    const b = r[i];
    const c = r[i + m];
    const cr = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
    if (cr < 1e-9) continue;
    const ab = Math.hypot(b.x - a.x, b.y - a.y);
    const bc = Math.hypot(c.x - b.x, c.y - b.y);
    const ca = Math.hypot(a.x - c.x, a.y - c.y);
    best = Math.min(best, (ab * bc * ca) / (2 * cr));
  }
  return best;
}

/**
 * 경로를 따라 minSeparation 이상 떨어진 두 지점 사이의 최소 직선거리(px).
 * 이 값이 작으면 서로 다른 구간의 통로가 맞닿아 지름길이 생긴다.
 */
export function minShortcutGap(pts: Point[], minSeparation: number): number {
  const step = 6;
  const r = resamplePolyline(pts, step);
  const total = (r.length - 1) * step; // 근사
  const skip = Math.ceil(minSeparation / (total / Math.max(1, r.length - 1)));
  let best = Infinity;
  for (let i = 0; i < r.length; i++) {
    for (let j = i + skip; j < r.length; j++) {
      const d = Math.hypot(r[i].x - r[j].x, r[i].y - r[j].y);
      if (d < best) best = d;
    }
  }
  return best;
}

/** 정규화된 경로 → px 로 바꾸고 코너를 둥글게 깎은 중심선 */
export function buildCenterline(
  pointsPx: Point[],
  cornerRadius: number,
): Point[] {
  return filletPolyline(pointsPx, cornerRadius);
}

/** 라운드 데이터 + 벽 설정 → 렌더링/충돌에 쓰는 벽 데이터 (라운드 시작 때 한 번만 호출) */
export function buildWallGeometry(
  round: GeneratedRound,
  walls: WallSettings,
  ballRadius: number,
  boardW: number,
  boardH: number,
): WallGeometry {
  if (!walls.hasWalls || round.pathPoints.length < 2) return EMPTY;

  const toPx = (p: { x: number; y: number }) => ({
    x: p.x * boardW,
    y: p.y * boardH,
  });

  // 메인 경로 + (BRANCHED) 추가 분기 통로를 모두 중심선으로 만든다.
  // 충돌(segs)과 렌더링(pathD)이 동일한 기하에서 파생되도록 한다.
  const polylinesPx: Point[][] = [
    buildCenterline(round.pathPoints.map(toPx), walls.cornerRadius),
  ];
  if (round.extraPathPoints) {
    for (const branch of round.extraPathPoints) {
      if (branch.length >= 2) {
        polylinesPx.push(buildCenterline(branch.map(toPx), walls.cornerRadius));
      }
    }
  }

  const segs: number[] = [];
  const pathParts: string[] = [];
  for (const line of polylinesPx) {
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i];
      const b = line[i + 1];
      if (Math.hypot(b.x - a.x, b.y - a.y) < 1e-6) continue;
      segs.push(a.x, a.y, b.x, b.y);
    }
    if (line.length > 0) {
      pathParts.push(
        line
          .map(
            (p, i) =>
              `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`,
          )
          .join(" "),
      );
    }
  }

  const main = polylinesPx[0];
  // verifyBoardGeometry 등에서 메인 중심선을 쓰므로 합친 점열을 보관
  const allCenterline = polylinesPx.flat();

  return {
    hasWalls: true,
    boardWidth: boardW,
    boardHeight: boardH,
    start: main[0],
    goal: main[main.length - 1],
    centerline: allCenterline,
    segs,
    segCount: segs.length / 4,
    corridorWidth: walls.corridorWidth,
    wallThickness: walls.wallThickness,
    outerWidth: walls.corridorWidth + 2 * walls.wallThickness,
    ballRadius,
    reach: Math.max(0, walls.corridorWidth / 2 - ballRadius),
    pathD: pathParts.join(" "),
  };
}

/**
 * 점이 "보이는 통로" 안인지 (반지름 extra 만큼 여유를 두고). 렌더링과 같은 기준이다.
 * 구슬이 갈 수 있는 곳은 extra = ballRadius 일 때의 이 영역과 정확히 같다.
 */
export function isInCorridor(
  g: WallGeometry,
  x: number,
  y: number,
  extra = 0,
): boolean {
  if (!g.hasWalls) return true;
  if (x < 0 || y < 0 || x > g.boardWidth || y > g.boardHeight) return false;
  return (
    nearestOnCenterline(g.segs, g.segCount, x, y).d <=
    g.corridorWidth / 2 - extra
  );
}

/**
 * 보드 구조 검사 (지침서 5단계). 문제가 있으면 설명 문자열 목록, 없으면 빈 배열.
 *  - 통로가 보드 안에 있고, 테두리와 최소 wallThickness 만큼 벽이 남는가 (= 테두리와 연결되지 않음)
 *  - 출발지/목적지(통로 양 끝)가 보드 안쪽에 있는가
 *  - 구슬이 지나갈 폭(reach > 0)이 있는가
 *  - 다른 구간의 통로가 서로 너무 가깝지 않은가 (벽 한 겹 이상 유지 = 지름길 없음)
 */
export function verifyBoardGeometry(g: WallGeometry): string[] {
  if (!g.hasWalls) return [];
  const issues: string[] = [];
  const half = g.corridorWidth / 2;
  const need = half + g.wallThickness - 0.5; // 통로 끝(반원)까지 포함해 테두리에서 떨어져야 하는 거리
  for (const p of g.centerline) {
    const edge = Math.min(p.x, p.y, g.boardWidth - p.x, g.boardHeight - p.y);
    if (edge < need) {
      issues.push(
        `통로가 보드 테두리에 너무 가까움 (남는 벽 ${(edge - half).toFixed(1)}px < ${g.wallThickness}px)`,
      );
      break;
    }
  }
  if (g.reach <= 0) issues.push("통로가 쇠구슬보다 좁음");
  // BRANCHED 처럼 여러 폴리라인을 flat 한 centerline 은 갈림길에서 점 거리가 0이 되어
  // 잘못된 "지름길" 경고가 난다. pathD 에 서브패스(M)가 2개 이상이면 분기 미로로 보고 스킵.
  // (단일 경로 Level 1~7 은 기존과 동일하게 검사)
  const subpathCount = (g.pathD.match(/\bM/g) || []).length;
  if (subpathCount <= 1) {
    const gap = minShortcutGap(
      g.centerline,
      Math.PI * (g.corridorWidth + g.wallThickness),
    );
    if (gap < g.corridorWidth + g.wallThickness - 0.5) {
      issues.push("다른 구간의 통로가 서로 너무 가까움");
    }
  }
  return issues;
}

// ───────────────────────────────────────────────────────────────
// 막대 장애물 (Level 13). 원형 반지름 하나로 판정하지 않고, 길이/두께/고정 방향으로 막대 전체를 검사한다.
//
// 막대 = 중앙 자석 좌석(cx, cy)에서 방향 (dirX, dirY)로 양쪽으로 뻗은 둥근 막대(스타디움).
//   중심축 선분 = 좌석 ± dir × coreHalf   (coreHalf = (길이 - 두께) / 2)
//   막대 영역   = 중심축 선분에서 halfThickness 이내
// 막대 전체가 통로 안 ⇔ 중심축 선분의 모든 점이 "통로 중심선에서 wallReach(= 통로 반폭 - 막대 반두께) 이내".
// (쇠구슬이 쓰는 reach = 통로 반폭 - 구슬 반지름 과는 별개의 값이다. 서로 섞어 쓰지 않는다.)
// ───────────────────────────────────────────────────────────────

export interface BarSpec {
  /** 막대 전체 길이 / 두께 (px) */
  length: number;
  thickness: number;
  halfLength: number;
  halfThickness: number;
  /** 중심축 선분의 반길이 = (길이 - 두께) / 2 */
  coreHalf: number;
  /** 중심축이 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - halfThickness */
  wallReach: number;
  /** 두께가 통로보다 작고 길이가 두께보다 긴가 */
  passable: boolean;
}

/** 통로 폭과 비율에서 막대 크기를 정한다. 두께는 통로를 지나갈 여유(minReach)가 남도록 제한한다. */
export function computeBarSpec(
  corridorWidth: number,
  lengthRatio: number,
  thicknessRatio: number,
  minReach: number,
): BarSpec {
  const half = corridorWidth / 2;
  const thickness = Math.min(
    corridorWidth * thicknessRatio,
    2 * (half - minReach),
  );
  const length = Math.max(corridorWidth * lengthRatio, thickness * 1.5);
  const halfThickness = thickness / 2;
  return {
    length,
    thickness,
    halfLength: length / 2,
    halfThickness,
    coreHalf: (length - thickness) / 2,
    wallReach: half - halfThickness,
    passable: thickness > 0 && half - halfThickness > 0 && length > thickness,
  };
}

/** 막대 중심축의 양 끝점 (좌석 ± 방향 × coreHalf) */
export function barCoreEnds(
  cx: number,
  cy: number,
  dirX: number,
  dirY: number,
  spec: BarSpec,
) {
  return {
    ax: cx - dirX * spec.coreHalf,
    ay: cy - dirY * spec.coreHalf,
    bx: cx + dirX * spec.coreHalf,
    by: cy + dirY * spec.coreHalf,
  };
}

/** 막대 전체(몸체 + 양 끝)가 보드 안이고 통로 안인가 */
export function isBarInCorridor(
  g: WallGeometry,
  cx: number,
  cy: number,
  dirX: number,
  dirY: number,
  spec: BarSpec,
): boolean {
  const ex = Math.abs(dirX) * spec.coreHalf + spec.halfThickness;
  const ey = Math.abs(dirY) * spec.coreHalf + spec.halfThickness;
  if (
    cx - ex < 0 ||
    cy - ey < 0 ||
    cx + ex > g.boardWidth ||
    cy + ey > g.boardHeight
  )
    return false;
  if (!g.hasWalls) return true;
  const e = barCoreEnds(cx, cy, dirX, dirY, spec);
  return segmentInsideCorridor(
    g.segs,
    g.segCount,
    spec.wallReach,
    e.ax,
    e.ay,
    e.bx,
    e.by,
  );
}

function distPointToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const ex = bx - ax;
  const ey = by - ay;
  const l2 = ex * ex + ey * ey;
  let u = l2 > 0 ? ((px - ax) * ex + (py - ay) * ey) / l2 : 0;
  u = u < 0 ? 0 : u > 1 ? 1 : u;
  return Math.hypot(px - (ax + ex * u), py - (ay + ey * u));
}

export interface BarPlacement {
  /** 좌석(막대 중심) 위치. 보드 px */
  x: number;
  y: number;
  /** 고정 방향 단위벡터 (가로 (1,0) / 세로 (0,1)) */
  dirX: number;
  dirY: number;
}

/**
 * 막대의 시작 위치와 방향. 라운드가 시작될 때 한 번 정하고, 막대는 그 방향을 끝까지 유지한다.
 *  - 후보 = 미로의 곧은 통로(가로/세로)마다 그 통로 방향으로 놓은 막대
 *  - 막대 전체(몸체+양 끝)가 통로 안이고 보드 안일 것 (isBarInCorridor)
 *  - 쇠구슬 시작점/목적지와 충분히 떨어져 있을 것 (막대 몸체까지의 거리 기준)
 *  - 정답(최단) 경로 밖의 통로를 먼저 쓴다 → 처음부터 길을 막고 있지 않다
 *  - 같은 라운드(seed)에서는 항상 같은 결과, 라운드마다 다른 자리
 * 조건에 맞는 후보가 하나도 없으면 null (호출한 쪽이 라운드 배치 실패로 처리한다).
 */
export function chooseBarStart(
  round: GeneratedRound,
  g: WallGeometry,
  ballStart: Point,
  goal: Point,
  ballRadius: number,
  spec: BarSpec,
): BarPlacement | null {
  if (!spec.passable) return null;
  const toPx = (p: Point): Point => ({
    x: p.x * g.boardWidth,
    y: p.y * g.boardHeight,
  });
  const farFromBall = (spec.halfThickness + ballRadius) * 2.2;
  const farFromGoal = (spec.halfThickness + ballRadius) * 1.6;

  const cands: BarPlacement[] = [];
  const collect = (line: Point[], list: BarPlacement[]) => {
    for (let i = 0; i < line.length - 1; i++) {
      const a = toPx(line[i]);
      const b = toPx(line[i + 1]);
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < spec.coreHalf * 2) continue; // 막대 중심축이 이 통로 안에 다 들어가야 한다
      const ux = (b.x - a.x) / len;
      const uy = (b.y - a.y) / len;
      // 가로/세로 통로만 쓴다 (막대 방향은 가로 또는 세로)
      let dirX = 0;
      let dirY = 0;
      if (Math.abs(uy) < 1e-6) dirX = 1;
      else if (Math.abs(ux) < 1e-6) dirY = 1;
      else continue;
      // 통로 안에서 막대가 놓일 수 있는 범위 중 시드로 한 곳 (아래 정렬 단계에서 고른다)
      const s0 = spec.coreHalf;
      const s1 = len - spec.coreHalf;
      const frac =
        0.25 +
        0.5 *
          (((Math.imul(round.seed ^ ((i + 1) * 40503), 2654435761) >>> 0) %
            1000) /
            1000);
      const s = s0 + (s1 - s0) * frac;
      list.push({ x: a.x + ux * s, y: a.y + uy * s, dirX, dirY });
    }
  };
  const side: BarPlacement[] = [];
  const main: BarPlacement[] = [];
  for (const line of round.extraPathPoints ?? []) collect(line, side);
  collect(round.pathPoints, main);

  const valid = (c: BarPlacement) => {
    if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) return false;
    const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
    if (
      distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
      farFromBall
    )
      return false;
    if (
      distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) < farFromGoal
    )
      return false;
    return true;
  };

  const pick = (list: BarPlacement[]): BarPlacement | null => {
    const good = list.filter(valid);
    if (good.length === 0) return null;
    const h = Math.imul(round.seed ^ 0x5bd1e995, 2654435761) >>> 0;
    return good[h % good.length];
  };
  return pick(side) ?? pick(main);
}

// ───────────────────────────────────────────────────────────────
// Level 14: 막대 2개 배치. 막대 1은 Level 13 과 같은 chooseBarStart 를 그대로 쓰고,
// 막대 2는 독립적으로(다른 시드 값으로) 방향과 위치를 뽑은 뒤 겹침 검사를 통과할 때까지 재추첨한다.
// ───────────────────────────────────────────────────────────────

/** 두 선분 (a-b), (c-d) 사이의 최단 거리. 교차하면 0 (배치 검사용) */
function distSegmentToSegment(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
): number {
  const r1x = bx - ax;
  const r1y = by - ay;
  const r2x = dx - cx;
  const r2y = dy - cy;
  const den = r1x * r2y - r1y * r2x;
  if (Math.abs(den) > 1e-9) {
    const t = ((cx - ax) * r2y - (cy - ay) * r2x) / den;
    const u = ((cx - ax) * r1y - (cy - ay) * r1x) / den;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return 0;
  }
  return Math.min(
    distPointToSegment(ax, ay, cx, cy, dx, dy),
    distPointToSegment(bx, by, cx, cy, dx, dy),
    distPointToSegment(cx, cy, ax, ay, bx, by),
    distPointToSegment(dx, dy, ax, ay, bx, by),
  );
}

/** 두 막대가 겹치지 않고 (두께 합 + 쇠구슬 반지름) 이상 떨어져 있는가. 시작부터 서로 끼어 있는 배치를 막는다 */
export function barsClear(
  a: BarPlacement,
  b: BarPlacement,
  spec: BarSpec,
  ballRadius: number,
): boolean {
  const ea = barCoreEnds(a.x, a.y, a.dirX, a.dirY, spec);
  const eb = barCoreEnds(b.x, b.y, b.dirX, b.dirY, spec);
  const d = distSegmentToSegment(
    ea.ax,
    ea.ay,
    ea.bx,
    ea.by,
    eb.ax,
    eb.ay,
    eb.bx,
    eb.by,
  );
  return d >= spec.halfThickness * 2 + ballRadius;
}

/**
 * 막대 후보 전체(조건을 만족하는 것만). 통로마다 여러 위치를 시드로 뽑는다. 가로/세로 통로가 섞여 있어서
 * 방향 조합(가로+가로, 가로+세로, 세로+가로, 세로+세로)이 모두 나올 수 있다.
 * salt 가 다르면 같은 라운드에서도 다른 후보 순서가 나온다 → 막대 2를 막대 1과 독립적으로 뽑는다.
 */
function listBarCandidates(
  round: GeneratedRound,
  g: WallGeometry,
  ballStart: Point,
  goal: Point,
  ballRadius: number,
  spec: BarSpec,
  salt: number,
): BarPlacement[] {
  const toPx = (p: Point): Point => ({
    x: p.x * g.boardWidth,
    y: p.y * g.boardHeight,
  });
  const farFromBall = (spec.halfThickness + ballRadius) * 2.2;
  const farFromGoal = (spec.halfThickness + ballRadius) * 1.6;
  const PER_LINE = 5;

  const raw: { c: BarPlacement; key: number }[] = [];
  const collect = (lines: Point[][], side: boolean) => {
    lines.forEach((line, li) => {
      for (let i = 0; i < line.length - 1; i++) {
        const a = toPx(line[i]);
        const b = toPx(line[i + 1]);
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        if (len < spec.coreHalf * 2) continue;
        const ux = (b.x - a.x) / len;
        const uy = (b.y - a.y) / len;
        let dirX = 0;
        let dirY = 0;
        if (Math.abs(uy) < 1e-6) dirX = 1;
        else if (Math.abs(ux) < 1e-6) dirY = 1;
        else continue;
        const s0 = spec.coreHalf;
        const s1 = len - spec.coreHalf;
        for (let k = 0; k < PER_LINE; k++) {
          const h =
            Math.imul(
              round.seed ^
                Math.imul(salt + 1, 0x9e3779b1) ^
                ((li * 131 + i * 17 + k * 7 + 1) * 40503),
              2654435761,
            ) >>> 0;
          const frac = (h % 1000) / 1000;
          const s = s0 + (s1 - s0) * frac;
          const key = Math.imul(h ^ 0x85ebca6b, 2246822519) >>> 0;
          raw.push({
            c: { x: a.x + ux * s, y: a.y + uy * s, dirX, dirY },
            // 정답 경로 밖(갈래) 후보를 앞으로: 키의 최상위 비트로 구분
            key: (side ? 0 : 0x80000000) + (key >>> 1),
          });
        }
      }
    });
  };
  collect(round.extraPathPoints ?? [], true);
  collect([round.pathPoints], false);
  raw.sort((p, q) => p.key - q.key);

  return raw
    .map((r) => r.c)
    .filter((c) => {
      if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) return false;
      const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
      if (
        distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
        farFromBall
      )
        return false;
      if (
        distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) < farFromGoal
      )
        return false;
      return true;
    });
}

/**
 * Level 14: 막대 2개의 시작 위치와 방향.
 *  1) 막대 1 = Level 13 과 같은 chooseBarStart 결과 (전체 형상 검증 포함)
 *  2) 막대 2 = 독립적으로 뽑은 후보 중 막대 1과 겹치지 않는 첫 번째 (전체 형상 검증 포함)
 *  3) 둘 다 쇠구슬 시작점/목적지와 떨어져 있고 서로 겹치지 않아야 확정
 *  4) 막대 2 후보가 없으면 막대 1도 다른 후보로 바꿔 가며 재시도한다 (최대 maxTries 번의 막대 1 후보)
 * 결정적이다 (같은 시드 → 같은 결과). 끝내 못 찾으면 null → 호출한 쪽이 미로를 다시 뽑는다.
 */
export function chooseTwoBarStarts(
  round: GeneratedRound,
  g: WallGeometry,
  ballStart: Point,
  goal: Point,
  ballRadius: number,
  spec: BarSpec,
  maxTries = 12,
): [BarPlacement, BarPlacement] | null {
  if (!spec.passable) return null;
  const first = chooseBarStart(round, g, ballStart, goal, ballRadius, spec);
  const pool2 = listBarCandidates(
    round,
    g,
    ballStart,
    goal,
    ballRadius,
    spec,
    2,
  );

  const findSecond = (bar1: BarPlacement) =>
    pool2.find((c) => barsClear(bar1, c, spec, ballRadius)) ?? null;

  if (first) {
    const second = findSecond(first);
    if (second) return [first, second];
  }
  // 대체 배치: 막대 1을 다른 후보로 바꿔서 다시 시도
  const alt1 = listBarCandidates(
    round,
    g,
    ballStart,
    goal,
    ballRadius,
    spec,
    1,
  );
  for (let i = 0; i < Math.min(maxTries, alt1.length); i++) {
    const second = findSecond(alt1[i]);
    if (second) return [alt1[i], second];
  }
  return null;
}

// ───────────────────────────────────────────────────────────────
// Level 15: 막대 A(출발점 근처) / 막대 B(목적지 근처) 배치.
// 막대를 반드시 치워야 하는 레벨이 아니므로, 확정하기 전에 다음 세 가지를 쇠구슬이 갈 수 있는 길 기준으로 직접 확인한다.
//   1) 막대 둘이 모두 놓여 있어도 목적지에 갈 수 있다 (막대 없는 다른 갈래로 우회)
//   2) 막대 하나만으로도 가장 짧은 길이 막혀서 길이 실제로 길어진다 (막대가 "실질적인 영향"을 준다)
//   3) 각 막대는 자기 축을 따라 밀어서 길을 열 수 있다 (옮겨서 가는 길이 실제로 있다)
// 쇠구슬이 갈 수 있는 곳 = 통로 중심선에서 reach(통로 반폭 - 쇠구슬 반지름) 이내이고 막대 몸체 밖인 곳.
// ───────────────────────────────────────────────────────────────

const BALL_GRID_STEP = 3;

interface BallGrid {
  cols: number;
  rows: number;
  step: number;
  /** 1 = 막대가 없을 때 쇠구슬 중심이 있을 수 있는 칸 */
  free: Uint8Array;
}

function buildBallGrid(g: WallGeometry): BallGrid {
  const step = BALL_GRID_STEP;
  const cols = Math.floor(g.boardWidth / step) + 1;
  const rows = Math.floor(g.boardHeight / step) + 1;
  const free = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * step;
      const y = r * step;
      if (nearestOnCenterline(g.segs, g.segCount, x, y).d <= g.reach)
        free[r * cols + c] = 1;
    }
  }
  return { cols, rows, step, free };
}

/** 막대들(중심축 선분 + 반두께 + 쇠구슬 반지름)에 막힌 칸을 뺀 칸 지도 */
function blockedByBars(
  grid: BallGrid,
  bars: { x: number; y: number; dirX: number; dirY: number }[],
  spec: BarSpec,
  ballRadius: number,
): Uint8Array {
  const open = grid.free.slice();
  const need = spec.halfThickness + ballRadius;
  for (const b of bars) {
    const e = barCoreEnds(b.x, b.y, b.dirX, b.dirY, spec);
    const c0 = Math.max(
      0,
      Math.floor((Math.min(e.ax, e.bx) - need) / grid.step),
    );
    const c1 = Math.min(
      grid.cols - 1,
      Math.ceil((Math.max(e.ax, e.bx) + need) / grid.step),
    );
    const r0 = Math.max(
      0,
      Math.floor((Math.min(e.ay, e.by) - need) / grid.step),
    );
    const r1 = Math.min(
      grid.rows - 1,
      Math.ceil((Math.max(e.ay, e.by) + need) / grid.step),
    );
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        if (
          distPointToSegment(
            c * grid.step,
            r * grid.step,
            e.ax,
            e.ay,
            e.bx,
            e.by,
          ) < need
        )
          open[r * grid.cols + c] = 0;
      }
    }
  }
  return open;
}

/** 출발 칸에서 목적지 칸까지의 최소 칸 수 (4방향). 못 가면 -1 */
function gridDistance(
  grid: BallGrid,
  open: Uint8Array,
  from: Point,
  to: Point,
): number {
  const { cols, rows, step } = grid;
  const sc = Math.round(from.x / step);
  const sr = Math.round(from.y / step);
  const tc = Math.round(to.x / step);
  const tr = Math.round(to.y / step);
  const s = sr * cols + sc;
  const t = tr * cols + tc;
  if (!open[s] || !open[t]) return -1;
  const dist = new Int32Array(cols * rows).fill(-1);
  const queue = new Int32Array(cols * rows);
  let qh = 0;
  let qt = 0;
  queue[qt++] = s;
  dist[s] = 0;
  while (qh < qt) {
    const cur = queue[qh++];
    if (cur === t) return dist[cur];
    const c = cur % cols;
    const r = (cur - c) / cols;
    if (c > 0 && open[cur - 1] && dist[cur - 1] < 0) {
      dist[cur - 1] = dist[cur] + 1;
      queue[qt++] = cur - 1;
    }
    if (c < cols - 1 && open[cur + 1] && dist[cur + 1] < 0) {
      dist[cur + 1] = dist[cur] + 1;
      queue[qt++] = cur + 1;
    }
    if (r > 0 && open[cur - cols] && dist[cur - cols] < 0) {
      dist[cur - cols] = dist[cur] + 1;
      queue[qt++] = cur - cols;
    }
    if (r < rows - 1 && open[cur + cols] && dist[cur + cols] < 0) {
      dist[cur + cols] = dist[cur] + 1;
      queue[qt++] = cur + cols;
    }
  }
  return -1;
}

/** gridDistance 와 같지만 지나간 칸 목록을 돌려준다 (없으면 null) */
function gridPath(
  grid: BallGrid,
  open: Uint8Array,
  from: Point,
  to: Point,
): number[] | null {
  const { cols, rows, step } = grid;
  const s = Math.round(from.y / step) * cols + Math.round(from.x / step);
  const e = Math.round(to.y / step) * cols + Math.round(to.x / step);
  if (!open[s] || !open[e]) return null;
  const prev = new Int32Array(cols * rows).fill(-2);
  const queue = new Int32Array(cols * rows);
  let qh = 0;
  let qt = 0;
  queue[qt++] = s;
  prev[s] = -1;
  while (qh < qt) {
    const cur = queue[qh++];
    if (cur === e) {
      const path: number[] = [];
      for (let k = cur; k >= 0; k = prev[k]) path.push(k);
      return path;
    }
    const c = cur % cols;
    const r = (cur - c) / cols;
    if (c > 0 && open[cur - 1] && prev[cur - 1] === -2) {
      prev[cur - 1] = cur;
      queue[qt++] = cur - 1;
    }
    if (c < cols - 1 && open[cur + 1] && prev[cur + 1] === -2) {
      prev[cur + 1] = cur;
      queue[qt++] = cur + 1;
    }
    if (r > 0 && open[cur - cols] && prev[cur - cols] === -2) {
      prev[cur - cols] = cur;
      queue[qt++] = cur - cols;
    }
    if (r < rows - 1 && open[cur + cols] && prev[cur + cols] === -2) {
      prev[cur + cols] = cur;
      queue[qt++] = cur + cols;
    }
  }
  return null;
}

/** 막대가 자기 축을 따라 밀려서 갈 수 있는 위치들 (시작 위치에서 이어진 구간만, 다른 막대는 없는 것으로 본다) */
function slidePositions(
  g: WallGeometry,
  bar: BarPlacement,
  spec: BarSpec,
  stride: number,
  /** 있으면: 이 막대(고정)와 부딪히는 자리에서 멈춘다 (다른 막대를 뚫고 갈 수 없다) */
  other?: { bar: BarPlacement; ballRadius: number },
  /**
   * 있으면: 쇠구슬 출발점 쪽으로 밀려가다 구슬에 닿는 자리에서 멈춘다.
   * 막대는 구슬을 밀어낼 뿐 구슬을 지나쳐 갈 수 없으므로, 구슬 너머 자리는 "옮겨서 갈 수 있는 자리"가 아니다.
   */
  ball?: { x: number; y: number; r: number },
): BarPlacement[] {
  const out: BarPlacement[] = [bar];
  for (const sign of [1, -1]) {
    for (let k = 1; k < 400; k++) {
      const p: BarPlacement = {
        x: bar.x + bar.dirX * sign * k * BALL_GRID_STEP,
        y: bar.y + bar.dirY * sign * k * BALL_GRID_STEP,
        dirX: bar.dirX,
        dirY: bar.dirY,
      };
      if (!isBarInCorridor(g, p.x, p.y, p.dirX, p.dirY, spec)) break;
      if (other && !barsClear(p, other.bar, spec, 0)) break;
      if (ball) {
        const e = barCoreEnds(p.x, p.y, p.dirX, p.dirY, spec);
        if (
          distPointToSegment(ball.x, ball.y, e.ax, e.ay, e.bx, e.by) <
          spec.halfThickness + ball.r + 1
        )
          break;
      }
      if (k % stride === 0) out.push(p);
    }
  }
  return out;
}

/**
 * Level 15 막대 배치: [막대 A(출발점 근처), 막대 B(목적지 근처)]. 못 찾으면 null (호출한 쪽이 미로를 다시 뽑는다).
 * 후보 = 가장 짧은 경로(round.pathPoints, 출발 → 목적지)의 곧은 구간 위. 가로/세로 방향은 그 구간이 정한다.
 * 결정적이다 (같은 라운드 → 같은 결과).
 */
export function chooseNearEndBars(
  round: GeneratedRound,
  g: WallGeometry,
  ballStart: Point,
  goal: Point,
  ballRadius: number,
  spec: BarSpec,
): [BarPlacement, BarPlacement] | null {
  if (!spec.passable || !g.hasWalls) return null;
  const toPx = (p: Point): Point => ({
    x: p.x * g.boardWidth,
    y: p.y * g.boardHeight,
  });
  const pts = round.pathPoints.map(toPx);
  const cum: number[] = [0];
  for (let i = 1; i < pts.length; i++)
    cum.push(
      cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y),
    );
  const total = cum[cum.length - 1];

  const farFromBall = (spec.halfThickness + ballRadius) * 1.35;
  const farFromGoal = (spec.halfThickness + ballRadius) * 1.35;
  const NEAR_MAX = g.corridorWidth * 8; // "가까이" = 출발점/목적지에서 경로를 따라 통로 폭의 8배 이내
  const STRIDE = 8;

  interface Cand {
    c: BarPlacement;
    d: number; // 출발점(A) 또는 목적지(B)에서 경로를 따라간 거리
  }
  const gather = (fromGoal: boolean): Cand[] => {
    const list: Cand[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const len = cum[i + 1] - cum[i];
      if (len < spec.coreHalf * 2) continue;
      const ux = (b.x - a.x) / len;
      const uy = (b.y - a.y) / len;
      let dirX = 0;
      let dirY = 0;
      if (Math.abs(uy) < 1e-6) dirX = 1;
      else if (Math.abs(ux) < 1e-6) dirY = 1;
      else continue;
      // 구간 끝 너머(통로가 곧게 이어지는 곳)까지 후보를 넓힌다: 갈림길 위에 걸쳐 앉은 막대도 후보가 된다
      // (통로 안에 완전히 들어가는 자리만 아래 isBarInCorridor 에서 살아남는다)
      const ext = g.corridorWidth * 1.2;
      for (let s = -ext; s <= len + ext + 1e-6; s += STRIDE) {
        const c: BarPlacement = {
          x: a.x + ux * s,
          y: a.y + uy * s,
          dirX,
          dirY,
        };
        const along = cum[i] + Math.min(Math.max(s, 0), len);
        const d = fromGoal ? total - along : along;
        if (d > NEAR_MAX) continue;
        if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) continue;
        const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
        if (
          distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
          farFromBall
        )
          continue;
        if (
          distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) <
          farFromGoal
        )
          continue;
        list.push({ c, d });
      }
    }
    // 가까운 것부터. 같은 라운드에서는 항상 같은 순서 (시드로 약간 흔들어 라운드마다 자리가 달라지게)
    const jit = (k: number) =>
      ((Math.imul(
        round.seed ^ Math.imul(k + 1, 0x9e3779b1) ^ (fromGoal ? 7 : 3),
        2654435761,
      ) >>>
        0) %
        1000) /
      1000;
    return list
      .map((x, k) => ({ x, key: x.d + jit(k) * g.corridorWidth * 1.5 }))
      .sort((p, q) => p.key - q.key)
      .map((p) => p.x);
  };
  const candA = gather(false).slice(0, 80);
  const candB = gather(true).slice(0, 80);
  if (candA.length === 0 || candB.length === 0) return null;

  const grid = buildBallGrid(g);
  const noBars = blockedByBars(grid, [], spec, ballRadius);
  const base = gridDistance(grid, noBars, ballStart, goal);
  if (base < 0) return null;

  // "정답 경로(가장 짧은 길)만" 지도: 두 갈래 길은 길이가 비슷할 수 있어서, 막대의 영향은
  // "막대가 정답 경로를 실제로 막는가"로 본다 (우회로가 더 길어지는지로 보지 않는다).
  const mainSegs: number[] = [];
  for (let i = 1; i < pts.length; i++)
    mainSegs.push(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y);
  const mainCount = mainSegs.length / 4;
  const mainFree = grid.free.slice();
  for (let r = 0; r < grid.rows; r++) {
    for (let c = 0; c < grid.cols; c++) {
      const k = r * grid.cols + c;
      if (
        mainFree[k] &&
        nearestOnCenterline(mainSegs, mainCount, c * grid.step, r * grid.step)
          .d > g.reach
      )
        mainFree[k] = 0;
    }
  }
  const mainGrid: BallGrid = { ...grid, free: mainFree };
  if (gridDistance(mainGrid, mainFree, ballStart, goal) < 0) return null;
  const mainWith = (bars: BarPlacement[]) =>
    gridDistance(
      mainGrid,
      blockedByBars(mainGrid, bars, spec, ballRadius),
      ballStart,
      goal,
    );

  /**
   * 막대 하나만 놓았을 때:
   *  - 영향: 정답 경로가 막힌다 (막대 없이는 열려 있다)
   *  - 우회: 그래도 다른 갈래로 목적지에 갈 수 있다
   *  - 이동: 막대를 자기 축으로 밀면 정답 경로가 다시 열리는 자리가 있다
   */
  const works = (c: BarPlacement, needOpen: boolean): boolean => {
    if (mainWith([c]) >= 0) return false;
    if (
      gridDistance(
        grid,
        blockedByBars(grid, [c], spec, ballRadius),
        ballStart,
        goal,
      ) < 0
    )
      return false;
    if (!needOpen) return true;
    for (const p of slidePositions(g, c, spec, 5, undefined, {
      x: ballStart.x,
      y: ballStart.y,
      r: ballRadius,
    })) {
      if (mainWith([p]) >= 0) return true;
    }
    return false;
  };
  // 1차: 모든 조건 (영향 + 우회 + 옮겨서 열림). 그런 자리가 없는 미로는 2차로 "옮겨서 열림"만 뺀다
  // (미로 모양을 Level 14 와 똑같이 지키는 것이 우선이라, 미로를 바꾸기 전에 막대 조건을 한 단계 낮춘다).
  for (const needOpen of [true, false]) {
    const okA = candA.filter((x) => works(x.c, needOpen));
    const okB = candB.filter((x) => works(x.c, needOpen));
    for (const a of okA) {
      for (const b of okB) {
        if (!barsClear(a.c, b.c, spec, ballRadius)) continue;
        // 둘 다 놓여 있어도 우회해서 갈 수 있어야 한다
        const both = gridDistance(
          grid,
          blockedByBars(grid, [a.c, b.c], spec, ballRadius),
          ballStart,
          goal,
        );
        if (both < 0) continue;
        return [a.c, b.c];
      }
    }
  }
  return null;
}

/**
 * Level 16 막대 배치: [막대 A(정답 경로를 막음), 막대 B(우회로를 막음)]. 못 찾으면 null.
 * 확정 조건 (격자 위에서 쇠구슬 반지름/막대 두께를 모두 반영해 검사):
 *  1) 둘 다 처음 자리: 목적지에 갈 수 없다
 *  2) A 만 옮김(B 는 제자리): 갈 수 있다
 *  3) B 만 옮김(A 는 제자리): 갈 수 있다
 *  4) 둘 다 옮김: 갈 수 있다
 * 막대가 자기 축으로 밀려갈 수 있는 자리만 "옮긴 자리"로 인정하고, 다른 막대를 뚫고 가지 못하게 한다.
 * 결정적이다 (같은 라운드 → 같은 결과).
 */
export function chooseRouteBars(
  round: GeneratedRound,
  g: WallGeometry,
  ballStart: Point,
  goal: Point,
  ballRadius: number,
  spec: BarSpec,
): [BarPlacement, BarPlacement] | null {
  if (!spec.passable || !g.hasWalls || !round.altPathPoints) return null;
  const toPx = (p: Point): Point => ({
    x: p.x * g.boardWidth,
    y: p.y * g.boardHeight,
  });
  const mainPts = round.pathPoints.map(toPx);
  const altPts = round.altPathPoints.map(toPx);

  const farFromBall = (spec.halfThickness + ballRadius) * 1.35;
  const farFromGoal = (spec.halfThickness + ballRadius) * 1.35;
  const STRIDE = 8;

  const gather = (pts: Point[], salt: number): BarPlacement[] => {
    const list: BarPlacement[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < spec.coreHalf * 2) continue;
      const ux = (b.x - a.x) / len;
      const uy = (b.y - a.y) / len;
      let dirX = 0;
      let dirY = 0;
      if (Math.abs(uy) < 1e-6) dirX = 1;
      else if (Math.abs(ux) < 1e-6) dirY = 1;
      else continue;
      for (let s = 0; s <= len + 1e-6; s += STRIDE) {
        const c: BarPlacement = {
          x: a.x + ux * s,
          y: a.y + uy * s,
          dirX,
          dirY,
        };
        if (!isBarInCorridor(g, c.x, c.y, c.dirX, c.dirY, spec)) continue;
        const e = barCoreEnds(c.x, c.y, c.dirX, c.dirY, spec);
        if (
          distPointToSegment(ballStart.x, ballStart.y, e.ax, e.ay, e.bx, e.by) <
          farFromBall
        )
          continue;
        if (
          distPointToSegment(goal.x, goal.y, e.ax, e.ay, e.bx, e.by) <
          farFromGoal
        )
          continue;
        list.push(c);
      }
    }
    const jit = (k: number) =>
      ((Math.imul(
        round.seed ^ Math.imul(k + 1, 0x9e3779b1) ^ salt,
        2654435761,
      ) >>>
        0) %
        1000) /
      1000;
    return list
      .map((c, k) => ({ c, key: jit(k) }))
      .sort((p, q) => p.key - q.key)
      .map((p) => p.c);
  };

  const grid = buildBallGrid(g);
  if (
    gridDistance(
      grid,
      blockedByBars(grid, [], spec, ballRadius),
      ballStart,
      goal,
    ) < 0
  )
    return null;

  // 각 경로만의 지도
  const routeGrid = (pts: Point[]): BallGrid => {
    const segs: number[] = [];
    for (let i = 1; i < pts.length; i++)
      segs.push(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y);
    const count = segs.length / 4;
    const free = grid.free.slice();
    for (let r = 0; r < grid.rows; r++) {
      for (let c = 0; c < grid.cols; c++) {
        const k = r * grid.cols + c;
        if (
          free[k] &&
          nearestOnCenterline(segs, count, c * grid.step, r * grid.step).d >
            g.reach
        )
          free[k] = 0;
      }
    }
    return { ...grid, free };
  };
  const mainGrid = routeGrid(mainPts);
  const altGrid = routeGrid(altPts);
  if (gridDistance(mainGrid, mainGrid.free, ballStart, goal) < 0) return null;
  if (gridDistance(altGrid, altGrid.free, ballStart, goal) < 0) return null;

  const full = (bars: BarPlacement[]) =>
    gridDistance(
      grid,
      blockedByBars(grid, bars, spec, ballRadius),
      ballStart,
      goal,
    );
  const onRoute = (rg: BallGrid, bars: BarPlacement[]) =>
    gridDistance(
      rg,
      blockedByBars(rg, bars, spec, ballRadius),
      ballStart,
      goal,
    );

  // 막대 B 후보: 미로 어느 통로든 (정답 경로, 우회로, 그 밖의 통로). 처음 자리에서 둘이 함께 모든 길을 막아야 해서
  // 우회로 말고도 곁가지로 돌아가는 길을 막는 자리까지 넓게 본다.
  const extraPts = (round.extraPathPoints ?? []).map((l) => l.map(toPx));
  const gatherAll = (salt: number): BarPlacement[] => {
    const all: BarPlacement[] = [];
    for (const pts of [altPts, mainPts, ...extraPts])
      all.push(...gather(pts, salt));
    return all;
  };

  /** 그 막대 하나만으로는 막히지 않는다 + 자기 축으로 옮길 수 있는 자리가 있다 */
  const ballInfo = { x: ballStart.x, y: ballStart.y, r: ballRadius };
  const alone = (c: BarPlacement): boolean =>
    full([c]) >= 0 &&
    slidePositions(g, c, spec, 5, undefined, ballInfo).length > 1;
  const allA = gather(mainPts, 3).filter(alone);
  const poolB = gatherAll(11).filter(alone);
  if (allA.length === 0 || poolB.length === 0) return null;

  // 1차: 적은 수만 빨리 훑는다. 못 찾으면 2차로 후보를 넓힌다 (시간 상한이 있다).
  // (검사 횟수에도 상한을 둔다: 안 되는 미로에서 오래 걸리지 않도록. 같은 라운드는 항상 같은 결과)
  let evals = 0;
  const MAX_EVALS = 700;
  for (const [maxA, maxB] of [
    [20, 40],
    [40, 80],
  ]) {
    for (const a of allA.slice(0, maxA)) {
      // 막대 A 가 있을 때 쇠구슬이 가는 길 — 막대 B 는 이 길을 막아야 "둘 다 제자리면 통과 불가"가 된다
      const pathA = gridPath(
        grid,
        blockedByBars(grid, [a], spec, ballRadius),
        ballStart,
        goal,
      );
      if (!pathA) continue;
      const candB = poolB.filter((b) => {
        if (!barsClear(a, b, spec, ballRadius)) return false;
        const open = blockedByBars(grid, [a, b], spec, ballRadius);
        return pathA.some((k) => !open[k]);
      });
      for (const b of candB.slice(0, maxB)) {
        if (++evals > MAX_EVALS) return null;
        if (full([a, b]) >= 0) continue; // 1) 둘 다 제자리면 통과 불가
        const openA = slidePositions(
          g,
          a,
          spec,
          5,
          { bar: b, ballRadius },
          ballInfo,
        ).filter((p) => full([p, b]) >= 0); // 2)
        if (openA.length === 0) continue;
        const openB = slidePositions(
          g,
          b,
          spec,
          5,
          { bar: a, ballRadius },
          ballInfo,
        ).filter((p) => full([a, p]) >= 0); // 3)
        if (openB.length === 0) continue;
        // 4) 둘 다 옮긴 자리 (서로 겹치지 않으면서 통과 가능한 조합이 있어야 한다)
        let both = false;
        for (const pa of openA) {
          for (const pb of openB) {
            if (barsClear(pa, pb, spec, 0) && full([pa, pb]) >= 0) {
              both = true;
              break;
            }
          }
          if (both) break;
        }
        if (!both) continue;
        return [a, b];
      }
    }
  }
  return null;
}
