// import { GAME_CONFIG } from "../../../constants/magnetMaze/gameConfig";
// import { clamp, distance } from "./collision";
// import { magnetAccel } from "./magneticForce";
// import {
//   BallMode,
//   ObstacleMode,
//   PenTarget,
//   type PhysicsShared,
// } from "./physicsTypes";
// import {
//   moveWithWalls,
//   resolveWalls,
//   segmentInsideCorridor,
// } from "./wallCollision";

// /** 펜 중심(손가락) 좌표 → 자석 끝 좌표 */
// export function getTip(penX: number, penY: number) {
//   "worklet";
//   return {
//     x: penX + GAME_CONFIG.TIP_OFFSET_X,
//     y: penY + GAME_CONFIG.TIP_OFFSET_Y,
//   };
// }

// /** 손가락(미로 사각형 기준 좌표)이 움직였을 때 펜 위치 갱신. 자석 끝은 미로 + 투명 여유 공간 안으로 제한. */
// export function movePen(
//   s: PhysicsShared,
//   x: number,
//   y: number,
//   isBegin: boolean,
// ) {
//   "worklet";
//   if (s.locked.value === 1) return; // 성공/실패 확정 후에는 조작 차단
//   // 자석 "끝"이 보드 안에 머물도록 제한한다. (끝은 손가락보다 위쪽이라, 손가락 기준으로 제한하면
//   // 보드 아래쪽 TIP_OFFSET 만큼은 자석 끝이 닿지 못해 그곳의 목적지에 갈 수 없다)
//   // 좌표 기준은 "미로 사각형"이다. 투명 여유 공간(penMargin)만큼은 미로 바깥으로도 나갈 수 있다.
//   const m = s.penMargin.value;
//   const px =
//     clamp(x + GAME_CONFIG.TIP_OFFSET_X, -m, s.boardW.value + m) -
//     GAME_CONFIG.TIP_OFFSET_X;
//   const py =
//     clamp(y + GAME_CONFIG.TIP_OFFSET_Y, -m, s.boardH.value + m) -
//     GAME_CONFIG.TIP_OFFSET_Y;
//   s.penX.value = px;
//   s.penY.value = py;
//   if (isBegin) {
//     // 처음 터치한 순간 속도가 튀지 않도록 기준점을 맞춰 둔다
//     const tip = getTip(px, py);
//     s.prevTipX.value = tip.x;
//     s.prevTipY.value = tip.y;
//     s.penVX.value = 0;
//     s.penVY.value = 0;
//     s.penActive.value = 1;
//   }
// }

// export function resetBall(s: PhysicsShared, x: number, y: number) {
//   "worklet";
//   s.ballX.value = x;
//   s.ballY.value = y;
//   s.ballVX.value = 0;
//   s.ballVY.value = 0;
//   s.ballMode.value = BallMode.FREE;
//   s.attachOffX.value = 0;
//   s.attachOffY.value = 0;
// }

// /** 충돌 결과: 위치 보정 + "어디에 부딪혔는지"를 경로 벽과 보드 테두리로 나눠서 돌려준다 */
// interface ClampResult {
//   x: number;
//   y: number;
//   /**
//    * 경로(미로) 벽에 부딪힘. 법선은 "통로 안쪽"(벽에서 멀어지는 방향)이다.
//    * 보드 테두리 법선(edgeNx/edgeNy)과 같은 방향 규칙이라 같은 반응 함수(bounceVelocity)를 쓸 수 있다.
//    * (resolveWalls 가 돌려주는 법선은 통로 중심선에서 구슬 쪽, 즉 벽 쪽을 향하므로 부호를 뒤집어 담는다.
//    *  예전에는 이 부호를 그대로 써서 벽으로 들어가는 속도(vn > 0)가 반응 조건(vn < 0)에 걸리지 않았고,
//    *  Level 2 이후 경로 벽에서는 튕김이 전혀 적용되지 않았다.)
//    */
//   wallHit: boolean;
//   wallNx: number;
//   wallNy: number;
//   /** 보드 테두리에 부딪힘. 축마다 따로 (모서리에서는 x, y 둘 다 나올 수 있다). 0 = 안 부딪힘 */
//   edgeNx: number; // +1 = 왼쪽 테두리, -1 = 오른쪽 테두리
//   edgeNy: number; // +1 = 위쪽 테두리, -1 = 아래쪽 테두리
// }

// /**
//  * 보드 경계 + 경로 벽 충돌을 한 번에 적용.
//  * 경로 벽이 있으면 중심선 reach 안으로 되돌리고, 없으면 보드 테두리만 처리.
//  *
//  * 경로 벽 법선과 보드 테두리 법선을 서로 덮어쓰지 않고 따로 돌려준다.
//  * (테두리 법선이 경로 벽 법선을 지우거나, 모서리에서 y 법선이 x 법선을 지우던 문제 방지)
//  */
// function clampToBoardAndWalls(
//   s: PhysicsShared,
//   x: number,
//   y: number,
//   r: number,
//   anchorX?: number,
//   anchorY?: number,
// ): ClampResult {
//   "worklet";
//   const segs = s.wallSegs.value;
//   const count = s.wallCount.value;
//   const reach = s.wallReach.value;

//   let cx = x;
//   let cy = y;
//   let wallHit = false;
//   let wallNx = 0;
//   let wallNy = 0;
//   let edgeNx = 0;
//   let edgeNy = 0;

//   // 경로 벽 (Level 1 은 count=0 → 스킵)
//   // anchor = 직전 구슬 위치 → 다른 통로로 순간이동 방지
//   if (count > 0 && reach > 0) {
//     const res = resolveWalls(segs, count, reach, cx, cy, anchorX, anchorY);
//     cx = res.x;
//     cy = res.y;
//     wallHit = res.hit;
//     wallNx = -res.nx;
//     wallNy = -res.ny;
//   }

//   // 보드 테두리
//   const maxX = s.boardW.value - r;
//   const maxY = s.boardH.value - r;
//   if (cx < r) {
//     cx = r;
//     edgeNx = 1;
//   } else if (cx > maxX) {
//     cx = maxX;
//     edgeNx = -1;
//   }
//   if (cy < r) {
//     cy = r;
//     edgeNy = 1;
//   } else if (cy > maxY) {
//     cy = maxY;
//     edgeNy = -1;
//   }

//   return { x: cx, y: cy, wallHit, wallNx, wallNy, edgeNx, edgeNy };
// }

// /**
//  * 충돌 속도 반응. 법선 방향 속도만 반전(반발 계수 e)하고, 벽을 따라 흐르는 접선 성분은 그대로 둔다.
//  * 이미 벽에서 멀어지는 중(vn >= 0)이면 건드리지 않는다.
//  */
// function bounceVelocity(
//   vx: number,
//   vy: number,
//   nx: number,
//   ny: number,
//   e: number,
// ): { vx: number; vy: number } {
//   "worklet";
//   const vn = vx * nx + vy * ny;
//   if (vn >= 0) return { vx, vy };
//   return { vx: vx - (1 + e) * vn * nx, vy: vy - (1 + e) * vn * ny };
// }

// /**
//  * 한 번의 위치 보정 결과에 대한 속도 반응.
//  *  - 보드 테두리: 모든 레벨 공통으로 WALL_BOUNCE (Level 1 의 튕김과 같음). 모서리면 x, y 축 각각 반발.
//  *  - 경로 벽: PATH_WALL_BOUNCE (내부 벽 전용, 따로 조절 가능)
//  * 위치는 이미 clamp 가 경계 위로 되돌려 놓았으므로, 여기서는 속도만 바꾼다. 위치/속도 처리가 서로 섞이지 않는다.
//  */
// function applyCollisionResponse(
//   vx: number,
//   vy: number,
//   res: ClampResult,
// ): { vx: number; vy: number } {
//   "worklet";
//   const C = GAME_CONFIG;
//   let v = { vx, vy };
//   if (res.wallHit) {
//     v = bounceVelocity(v.vx, v.vy, res.wallNx, res.wallNy, C.PATH_WALL_BOUNCE);
//   }
//   if (res.edgeNx !== 0) {
//     v = bounceVelocity(v.vx, v.vy, res.edgeNx, 0, C.WALL_BOUNCE);
//   }
//   if (res.edgeNy !== 0) {
//     v = bounceVelocity(v.vx, v.vy, 0, res.edgeNy, C.WALL_BOUNCE);
//   }
//   return v;
// }

// // ───────────────────────────────────────────────────────────────
// // 벽 충돌음 이벤트 (기존 물리는 건드리지 않고, 충돌 결과를 읽어서 기록만 한다)
// // ───────────────────────────────────────────────────────────────

// /** 한 프레임 동안의 충돌 기록. 서브스텝마다 쌓고, 프레임 끝에서 한 번만 이벤트로 내보낸다 */
// interface ImpactAcc {
//   touched: boolean; // 이번 프레임에 벽/테두리에 닿았나
//   impact: number; // 가장 강한 충돌 속도 (px/s, 법선 방향)
//   /** "새 면"(접촉이 없었거나, 소리를 낸 접촉면과 법선이 다른 면)에 대한 가장 강한 충돌. 코너 재충돌 감지용 */
//   newImpact: number;
//   nx: number; // newImpact 충돌의 법선
//   ny: number;
// }

// /** 이 강도(MAX_SPEED 대비) 미만의 살짝 닿음은 소리를 내지 않고, 접촉으로도 치지 않는다 */
// const IMPACT_MIN_INTENSITY = 0.03;
// /** ATTACHED 에서 접촉이 끊긴 뒤에도 "계속 붙어 있다"고 보는 시간(초). 벽 따라 이동 중 떨림으로 소리가 반복되는 것 방지 */
// const CONTACT_GRACE_ATTACHED = 0.12;
// /** 접촉면 법선의 내적이 이 값보다 작으면(= 충분히 다른 방향) "다른 면(코너)"에 새로 부딪힌 것으로 본다 */
// const NEW_SURFACE_DOT = 0.5;

// function trackImpact(
//   s: PhysicsShared,
//   acc: ImpactAcc,
//   vx: number,
//   vy: number,
//   nx: number,
//   ny: number,
// ) {
//   "worklet";
//   acc.touched = true;
//   const impact = -(vx * nx + vy * ny); // 벽을 향해 움직일 때만 양수
//   if (impact <= 0) return;
//   if (impact > acc.impact) acc.impact = impact;

//   // 새 면인가? (접촉 중이 아니거나, 소리를 낸 접촉면과 다른 방향의 면)
//   let isNewSurface = true;
//   if (s.wallContactTime.value > 0) {
//     const c = s.wallContactNormals.value;
//     isNewSurface =
//       nx * c[0] + ny * c[1] < NEW_SURFACE_DOT &&
//       nx * c[2] + ny * c[3] < NEW_SURFACE_DOT;
//   }
//   if (isNewSurface && impact > acc.newImpact) {
//     acc.newImpact = impact;
//     acc.nx = nx;
//     acc.ny = ny;
//   }
// }

// /** 반응(속도 변경)을 적용하기 "직전" 속도로 호출해야 한다 */
// function trackHits(
//   s: PhysicsShared,
//   acc: ImpactAcc,
//   res: ClampResult,
//   vx: number,
//   vy: number,
// ) {
//   "worklet";
//   if (res.wallHit) trackImpact(s, acc, vx, vy, res.wallNx, res.wallNy);
//   if (res.edgeNx !== 0) trackImpact(s, acc, vx, vy, res.edgeNx, 0);
//   if (res.edgeNy !== 0) trackImpact(s, acc, vx, vy, 0, res.edgeNy);
// }

// /**
//  * 프레임 끝에서 호출. 새 충돌일 때만 이벤트 번호를 올린다.
//  *  - 새 충돌 = 접촉이 없다가 처음 닿음, 또는 접촉 중이어도 다른 면(코너)에 새로 부딪힘
//  *  - 접촉이 유지되는 동안(벽에 밀착/슬라이딩)에는 올리지 않는다
//  */
// function commitImpact(
//   s: PhysicsShared,
//   acc: ImpactAcc,
//   dt: number,
//   graceSec: number,
// ) {
//   "worklet";
//   if (!acc.touched) {
//     // 접촉 없음 → 유지 시간 감소 (0 이 되면 다음 충돌은 새 충돌)
//     if (s.wallContactTime.value > 0) {
//       s.wallContactTime.value = Math.max(0, s.wallContactTime.value - dt);
//     }
//     return;
//   }

//   const maxSpeed = GAME_CONFIG.MAX_SPEED;
//   const newIntensity = Math.min(1, acc.newImpact / maxSpeed);

//   if (newIntensity >= IMPACT_MIN_INTENSITY) {
//     s.wallCollisionIntensity.value = newIntensity;
//     s.wallCollisionEvent.value += 1;
//     if (s.wallContactTime.value <= 0) {
//       // 접촉이 새로 시작됨 → 기억하던 면 초기화
//       s.wallContactNormals.value = [acc.nx, acc.ny, 0, 0, 1];
//     } else {
//       // 접촉 중 다른 면 추가 → 두 슬롯을 번갈아 덮어씀
//       const c = s.wallContactNormals.value;
//       const slot = c[4] === 1 ? 1 : 0;
//       const next = [c[0], c[1], c[2], c[3], 1 - slot];
//       next[slot * 2] = acc.nx;
//       next[slot * 2 + 1] = acc.ny;
//       s.wallContactNormals.value = next;
//     }
//     s.wallContactTime.value = graceSec;
//   } else if (
//     s.wallContactTime.value > 0 ||
//     acc.impact / maxSpeed >= IMPACT_MIN_INTENSITY
//   ) {
//     // 새 충돌은 아니지만 접촉은 계속 유지 중
//     s.wallContactTime.value = graceSec;
//   }
// }

// /** 쇠구슬 물리 한 스텝 (기존 로직 그대로). 아래 stepPhysics 가 레벨 설정에 따라 장애물 단계를 덧붙인다. */
// function stepBallPhysics(s: PhysicsShared, rawDt: number) {
//   "worklet";
//   const C = GAME_CONFIG;
//   // 프레임이 크게 늦어져도 구슬이 튀지 않도록 dt 상한
//   const dt = Math.min(rawDt, C.MAX_DT);
//   if (dt <= 0) return;

//   // 이번 프레임의 충돌 기록 (충돌음용. 물리 계산에는 영향 없음)
//   const acc: ImpactAcc = {
//     touched: false,
//     impact: 0,
//     newImpact: 0,
//     nx: 0,
//     ny: 0,
//   };

//   // 장애물을 잡고 있는 동안(penTarget = OBSTACLE)에는 자석이 쇠구슬을 끌어당기지 않는다.
//   // 장애물이 없는 레벨은 penTarget 이 항상 NONE 이라 기존과 완전히 같다.
//   const active =
//     s.penActive.value === 1 && s.penTarget.value !== PenTarget.OBSTACLE;
//   const tip = getTip(s.penX.value, s.penY.value);
//   // 레벨마다 구슬 크기가 다를 수 있음
//   const r = s.ballRadius.value > 0 ? s.ballRadius.value : C.BALL_RADIUS;

//   // ── 1) 손가락을 뗐다 → 분리 (펜 속도를 약하게 전달) ──
//   if (!active && s.ballMode.value === BallMode.ATTACHED) {
//     let vx = s.penVX.value * C.RELEASE_INERTIA;
//     let vy = s.penVY.value * C.RELEASE_INERTIA;
//     const sp = Math.sqrt(vx * vx + vy * vy);
//     if (sp > C.MAX_RELEASE_SPEED) {
//       vx = (vx / sp) * C.MAX_RELEASE_SPEED;
//       vy = (vy / sp) * C.MAX_RELEASE_SPEED;
//     }
//     s.ballVX.value = vx;
//     s.ballVY.value = vy;
//     s.ballMode.value = BallMode.RELEASED;
//   }

//   // ── 2) 자석 끝의 속도 추정 (부드럽게) ──
//   const ivx = (tip.x - s.prevTipX.value) / dt;
//   const ivy = (tip.y - s.prevTipY.value) / dt;
//   const k = Math.min(1, dt * 20);
//   s.penVX.value += (ivx - s.penVX.value) * k;
//   s.penVY.value += (ivy - s.penVY.value) * k;
//   // 입력 거의 없음 → 잔여 속도 빠르게 소멸 (정지 떨림 원인 제거)
//   const tipMoved = Math.sqrt(
//     (tip.x - s.prevTipX.value) * (tip.x - s.prevTipX.value) +
//       (tip.y - s.prevTipY.value) * (tip.y - s.prevTipY.value),
//   );
//   if (tipMoved < 0.15) {
//     s.penVX.value *= Math.exp(-25 * dt);
//     s.penVY.value *= Math.exp(-25 * dt);
//     if (Math.abs(s.penVX.value) < 8) s.penVX.value = 0;
//     if (Math.abs(s.penVY.value) < 8) s.penVY.value = 0;
//   }
//   s.prevTipX.value = tip.x;
//   s.prevTipY.value = tip.y;

//   let bx = s.ballX.value;
//   let by = s.ballY.value;
//   let vx = s.ballVX.value;
//   let vy = s.ballVY.value;

//   const segs = s.wallSegs.value;
//   const wallCount = s.wallCount.value;
//   const reach = s.wallReach.value;
//   const step = C.COLLISION_STEP;

//   // ── 3) 부착 상태: 속도 PD 단일 제어기 ──
//   //
//   // 점프 원인: 목표 좌표로 moveWithWalls 하면 코너에서 다른 통로 중심선으로 보정됨
//   // 진동 원인: 속도 추종 + moveWithWalls 를 한 프레임에 같이 씀
//   // 해결: 목표를 향한 PD 속도만 사용 + 서브스텝 적분 + 앵커 기반 벽 슬라이드
//   //       정지 데드존으로 잔여 떨림 제거. 분리 시에만 속도 유지.
//   if (s.ballMode.value === BallMode.ATTACHED) {
//     const decay = Math.exp(-C.ATTACH_SNAP_RATE * dt);
//     const ox = s.attachOffX.value * decay;
//     const oy = s.attachOffY.value * decay;
//     s.attachOffX.value = ox;
//     s.attachOffY.value = oy;

//     const targetX = tip.x + ox;
//     const targetY = tip.y + oy;
//     const tdx = targetX - bx;
//     const tdy = targetY - by;
//     const td = Math.sqrt(tdx * tdx + tdy * tdy);

//     // 펜 잔여 속도 정리
//     let pvx = s.penVX.value;
//     let pvy = s.penVY.value;
//     const penSp = Math.sqrt(pvx * pvx + pvy * pvy);
//     if (penSp < 15) {
//       pvx = 0;
//       pvy = 0;
//       s.penVX.value = 0;
//       s.penVY.value = 0;
//     }

//     const POS_DEAD = 1.5; // px — 이 안이면 목표에 스냅 후 정지
//     const VEL_DEAD = 18; // px/s

//     // 완전 정지 조건: 목표 근접 + 펜 정지
//     if (td <= POS_DEAD && penSp < 15) {
//       bx = targetX;
//       by = targetY;
//       const clamped = clampToBoardAndWalls(s, bx, by, r, bx, by);
//       bx = clamped.x;
//       by = clamped.y;
//       s.ballVX.value = 0;
//       s.ballVY.value = 0;
//     } else {
//       // PD 추종: 위치 오차 → 스프링, 속도 오차 → 댐핑, 펜 속도 → 피드포워드
//       // 계수: 프레임 60fps 기준 안정 범위
//       const KP = 28; // 1/s 에 가까운 위치 이득 (속도 = KP * error 형태에 가깝게)
//       const KD = 8; // 감쇠
//       let fvx = pvx; // 피드포워드
//       let fvy = pvy;
//       if (td > 1e-4) {
//         // 목표 상대 속도: 오차에 비례하되 상한
//         const pull = Math.min(C.MAX_SPEED * 0.9, KP * td);
//         fvx += (tdx / td) * pull;
//         fvy += (tdy / td) * pull;
//       }
//       // 현재 구슬 속도에 대한 감쇠 (진동 억제)
//       fvx -= vx * (KD * dt);
//       fvy -= vy * (KD * dt);

//       // 속도 상한
//       let fsp = Math.sqrt(fvx * fvx + fvy * fvy);
//       if (fsp > C.MAX_SPEED) {
//         fvx = (fvx / fsp) * C.MAX_SPEED;
//         fvy = (fvy / fsp) * C.MAX_SPEED;
//         fsp = C.MAX_SPEED;
//       }

//       // 서브스텝 적분 + 앵커 기반 벽 처리
//       if (wallCount > 0 && reach > 0) {
//         let remaining = dt;
//         const maxIter = C.MAX_FOLLOW_STEPS;
//         for (let iter = 0; iter < maxIter && remaining > 1e-5; iter++) {
//           const spd = Math.sqrt(fvx * fvx + fvy * fvy);
//           if (spd < VEL_DEAD * 0.25 && td <= POS_DEAD * 2) {
//             fvx = 0;
//             fvy = 0;
//             break;
//           }
//           const stepDt = Math.min(remaining, step / Math.max(spd, 1));
//           const prevX = bx;
//           const prevY = by;
//           const nx0 = bx + fvx * stepDt;
//           const ny0 = by + fvy * stepDt;
//           // 직전 위치를 앵커로 전달 → 다른 통로 점프 차단
//           const res = clampToBoardAndWalls(s, nx0, ny0, r, prevX, prevY);

//           // 충돌음용 기록 (속도를 바꾸기 전 값)
//           trackHits(s, acc, res, fvx, fvy);

//           // ATTACHED: 튕기지 않고 법선 침투 속도만 제거 (슬라이드)
//           if (res.wallHit) {
//             const vn = fvx * res.wallNx + fvy * res.wallNy;
//             if (vn < 0) {
//               fvx -= vn * res.wallNx;
//               fvy -= vn * res.wallNy;
//             }
//           }
//           if (res.edgeNx !== 0) {
//             const vn = fvx * res.edgeNx;
//             if (vn < 0) fvx -= vn * res.edgeNx;
//           }
//           if (res.edgeNy !== 0) {
//             const vn = fvy * res.edgeNy;
//             if (vn < 0) fvy -= vn * res.edgeNy;
//           }

//           // 한 스텝 이동 거리 하드 캡 (순간이동 2차 방어)
//           const mdx = res.x - prevX;
//           const mdy = res.y - prevY;
//           const md = Math.sqrt(mdx * mdx + mdy * mdy);
//           const maxMove = step * 1.5;
//           if (md > maxMove) {
//             bx = prevX + (mdx / md) * maxMove;
//             by = prevY + (mdy / md) * maxMove;
//             const fix = clampToBoardAndWalls(s, bx, by, r, prevX, prevY);
//             bx = fix.x;
//             by = fix.y;
//           } else {
//             bx = res.x;
//             by = res.y;
//           }
//           remaining -= stepDt;
//         }
//       } else {
//         // Level 1: 벽 없음
//         bx += fvx * dt;
//         by += fvy * dt;
//         const res = clampToBoardAndWalls(s, bx, by, r);
//         trackHits(s, acc, res, fvx, fvy);
//         bx = res.x;
//         by = res.y;
//       }

//       // 분리 판정
//       const distToTip = distance(bx, by, tip.x, tip.y);
//       if (distToTip > C.DETACH_DISTANCE) {
//         s.ballMode.value = BallMode.RELEASED;
//         let rvx = fvx * 0.85;
//         let rvy = fvy * 0.85;
//         const rsp = Math.sqrt(rvx * rvx + rvy * rvy);
//         if (rsp > C.MAX_RELEASE_SPEED) {
//           rvx = (rvx / rsp) * C.MAX_RELEASE_SPEED;
//           rvy = (rvy / rsp) * C.MAX_RELEASE_SPEED;
//         }
//         s.ballVX.value = rvx;
//         s.ballVY.value = rvy;
//       } else {
//         // 부착 중: 다음 프레임 PD / 분리용으로 속도 유지
//         // 단, 거의 정지 상태면 0으로 스냅해 잔떨림 제거
//         const fsp2 = Math.sqrt(fvx * fvx + fvy * fvy);
//         if (fsp2 < VEL_DEAD && td < POS_DEAD * 3) {
//           s.ballVX.value = 0;
//           s.ballVY.value = 0;
//         } else {
//           s.ballVX.value = fvx;
//           s.ballVY.value = fvy;
//         }
//       }
//     }
//   } else {
//     // ── 4) 자유/분리 상태: 자기력 → 가속 → 속도 → 위치 ──
//     if (active) {
//       const d = distance(tip.x, tip.y, bx, by);
//       if (d <= C.ATTACH_DISTANCE) {
//         // 부착! 현재의 상대 위치를 기억해 두고 거기서부터 빨려 들어간다
//         // 단, 벽에 막혀 있지 않은 경우에만 (이미 통로 안이어야 함)
//         s.ballMode.value = BallMode.ATTACHED;
//         s.attachOffX.value = bx - tip.x;
//         s.attachOffY.value = by - tip.y;
//         s.ballVX.value = 0;
//         s.ballVY.value = 0;
//         s.ballX.value = bx;
//         s.ballY.value = by;
//         return; // 다음 프레임부터 부착 계산
//       }
//       if (d < C.MAGNET_RANGE && d > 0.001) {
//         const a = magnetAccel(d);
//         vx += ((tip.x - bx) / d) * a * dt;
//         vy += ((tip.y - by) / d) * a * dt;
//       }
//     }

//     // 마찰(감속): 프레임 속도와 무관하게 같은 느낌
//     const damp = Math.exp(-C.FRICTION * dt);
//     vx *= damp;
//     vy *= damp;

//     // 최대 속도 제한
//     const sp = Math.sqrt(vx * vx + vy * vy);
//     if (sp > C.MAX_SPEED) {
//       vx = (vx / sp) * C.MAX_SPEED;
//       vy = (vy / sp) * C.MAX_SPEED;
//     }
//     // 아주 느려지면 완전히 멈춤
//     if (sp < 4) {
//       vx = 0;
//       vy = 0;
//       if (s.ballMode.value === BallMode.RELEASED)
//         s.ballMode.value = BallMode.FREE;
//       // 정지해도 통로 밖으로 나가지 않게 보정
//       const idle = clampToBoardAndWalls(s, bx, by, r);
//       bx = idle.x;
//       by = idle.y;
//     }

//     // 연속 충돌(Swept): 한 번에 step 이상 움직이지 않고 매 걸음마다 벽 보정
//     // 빠른 이동에도 벽을 뚫지 않도록 남은 시간을 나눠 이동
//     let remaining = dt;
//     if (wallCount > 0 && reach > 0) {
//       const maxIter = C.MAX_FOLLOW_STEPS;
//       for (let iter = 0; iter < maxIter && remaining > 1e-5; iter++) {
//         const spd = Math.sqrt(vx * vx + vy * vy);
//         if (spd < 0.5) {
//           vx = 0;
//           vy = 0;
//           break;
//         }
//         // 이번 걸음에서 이동할 거리 (최대 step px)
//         const stepDt = Math.min(remaining, step / spd);
//         const prevX = bx;
//         const prevY = by;
//         const nx0 = bx + vx * stepDt;
//         const ny0 = by + vy * stepDt;
//         const res = clampToBoardAndWalls(s, nx0, ny0, r, prevX, prevY);
//         // 충돌음용 기록 (반발 적용 전 속도)
//         trackHits(s, acc, res, vx, vy);
//         // 부딪히면 법선 방향 속도만 반발 → 접선 속도는 남아 벽을 따라 미끄러짐
//         const bounced = applyCollisionResponse(vx, vy, res);
//         vx = bounced.vx;
//         vy = bounced.vy;
//         // 한 스텝 이동 상한 (다른 통로 점프 2차 방어)
//         const mdx = res.x - prevX;
//         const mdy = res.y - prevY;
//         const md = Math.sqrt(mdx * mdx + mdy * mdy);
//         const maxMove = step * 1.5;
//         if (md > maxMove) {
//           bx = prevX + (mdx / md) * maxMove;
//           by = prevY + (mdy / md) * maxMove;
//           const fix = clampToBoardAndWalls(s, bx, by, r, prevX, prevY);
//           bx = fix.x;
//           by = fix.y;
//         } else {
//           bx = res.x;
//           by = res.y;
//         }
//         remaining -= stepDt;
//       }
//     } else {
//       // 벽 없음: 한 번에 이동 후 보드 경계만
//       bx += vx * dt;
//       by += vy * dt;
//       const res = clampToBoardAndWalls(s, bx, by, r);
//       trackHits(s, acc, res, vx, vy);
//       const bounced = applyCollisionResponse(vx, vy, res);
//       vx = bounced.vx;
//       vy = bounced.vy;
//       bx = res.x;
//       by = res.y;
//     }

//     s.ballVX.value = vx;
//     s.ballVY.value = vy;
//   }

//   // 최종 위치 확정 (항상 보드 안 + 벽 안)
//   const final = clampToBoardAndWalls(s, bx, by, r);
//   s.ballX.value = final.x;
//   s.ballY.value = final.y;

//   // 충돌음 이벤트 확정 (ATTACHED 만 접촉 유지 시간을 둔다)
//   commitImpact(
//     s,
//     acc,
//     dt,
//     s.ballMode.value === BallMode.ATTACHED ? CONTACT_GRACE_ATTACHED : 0.0001,
//   );
// }

// // ═══════════════════════════════════════════════════════════════
// // 막대 장애물 (Level 13 전용)
// //
// // 막대 = 중앙 자석 좌석(obstacleX/Y)에서 고정 방향(obstacleDirX/Y)으로 뻗은 둥근 막대. 회전하지 않고 평행이동만 한다.
// // 쇠구슬 물리(stepBallPhysics)는 건드리지 않고, 그 "뒤에" 막대 단계를 덧붙인다.
// // obstacleEnabled === 0 인 레벨(Level 1~12)은 아래 함수가 한 줄도 실행되지 않는다.
// //
// // 규칙
// //  - 자석 반응은 "자석 끝 ↔ 중앙 좌석" 사이에만 있다. 막대 몸체/끝은 펜을 끌어당기지 않고, 쇠구슬과도 자석 반응이 없다.
// //  - 막대의 위치는 자석펜(과 자기 관성)으로만 바뀐다. 쇠구슬이 막대를 밀거나 끌지 못한다 (막대는 쇠구슬에게 벽처럼 단단하다).
// //  - 막대는 쇠구슬을 밀 수 있다. 쇠구슬은 벽과 보드 경계를 계속 지킨다. 밀 수 없으면(쇠구슬이 벽에 막힘) 막대가 멈춘다.
// //
// // 한 프레임의 순서
// //   1) 쇠구슬 이동 (기존 코드 그대로)
// //   2) 쇠구슬이 움직여서 막대와 겹쳤으면 쇠구슬을 막대 밖으로 되돌림
// //   3) 막대 이동 (작은 걸음마다: 벽 검사/슬라이딩 → 쇠구슬과 겹침 해소 → 속도 반응)
// // ═══════════════════════════════════════════════════════════════

// /** 막대(좌석 위치 cx, cy)가 보드 안이고 통로 안에 완전히 들어가는가. 몸체와 양 끝을 모두 본다 */
// function barFits(s: PhysicsShared, cx: number, cy: number): boolean {
//   "worklet";
//   const hl = s.obstacleHalfLength.value;
//   const ht = s.obstacleHalfThickness.value;
//   const dx = s.obstacleDirX.value;
//   const dy = s.obstacleDirY.value;
//   const core = hl - ht;
//   const ex = Math.abs(dx) * core + ht;
//   const ey = Math.abs(dy) * core + ht;
//   if (
//     cx - ex < 0 ||
//     cy - ey < 0 ||
//     cx + ex > s.boardW.value ||
//     cy + ey > s.boardH.value
//   )
//     return false;
//   const count = s.wallCount.value;
//   if (count <= 0) return true;
//   return segmentInsideCorridor(
//     s.wallSegs.value,
//     count,
//     s.obstacleWallReach.value,
//     cx - dx * core,
//     cy - dy * core,
//     cx + dx * core,
//     cy + dy * core,
//   );
// }

// /** (x, y) 에서 (dx, dy) 만큼 가려 할 때 막대가 들어맞는 가장 먼 비율 t (0~1). 이분 탐색 */
// function barAdvanceFraction(
//   s: PhysicsShared,
//   x: number,
//   y: number,
//   dx: number,
//   dy: number,
// ): number {
//   "worklet";
//   if (barFits(s, x + dx, y + dy)) return 1;
//   let lo = 0;
//   let hi = 1;
//   for (let i = 0; i < 7; i++) {
//     const mid = (lo + hi) * 0.5;
//     if (barFits(s, x + dx * mid, y + dy * mid)) lo = mid;
//     else hi = mid;
//   }
//   return lo;
// }

// interface BarMove {
//   x: number;
//   y: number;
//   blockedX: boolean; // x 방향 이동이 벽에 막힘
//   blockedY: boolean;
// }

// /**
//  * 막대를 (x, y) 에서 (dx, dy) 만큼 옮긴다. 벽에 막히면 막힌 만큼만 가고, 막히지 않은 축으로는 계속 미끄러진다.
//  * 이동량은 호출하는 쪽이 BAR_STEP 이하로 나눠서 넘긴다 (벽을 뛰어넘지 못하게).
//  */
// function moveBar(
//   s: PhysicsShared,
//   x: number,
//   y: number,
//   dx: number,
//   dy: number,
// ): BarMove {
//   "worklet";
//   const t = barAdvanceFraction(s, x, y, dx, dy);
//   if (t >= 1) return { x: x + dx, y: y + dy, blockedX: false, blockedY: false };
//   // 대각선 이동이 막힘: 막히기 직전까지 간 뒤 한 축씩 따로 시도 (벽을 따라 미끄러짐)
//   let cx = x + dx * t;
//   let cy = y + dy * t;
//   let blockedX = false;
//   let blockedY = false;
//   if (Math.abs(dx) > 1e-9) {
//     const rx = dx * (1 - t);
//     const tx = barAdvanceFraction(s, cx, cy, rx, 0);
//     cx += rx * tx;
//     if (tx < 1) blockedX = true;
//   }
//   if (Math.abs(dy) > 1e-9) {
//     const ry = dy * (1 - t);
//     const ty = barAdvanceFraction(s, cx, cy, 0, ry);
//     cy += ry * ty;
//     if (ty < 1) blockedY = true;
//   }
//   // 한 축만 움직이는 이동이면 그 축이 막힌 것
//   if (Math.abs(dx) <= 1e-9) blockedX = false;
//   if (Math.abs(dy) <= 1e-9) blockedY = false;
//   return { x: cx, y: cy, blockedX, blockedY };
// }

// /** 라운드 시작/재도전 때 막대를 정해진 자리와 방향에 두고 속도·조작 상태를 전부 지운다 */
// export function resetObstacle(
//   s: PhysicsShared,
//   x: number,
//   y: number,
//   dirX: number,
//   dirY: number,
// ) {
//   "worklet";
//   s.obstacleX.value = x;
//   s.obstacleY.value = y;
//   s.obstacleVX.value = 0;
//   s.obstacleVY.value = 0;
//   s.obstacleDirX.value = dirX;
//   s.obstacleDirY.value = dirY;
//   s.obstacleMode.value = ObstacleMode.FREE;
//   s.obstacleAttachOffX.value = 0;
//   s.obstacleAttachOffY.value = 0;
//   s.penTarget.value = PenTarget.NONE;
// }

// /** 자석 끝이 좌석 중심에서 이 거리 안이면 막대를 잡는다. 막대 길이의 절반을 넘지 않게 제한해서 몸체/끝은 잡히지 않는다 */
// function seatGrabRadius(s: PhysicsShared): number {
//   "worklet";
//   return Math.min(
//     GAME_CONFIG.BAR_SEAT_ATTACH_DISTANCE,
//     s.obstacleHalfLength.value * 0.6,
//   );
// }

// // 주의: Reanimated 워크릿은 "자기보다 위에서 정의된" 함수만 호출할 수 있다 (정의 시점에 캡처되기 때문).
// // 그래서 attachBar 는 이 함수를 호출하는 selectPenTarget / stepObstacle 보다 위에 둔다.
// /** 막대를 자석 끝에 붙인다. 지금의 상대 위치를 기억해 두고 거기서부터 서서히 끌려 들어간다 */
// function attachBar(s: PhysicsShared, tipX: number, tipY: number) {
//   "worklet";
//   s.penTarget.value = PenTarget.OBSTACLE;
//   s.obstacleMode.value = ObstacleMode.ATTACHED;
//   s.obstacleAttachOffX.value = s.obstacleX.value - tipX;
//   s.obstacleAttachOffY.value = s.obstacleY.value - tipY;
//   s.obstacleVX.value = 0;
//   s.obstacleVY.value = 0;
// }

// /**
//  * 터치 시작 때 한 번 호출 (movePen 으로 펜 위치를 정한 직후).
//  * 펜의 "자석 끝" 좌표(getTip, 펜 이미지의 좌상단이나 손가락 위치가 아님)가 무엇에 닿았는지로 조작 대상을 정한다.
//  *  - 막대: 자석 끝이 "중앙 좌석" 안 (몸체나 양 끝은 해당 없음)
//  *  - 쇠구슬: 자석 끝이 구슬 중심에서 ATTACH_DISTANCE 이내 (기존 부착 거리 그대로)
//  *  - 둘 다 닿으면 더 가까운 쪽, 아무것도 안 닿으면 NONE (기존 동작 그대로 + 이후 좌석에 닿으면 막대가 붙을 수 있음)
//  * 한 번 정해진 대상은 손을 뗄 때까지 바뀌지 않는다 (GameBoard 의 onFinalize 에서 NONE 으로 되돌림).
//  */
// export function selectPenTarget(s: PhysicsShared) {
//   "worklet";
//   s.penTarget.value = PenTarget.NONE;
//   if (s.obstacleEnabled.value !== 1 || s.locked.value === 1) return;

//   const C = GAME_CONFIG;
//   const tip = getTip(s.penX.value, s.penY.value);
//   const dBall = distance(tip.x, tip.y, s.ballX.value, s.ballY.value);
//   const dSeat = distance(tip.x, tip.y, s.obstacleX.value, s.obstacleY.value);
//   const seatR = seatGrabRadius(s);
//   const hitBall = dBall <= C.ATTACH_DISTANCE;
//   const hitSeat = dSeat <= seatR;

//   if (hitSeat && (!hitBall || dSeat / seatR < dBall / C.ATTACH_DISTANCE)) {
//     attachBar(s, tip.x, tip.y);
//   } else if (hitBall) {
//     s.penTarget.value = PenTarget.BALL;
//   }
// }

// interface ContactResult {
//   touched: boolean;
//   jammed: boolean;
//   nx: number; // 막대(가장 가까운 점) → 쇠구슬 방향 법선
//   ny: number;
//   ballBlocked: boolean; // 쇠구슬이 벽/보드 테두리에 막혀 더 못 밀림
// }

// /** 쇠구슬 중심에서 막대 중심축까지의 최근접점과 거리 */
// function ballToBar(s: PhysicsShared, bx: number, by: number) {
//   "worklet";
//   const hl = s.obstacleHalfLength.value;
//   const ht = s.obstacleHalfThickness.value;
//   const dx = s.obstacleDirX.value;
//   const dy = s.obstacleDirY.value;
//   const core = hl - ht;
//   const cx = s.obstacleX.value;
//   const cy = s.obstacleY.value;
//   let u = (bx - cx) * dx + (by - cy) * dy;
//   u = u < -core ? -core : u > core ? core : u;
//   const px = cx + dx * u;
//   const py = cy + dy * u;
//   const ex = bx - px;
//   const ey = by - py;
//   return { px, py, ex, ey, d: Math.sqrt(ex * ex + ey * ey) };
// }

// /**
//  * 쇠구슬 ↔ 막대 겹침 해소 (위치). 막대는 움직이지 않고 "쇠구슬만" 막대 밖으로 밀려난다.
//  *  - 쇠구슬은 벽/보드 경계(clampToBoardAndWalls)를 지키면서 밀려난다
//  *  - 벽에 막혀 다 못 밀려나면(쇠구슬이 막대와 벽 사이에 낌) 두 물체를 이동 "직전" 위치(prev)로 되돌린다 → 파고들지 않는다
//  *  - ballImmovable: 쇠구슬이 자석에 붙어 펜이 위치를 정하고 있고, 움직이는 쪽이 막대인 경우. 쇠구슬을 밀 수 없으므로 바로 끼임 처리
//  */
// function separateBallBar(
//   s: PhysicsShared,
//   prevBX: number,
//   prevBY: number,
//   prevBarX: number,
//   prevBarY: number,
//   ballImmovable: boolean,
// ): ContactResult {
//   "worklet";
//   const C = GAME_CONFIG;
//   const rB = s.ballRadius.value > 0 ? s.ballRadius.value : C.BALL_RADIUS;
//   const minD = rB + s.obstacleHalfThickness.value;
//   const out: ContactResult = {
//     touched: false,
//     jammed: false,
//     nx: 0,
//     ny: 0,
//     ballBlocked: false,
//   };

//   for (let i = 0; i < 4; i++) {
//     const bx = s.ballX.value;
//     const by = s.ballY.value;
//     const c = ballToBar(s, bx, by);
//     if (c.d >= minD) break;
//     out.touched = true;

//     if (c.d > 1e-6) {
//       out.nx = c.ex / c.d;
//       out.ny = c.ey / c.d;
//     } else {
//       // 중심이 정확히 막대 중심축 위: 직전 위치 쪽, 그것도 없으면 막대에 수직인 방향
//       const pc = ballToBar(s, prevBX, prevBY);
//       if (pc.d > 1e-6) {
//         out.nx = pc.ex / pc.d;
//         out.ny = pc.ey / pc.d;
//       } else {
//         out.nx = -s.obstacleDirY.value;
//         out.ny = s.obstacleDirX.value;
//       }
//     }
//     if (ballImmovable) {
//       out.ballBlocked = true;
//       break;
//     }
//     const pen = minD - c.d + C.OBSTACLE_SEPARATION_SLOP;
//     const r = clampToBoardAndWalls(
//       s,
//       bx + out.nx * pen,
//       by + out.ny * pen,
//       rB,
//       bx,
//       by,
//     );
//     if (
//       Math.sqrt((r.x - bx) * (r.x - bx) + (r.y - by) * (r.y - by)) <
//       pen * 0.9
//     )
//       out.ballBlocked = true;
//     s.ballX.value = r.x;
//     s.ballY.value = r.y;
//     if (out.ballBlocked) break;
//   }

//   // 아직 겹쳐 있으면 끼임 → 이동 전 위치로 되돌린다
//   if (out.touched) {
//     const c = ballToBar(s, s.ballX.value, s.ballY.value);
//     if (c.d < minD - 0.05) {
//       s.ballX.value = prevBX;
//       s.ballY.value = prevBY;
//       s.obstacleX.value = prevBarX;
//       s.obstacleY.value = prevBarY;
//       out.jammed = true;
//       out.ballBlocked = true;
//     }
//   }
//   return out;
// }

// /**
//  * 접촉 속도 반응. 막대는 쇠구슬에게 벽처럼 단단하다 (막대의 속도는 쇠구슬 때문에 바뀌지 않는다).
//  *  - 쇠구슬이 막대 쪽으로 다가오는 중이면(상대 속도 vrel < 0) 막대와 같은 속도로 따라가며 살짝 튕겨 나간다:
//  *      v_ball += -(1 + e) * vrel * n         (vrel = (v_ball - v_bar)·n)
//  *    막대가 쇠구슬 쪽으로 움직이면 쇠구슬은 막대 속도보다 조금 더 빨리 밀려나가 곧 떨어진다 → 끌고 다니는 동작 없음
//  *  - 쇠구슬이 막혀서 못 밀리면 자석이 쥔 막대의 "쇠구슬 쪽으로 향하는 속도"만 없애 옆으로 미끄러지게 한다
//  */
// function applyBarContactVelocity(s: PhysicsShared, c: ContactResult) {
//   "worklet";
//   const C = GAME_CONFIG;
//   const ballHeld = s.ballMode.value === BallMode.ATTACHED;
//   const vox = s.obstacleVX.value;
//   const voy = s.obstacleVY.value;

//   if (c.ballBlocked) {
//     // 쇠구슬을 밀 수 없는 접촉 → 막대가 쇠구슬 쪽으로 가던 속도 제거
//     const von = vox * c.nx + voy * c.ny;
//     if (von > 0) {
//       s.obstacleVX.value = vox - von * c.nx;
//       s.obstacleVY.value = voy - von * c.ny;
//     }
//     return;
//   }
//   if (ballHeld) return; // 자석이 쥔 쇠구슬의 속도는 펜 추종 제어기가 정한다

//   const vbx = s.ballVX.value;
//   const vby = s.ballVY.value;
//   const vrel = (vbx - vox) * c.nx + (vby - voy) * c.ny;
//   if (vrel >= 0) return; // 이미 멀어지는 중

//   let nvx = vbx - (1 + C.OBSTACLE_BALL_RESTITUTION) * vrel * c.nx;
//   let nvy = vby - (1 + C.OBSTACLE_BALL_RESTITUTION) * vrel * c.ny;
//   const nsp = Math.sqrt(nvx * nvx + nvy * nvy);
//   if (nsp > C.MAX_SPEED) {
//     nvx = (nvx / nsp) * C.MAX_SPEED;
//     nvy = (nvy / nsp) * C.MAX_SPEED;
//   }
//   s.ballVX.value = nvx;
//   s.ballVY.value = nvy;
//   // 정지 중이던 구슬이 밀려서 움직이기 시작하면 RELEASED 로 (FREE 와 물리는 같음)
//   if (s.ballMode.value === BallMode.FREE) s.ballMode.value = BallMode.RELEASED;
// }

// /** 막대나 쇠구슬이 움직인 뒤의 접촉 처리: 위치 보정 → 속도 반응 */
// function resolveBallBarContact(
//   s: PhysicsShared,
//   prevBX: number,
//   prevBY: number,
//   prevBarX: number,
//   prevBarY: number,
//   barMoved: boolean,
// ) {
//   "worklet";
//   const c = separateBallBar(
//     s,
//     prevBX,
//     prevBY,
//     prevBarX,
//     prevBarY,
//     barMoved && s.ballMode.value === BallMode.ATTACHED,
//   );
//   if (!c.touched) return;
//   applyBarContactVelocity(s, c);
// }

// /** 막대 한 스텝: 자석 부착 이동 / 놓은 뒤 관성 이동. 작은 걸음마다 벽 검사와 쇠구슬 접촉을 처리한다 */
// function stepObstacle(s: PhysicsShared, dt: number) {
//   "worklet";
//   const C = GAME_CONFIG;
//   const tip = getTip(s.penX.value, s.penY.value);

//   // ── 0) 아직 아무것도 잡지 않은 채(NONE) 자석 끝이 중앙 좌석에 닿으면 막대가 붙는다 (쇠구슬이 붙어 있거나 잡힌 상태가 아닐 때만) ──
//   if (
//     s.penActive.value === 1 &&
//     s.penTarget.value === PenTarget.NONE &&
//     s.obstacleMode.value !== ObstacleMode.ATTACHED &&
//     s.ballMode.value !== BallMode.ATTACHED &&
//     distance(tip.x, tip.y, s.obstacleX.value, s.obstacleY.value) <=
//       seatGrabRadius(s)
//   ) {
//     attachBar(s, tip.x, tip.y);
//   }

//   const active =
//     s.penActive.value === 1 && s.penTarget.value === PenTarget.OBSTACLE;

//   // ── 1) 손을 뗐다 → 분리 (쇠구슬과 같은 관성 규칙) ──
//   if (!active && s.obstacleMode.value === ObstacleMode.ATTACHED) {
//     let vx = s.penVX.value * C.RELEASE_INERTIA;
//     let vy = s.penVY.value * C.RELEASE_INERTIA;
//     const sp = Math.sqrt(vx * vx + vy * vy);
//     if (sp > C.MAX_RELEASE_SPEED) {
//       vx = (vx / sp) * C.MAX_RELEASE_SPEED;
//       vy = (vy / sp) * C.MAX_RELEASE_SPEED;
//     }
//     s.obstacleVX.value = vx;
//     s.obstacleVY.value = vy;
//     s.obstacleMode.value = ObstacleMode.RELEASED;
//   }

//   const step = C.BAR_STEP;

//   if (s.obstacleMode.value === ObstacleMode.ATTACHED) {
//     // ── 2) 부착: 쇠구슬과 같은 PD 추종. 막대는 막힌 방향으로는 못 가고 열린 방향으로 미끄러진다 ──
//     const decay = Math.exp(-C.ATTACH_SNAP_RATE * dt);
//     const offX = s.obstacleAttachOffX.value * decay;
//     const offY = s.obstacleAttachOffY.value * decay;
//     s.obstacleAttachOffX.value = offX;
//     s.obstacleAttachOffY.value = offY;

//     let ox = s.obstacleX.value;
//     let oy = s.obstacleY.value;
//     const tdx = tip.x + offX - ox;
//     const tdy = tip.y + offY - oy;
//     const td = Math.sqrt(tdx * tdx + tdy * tdy);

//     let pvx = s.penVX.value;
//     let pvy = s.penVY.value;
//     const penSp = Math.sqrt(pvx * pvx + pvy * pvy);
//     if (penSp < 15) {
//       pvx = 0;
//       pvy = 0;
//     }

//     const POS_DEAD = 1.5;
//     const VEL_DEAD = 18;

//     // 펜이 멈췄고 목표에 거의 도착: 속도 0 (펜을 움직이지 않으면 막대도 움직이지 않는다)
//     if (td <= POS_DEAD && penSp < 15) {
//       s.obstacleVX.value = 0;
//       s.obstacleVY.value = 0;
//       return;
//     }

//     const KP = 28;
//     const KD = 8;
//     let fvx = pvx;
//     let fvy = pvy;
//     if (td > 1e-4) {
//       const pull = Math.min(C.MAX_SPEED * 0.9, KP * td);
//       fvx += (tdx / td) * pull;
//       fvy += (tdy / td) * pull;
//     }
//     fvx -= s.obstacleVX.value * (KD * dt);
//     fvy -= s.obstacleVY.value * (KD * dt);
//     const fsp = Math.sqrt(fvx * fvx + fvy * fvy);
//     if (fsp > C.MAX_SPEED) {
//       fvx = (fvx / fsp) * C.MAX_SPEED;
//       fvy = (fvy / fsp) * C.MAX_SPEED;
//     }

//     let remaining = dt;
//     for (let iter = 0; iter < C.MAX_FOLLOW_STEPS && remaining > 1e-5; iter++) {
//       const spd = Math.sqrt(fvx * fvx + fvy * fvy);
//       if (spd < VEL_DEAD * 0.25 && td <= POS_DEAD * 2) {
//         fvx = 0;
//         fvy = 0;
//         break;
//       }
//       const stepDt = Math.min(remaining, step / Math.max(spd, 1));
//       const prevX = ox;
//       const prevY = oy;
//       const m = moveBar(s, ox, oy, fvx * stepDt, fvy * stepDt);
//       // 막힌 방향 속도 제거 (벽에서 튕기지 않고 미끄러짐)
//       if (m.blockedX) fvx = 0;
//       if (m.blockedY) fvy = 0;

//       s.obstacleX.value = m.x;
//       s.obstacleY.value = m.y;
//       s.obstacleVX.value = fvx;
//       s.obstacleVY.value = fvy;
//       resolveBallBarContact(
//         s,
//         s.ballX.value,
//         s.ballY.value,
//         prevX,
//         prevY,
//         true,
//       );
//       ox = s.obstacleX.value;
//       oy = s.obstacleY.value;
//       fvx = s.obstacleVX.value;
//       fvy = s.obstacleVY.value;
//       remaining -= stepDt;
//     }

//     // 자석이 막대를 놓침 (벽/쇠구슬에 막혀 자석 끝과 너무 멀어짐)
//     if (distance(ox, oy, tip.x, tip.y) > C.DETACH_DISTANCE) {
//       s.obstacleMode.value = ObstacleMode.RELEASED;
//       let rvx = fvx * 0.85;
//       let rvy = fvy * 0.85;
//       const rsp = Math.sqrt(rvx * rvx + rvy * rvy);
//       if (rsp > C.MAX_RELEASE_SPEED) {
//         rvx = (rvx / rsp) * C.MAX_RELEASE_SPEED;
//         rvy = (rvy / rsp) * C.MAX_RELEASE_SPEED;
//       }
//       s.obstacleVX.value = rvx;
//       s.obstacleVY.value = rvy;
//     } else {
//       const fsp2 = Math.sqrt(fvx * fvx + fvy * fvy);
//       if (fsp2 < VEL_DEAD && td < POS_DEAD * 3) {
//         s.obstacleVX.value = 0;
//         s.obstacleVY.value = 0;
//       } else {
//         s.obstacleVX.value = fvx;
//         s.obstacleVY.value = fvy;
//       }
//     }
//     return;
//   }

//   // ── 3) 자유/놓은 뒤: 마찰 → 관성 이동 (벽에서 튕김). 막대는 쇠구슬 때문에 움직이지 않는다 ──
//   let ox = s.obstacleX.value;
//   let oy = s.obstacleY.value;
//   let vx = s.obstacleVX.value;
//   let vy = s.obstacleVY.value;

//   // 무거워서 쇠구슬보다 훨씬 빨리 멈춘다
//   const damp = Math.exp(-C.BAR_FRICTION * dt);
//   vx *= damp;
//   vy *= damp;
//   const sp = Math.sqrt(vx * vx + vy * vy);
//   if (sp > C.MAX_SPEED) {
//     vx = (vx / sp) * C.MAX_SPEED;
//     vy = (vy / sp) * C.MAX_SPEED;
//   }
//   if (sp < 12) {
//     vx = 0;
//     vy = 0;
//     if (s.obstacleMode.value === ObstacleMode.RELEASED) {
//       s.obstacleMode.value = ObstacleMode.FREE;
//     }
//   }
//   s.obstacleVX.value = vx;
//   s.obstacleVY.value = vy;

//   let remaining = dt;
//   for (let iter = 0; iter < C.MAX_FOLLOW_STEPS && remaining > 1e-5; iter++) {
//     vx = s.obstacleVX.value;
//     vy = s.obstacleVY.value;
//     const spd = Math.sqrt(vx * vx + vy * vy);
//     if (spd < 0.5) {
//       s.obstacleVX.value = 0;
//       s.obstacleVY.value = 0;
//       break;
//     }
//     const stepDt = Math.min(remaining, step / spd);
//     const prevX = ox;
//     const prevY = oy;
//     const m = moveBar(s, ox, oy, vx * stepDt, vy * stepDt);
//     // 막대는 무겁다: 벽에 부딪혀도 튕기지 않고, 막힌 방향의 속도만 없어진다 (열린 방향으로는 계속 미끄러진다)
//     if (m.blockedX) vx = 0;
//     if (m.blockedY) vy = 0;
//     s.obstacleX.value = m.x;
//     s.obstacleY.value = m.y;
//     s.obstacleVX.value = vx;
//     s.obstacleVY.value = vy;
//     resolveBallBarContact(s, s.ballX.value, s.ballY.value, prevX, prevY, true);
//     ox = s.obstacleX.value;
//     oy = s.obstacleY.value;
//     remaining -= stepDt;
//   }
// }

// /**
//  * 물리 한 스텝. 프레임마다 실제 경과 시간(dt, 초)을 넣어서 호출한다.
//  *  - 막대가 없는 레벨: 기존 쇠구슬 물리만 (stepBallPhysics 와 완전히 같다)
//  *  - Level 13: 쇠구슬 → 겹침 해소 → 막대 순서
//  */
// export function stepPhysics(s: PhysicsShared, rawDt: number) {
//   "worklet";
//   if (s.obstacleEnabled.value !== 1) {
//     stepBallPhysics(s, rawDt);
//     return;
//   }
//   const dt = Math.min(rawDt, GAME_CONFIG.MAX_DT);
//   if (dt <= 0) return;

//   const ballStartX = s.ballX.value;
//   const ballStartY = s.ballY.value;
//   stepBallPhysics(s, rawDt);

//   // 쇠구슬이 자석으로 붙었다면 이번 터치의 대상은 쇠구슬로 확정 (이후 막대로 바뀌지 않는다)
//   if (
//     s.penActive.value === 1 &&
//     s.penTarget.value === PenTarget.NONE &&
//     s.ballMode.value === BallMode.ATTACHED
//   ) {
//     s.penTarget.value = PenTarget.BALL;
//   }

//   // 쇠구슬이 움직여서 막대와 겹쳤다면 쇠구슬만 막대 밖으로 되돌린다 (막대는 그대로)
//   resolveBallBarContact(
//     s,
//     ballStartX,
//     ballStartY,
//     s.obstacleX.value,
//     s.obstacleY.value,
//     false,
//   );

//   stepObstacle(s, dt);
// }

import { GAME_CONFIG } from "../../../constants/magnetMaze/gameConfig";
import { clamp, distance } from "./collision";
import { magnetAccel } from "./magneticForce";
import {
  BallMode,
  ObstacleMode,
  PenTarget,
  type PhysicsShared,
} from "./physicsTypes";
import {
  moveWithWalls,
  resolveWalls,
  segmentInsideCorridor,
} from "./wallCollision";

/** 펜 중심(손가락) 좌표 → 자석 끝 좌표 */
export function getTip(penX: number, penY: number) {
  "worklet";
  return {
    x: penX + GAME_CONFIG.TIP_OFFSET_X,
    y: penY + GAME_CONFIG.TIP_OFFSET_Y,
  };
}

/** 손가락(미로 사각형 기준 좌표)이 움직였을 때 펜 위치 갱신. 자석 끝은 미로 + 투명 여유 공간 안으로 제한. */
export function movePen(
  s: PhysicsShared,
  x: number,
  y: number,
  isBegin: boolean,
) {
  "worklet";
  if (s.locked.value === 1) return; // 성공/실패 확정 후에는 조작 차단
  // 자석 "끝"이 보드 안에 머물도록 제한한다. (끝은 손가락보다 위쪽이라, 손가락 기준으로 제한하면
  // 보드 아래쪽 TIP_OFFSET 만큼은 자석 끝이 닿지 못해 그곳의 목적지에 갈 수 없다)
  // 좌표 기준은 "미로 사각형"이다. 투명 여유 공간(penMargin)만큼은 미로 바깥으로도 나갈 수 있다.
  const m = s.penMargin.value;
  const px =
    clamp(x + GAME_CONFIG.TIP_OFFSET_X, -m, s.boardW.value + m) -
    GAME_CONFIG.TIP_OFFSET_X;
  const py =
    clamp(y + GAME_CONFIG.TIP_OFFSET_Y, -m, s.boardH.value + m) -
    GAME_CONFIG.TIP_OFFSET_Y;
  s.penX.value = px;
  s.penY.value = py;
  if (isBegin) {
    // 처음 터치한 순간 속도가 튀지 않도록 기준점을 맞춰 둔다
    const tip = getTip(px, py);
    s.prevTipX.value = tip.x;
    s.prevTipY.value = tip.y;
    s.penVX.value = 0;
    s.penVY.value = 0;
    s.penActive.value = 1;
  }
}

export function resetBall(s: PhysicsShared, x: number, y: number) {
  "worklet";
  s.ballX.value = x;
  s.ballY.value = y;
  s.ballVX.value = 0;
  s.ballVY.value = 0;
  s.ballMode.value = BallMode.FREE;
  s.attachOffX.value = 0;
  s.attachOffY.value = 0;
}

/** 충돌 결과: 위치 보정 + "어디에 부딪혔는지"를 경로 벽과 보드 테두리로 나눠서 돌려준다 */
interface ClampResult {
  x: number;
  y: number;
  /**
   * 경로(미로) 벽에 부딪힘. 법선은 "통로 안쪽"(벽에서 멀어지는 방향)이다.
   * 보드 테두리 법선(edgeNx/edgeNy)과 같은 방향 규칙이라 같은 반응 함수(bounceVelocity)를 쓸 수 있다.
   * (resolveWalls 가 돌려주는 법선은 통로 중심선에서 구슬 쪽, 즉 벽 쪽을 향하므로 부호를 뒤집어 담는다.
   *  예전에는 이 부호를 그대로 써서 벽으로 들어가는 속도(vn > 0)가 반응 조건(vn < 0)에 걸리지 않았고,
   *  Level 2 이후 경로 벽에서는 튕김이 전혀 적용되지 않았다.)
   */
  wallHit: boolean;
  wallNx: number;
  wallNy: number;
  /** 보드 테두리에 부딪힘. 축마다 따로 (모서리에서는 x, y 둘 다 나올 수 있다). 0 = 안 부딪힘 */
  edgeNx: number; // +1 = 왼쪽 테두리, -1 = 오른쪽 테두리
  edgeNy: number; // +1 = 위쪽 테두리, -1 = 아래쪽 테두리
}

/**
 * 보드 경계 + 경로 벽 충돌을 한 번에 적용.
 * 경로 벽이 있으면 중심선 reach 안으로 되돌리고, 없으면 보드 테두리만 처리.
 *
 * 경로 벽 법선과 보드 테두리 법선을 서로 덮어쓰지 않고 따로 돌려준다.
 * (테두리 법선이 경로 벽 법선을 지우거나, 모서리에서 y 법선이 x 법선을 지우던 문제 방지)
 */
function clampToBoardAndWalls(
  s: PhysicsShared,
  x: number,
  y: number,
  r: number,
  anchorX?: number,
  anchorY?: number,
): ClampResult {
  "worklet";
  const segs = s.wallSegs.value;
  const count = s.wallCount.value;
  const reach = s.wallReach.value;

  let cx = x;
  let cy = y;
  let wallHit = false;
  let wallNx = 0;
  let wallNy = 0;
  let edgeNx = 0;
  let edgeNy = 0;

  // 경로 벽 (Level 1 은 count=0 → 스킵)
  // anchor = 직전 구슬 위치 → 다른 통로로 순간이동 방지
  if (count > 0 && reach > 0) {
    const res = resolveWalls(segs, count, reach, cx, cy, anchorX, anchorY);
    cx = res.x;
    cy = res.y;
    wallHit = res.hit;
    wallNx = -res.nx;
    wallNy = -res.ny;
  }

  // 보드 테두리
  const maxX = s.boardW.value - r;
  const maxY = s.boardH.value - r;
  if (cx < r) {
    cx = r;
    edgeNx = 1;
  } else if (cx > maxX) {
    cx = maxX;
    edgeNx = -1;
  }
  if (cy < r) {
    cy = r;
    edgeNy = 1;
  } else if (cy > maxY) {
    cy = maxY;
    edgeNy = -1;
  }

  return { x: cx, y: cy, wallHit, wallNx, wallNy, edgeNx, edgeNy };
}

/**
 * 충돌 속도 반응. 법선 방향 속도만 반전(반발 계수 e)하고, 벽을 따라 흐르는 접선 성분은 그대로 둔다.
 * 이미 벽에서 멀어지는 중(vn >= 0)이면 건드리지 않는다.
 */
function bounceVelocity(
  vx: number,
  vy: number,
  nx: number,
  ny: number,
  e: number,
): { vx: number; vy: number } {
  "worklet";
  const vn = vx * nx + vy * ny;
  if (vn >= 0) return { vx, vy };
  return { vx: vx - (1 + e) * vn * nx, vy: vy - (1 + e) * vn * ny };
}

/**
 * 한 번의 위치 보정 결과에 대한 속도 반응.
 *  - 보드 테두리: 모든 레벨 공통으로 WALL_BOUNCE (Level 1 의 튕김과 같음). 모서리면 x, y 축 각각 반발.
 *  - 경로 벽: PATH_WALL_BOUNCE (내부 벽 전용, 따로 조절 가능)
 * 위치는 이미 clamp 가 경계 위로 되돌려 놓았으므로, 여기서는 속도만 바꾼다. 위치/속도 처리가 서로 섞이지 않는다.
 */
function applyCollisionResponse(
  vx: number,
  vy: number,
  res: ClampResult,
): { vx: number; vy: number } {
  "worklet";
  const C = GAME_CONFIG;
  let v = { vx, vy };
  if (res.wallHit) {
    v = bounceVelocity(v.vx, v.vy, res.wallNx, res.wallNy, C.PATH_WALL_BOUNCE);
  }
  if (res.edgeNx !== 0) {
    v = bounceVelocity(v.vx, v.vy, res.edgeNx, 0, C.WALL_BOUNCE);
  }
  if (res.edgeNy !== 0) {
    v = bounceVelocity(v.vx, v.vy, 0, res.edgeNy, C.WALL_BOUNCE);
  }
  return v;
}

// ───────────────────────────────────────────────────────────────
// 벽 충돌음 이벤트 (기존 물리는 건드리지 않고, 충돌 결과를 읽어서 기록만 한다)
// ───────────────────────────────────────────────────────────────

/** 한 프레임 동안의 충돌 기록. 서브스텝마다 쌓고, 프레임 끝에서 한 번만 이벤트로 내보낸다 */
interface ImpactAcc {
  touched: boolean; // 이번 프레임에 벽/테두리에 닿았나
  impact: number; // 가장 강한 충돌 속도 (px/s, 법선 방향)
  /** "새 면"(접촉이 없었거나, 소리를 낸 접촉면과 법선이 다른 면)에 대한 가장 강한 충돌. 코너 재충돌 감지용 */
  newImpact: number;
  nx: number; // newImpact 충돌의 법선
  ny: number;
}

/** 이 강도(MAX_SPEED 대비) 미만의 살짝 닿음은 소리를 내지 않고, 접촉으로도 치지 않는다 */
const IMPACT_MIN_INTENSITY = 0.03;
/** ATTACHED 에서 접촉이 끊긴 뒤에도 "계속 붙어 있다"고 보는 시간(초). 벽 따라 이동 중 떨림으로 소리가 반복되는 것 방지 */
const CONTACT_GRACE_ATTACHED = 0.12;
/** 접촉면 법선의 내적이 이 값보다 작으면(= 충분히 다른 방향) "다른 면(코너)"에 새로 부딪힌 것으로 본다 */
const NEW_SURFACE_DOT = 0.5;

function trackImpact(
  s: PhysicsShared,
  acc: ImpactAcc,
  vx: number,
  vy: number,
  nx: number,
  ny: number,
) {
  "worklet";
  acc.touched = true;
  const impact = -(vx * nx + vy * ny); // 벽을 향해 움직일 때만 양수
  if (impact <= 0) return;
  if (impact > acc.impact) acc.impact = impact;

  // 새 면인가? (접촉 중이 아니거나, 소리를 낸 접촉면과 다른 방향의 면)
  let isNewSurface = true;
  if (s.wallContactTime.value > 0) {
    const c = s.wallContactNormals.value;
    isNewSurface =
      nx * c[0] + ny * c[1] < NEW_SURFACE_DOT &&
      nx * c[2] + ny * c[3] < NEW_SURFACE_DOT;
  }
  if (isNewSurface && impact > acc.newImpact) {
    acc.newImpact = impact;
    acc.nx = nx;
    acc.ny = ny;
  }
}

/** 반응(속도 변경)을 적용하기 "직전" 속도로 호출해야 한다 */
function trackHits(
  s: PhysicsShared,
  acc: ImpactAcc,
  res: ClampResult,
  vx: number,
  vy: number,
) {
  "worklet";
  if (res.wallHit) trackImpact(s, acc, vx, vy, res.wallNx, res.wallNy);
  if (res.edgeNx !== 0) trackImpact(s, acc, vx, vy, res.edgeNx, 0);
  if (res.edgeNy !== 0) trackImpact(s, acc, vx, vy, 0, res.edgeNy);
}

/**
 * 프레임 끝에서 호출. 새 충돌일 때만 이벤트 번호를 올린다.
 *  - 새 충돌 = 접촉이 없다가 처음 닿음, 또는 접촉 중이어도 다른 면(코너)에 새로 부딪힘
 *  - 접촉이 유지되는 동안(벽에 밀착/슬라이딩)에는 올리지 않는다
 */
function commitImpact(
  s: PhysicsShared,
  acc: ImpactAcc,
  dt: number,
  graceSec: number,
) {
  "worklet";
  if (!acc.touched) {
    // 접촉 없음 → 유지 시간 감소 (0 이 되면 다음 충돌은 새 충돌)
    if (s.wallContactTime.value > 0) {
      s.wallContactTime.value = Math.max(0, s.wallContactTime.value - dt);
    }
    return;
  }

  const maxSpeed = GAME_CONFIG.MAX_SPEED;
  const newIntensity = Math.min(1, acc.newImpact / maxSpeed);

  if (newIntensity >= IMPACT_MIN_INTENSITY) {
    s.wallCollisionIntensity.value = newIntensity;
    s.wallCollisionEvent.value += 1;
    if (s.wallContactTime.value <= 0) {
      // 접촉이 새로 시작됨 → 기억하던 면 초기화
      s.wallContactNormals.value = [acc.nx, acc.ny, 0, 0, 1];
    } else {
      // 접촉 중 다른 면 추가 → 두 슬롯을 번갈아 덮어씀
      const c = s.wallContactNormals.value;
      const slot = c[4] === 1 ? 1 : 0;
      const next = [c[0], c[1], c[2], c[3], 1 - slot];
      next[slot * 2] = acc.nx;
      next[slot * 2 + 1] = acc.ny;
      s.wallContactNormals.value = next;
    }
    s.wallContactTime.value = graceSec;
  } else if (
    s.wallContactTime.value > 0 ||
    acc.impact / maxSpeed >= IMPACT_MIN_INTENSITY
  ) {
    // 새 충돌은 아니지만 접촉은 계속 유지 중
    s.wallContactTime.value = graceSec;
  }
}

/** 쇠구슬 물리 한 스텝 (기존 로직 그대로). 아래 stepPhysics 가 레벨 설정에 따라 장애물 단계를 덧붙인다. */
function stepBallPhysics(s: PhysicsShared, rawDt: number) {
  "worklet";
  const C = GAME_CONFIG;
  // 프레임이 크게 늦어져도 구슬이 튀지 않도록 dt 상한
  const dt = Math.min(rawDt, C.MAX_DT);
  if (dt <= 0) return;

  // 이번 프레임의 충돌 기록 (충돌음용. 물리 계산에는 영향 없음)
  const acc: ImpactAcc = {
    touched: false,
    impact: 0,
    newImpact: 0,
    nx: 0,
    ny: 0,
  };

  // 장애물을 잡고 있는 동안(penTarget = OBSTACLE)에는 자석이 쇠구슬을 끌어당기지 않는다.
  // 장애물이 없는 레벨은 penTarget 이 항상 NONE 이라 기존과 완전히 같다.
  const active =
    s.penActive.value === 1 &&
    s.penTarget.value !== PenTarget.OBSTACLE &&
    s.penTarget.value !== PenTarget.OBSTACLE_2;
  const tip = getTip(s.penX.value, s.penY.value);
  // 레벨마다 구슬 크기가 다를 수 있음
  const r = s.ballRadius.value > 0 ? s.ballRadius.value : C.BALL_RADIUS;

  // ── 1) 손가락을 뗐다 → 분리 (펜 속도를 약하게 전달) ──
  if (!active && s.ballMode.value === BallMode.ATTACHED) {
    let vx = s.penVX.value * C.RELEASE_INERTIA;
    let vy = s.penVY.value * C.RELEASE_INERTIA;
    const sp = Math.sqrt(vx * vx + vy * vy);
    if (sp > C.MAX_RELEASE_SPEED) {
      vx = (vx / sp) * C.MAX_RELEASE_SPEED;
      vy = (vy / sp) * C.MAX_RELEASE_SPEED;
    }
    s.ballVX.value = vx;
    s.ballVY.value = vy;
    s.ballMode.value = BallMode.RELEASED;
  }

  // ── 2) 자석 끝의 속도 추정 (부드럽게) ──
  const ivx = (tip.x - s.prevTipX.value) / dt;
  const ivy = (tip.y - s.prevTipY.value) / dt;
  const k = Math.min(1, dt * 20);
  s.penVX.value += (ivx - s.penVX.value) * k;
  s.penVY.value += (ivy - s.penVY.value) * k;
  // 입력 거의 없음 → 잔여 속도 빠르게 소멸 (정지 떨림 원인 제거)
  const tipMoved = Math.sqrt(
    (tip.x - s.prevTipX.value) * (tip.x - s.prevTipX.value) +
      (tip.y - s.prevTipY.value) * (tip.y - s.prevTipY.value),
  );
  if (tipMoved < 0.15) {
    s.penVX.value *= Math.exp(-25 * dt);
    s.penVY.value *= Math.exp(-25 * dt);
    if (Math.abs(s.penVX.value) < 8) s.penVX.value = 0;
    if (Math.abs(s.penVY.value) < 8) s.penVY.value = 0;
  }
  s.prevTipX.value = tip.x;
  s.prevTipY.value = tip.y;

  let bx = s.ballX.value;
  let by = s.ballY.value;
  let vx = s.ballVX.value;
  let vy = s.ballVY.value;

  const segs = s.wallSegs.value;
  const wallCount = s.wallCount.value;
  const reach = s.wallReach.value;
  const step = C.COLLISION_STEP;

  // ── 3) 부착 상태: 속도 PD 단일 제어기 ──
  //
  // 점프 원인: 목표 좌표로 moveWithWalls 하면 코너에서 다른 통로 중심선으로 보정됨
  // 진동 원인: 속도 추종 + moveWithWalls 를 한 프레임에 같이 씀
  // 해결: 목표를 향한 PD 속도만 사용 + 서브스텝 적분 + 앵커 기반 벽 슬라이드
  //       정지 데드존으로 잔여 떨림 제거. 분리 시에만 속도 유지.
  if (s.ballMode.value === BallMode.ATTACHED) {
    const decay = Math.exp(-C.ATTACH_SNAP_RATE * dt);
    const ox = s.attachOffX.value * decay;
    const oy = s.attachOffY.value * decay;
    s.attachOffX.value = ox;
    s.attachOffY.value = oy;

    const targetX = tip.x + ox;
    const targetY = tip.y + oy;
    const tdx = targetX - bx;
    const tdy = targetY - by;
    const td = Math.sqrt(tdx * tdx + tdy * tdy);

    // 펜 잔여 속도 정리
    let pvx = s.penVX.value;
    let pvy = s.penVY.value;
    const penSp = Math.sqrt(pvx * pvx + pvy * pvy);
    if (penSp < 15) {
      pvx = 0;
      pvy = 0;
      s.penVX.value = 0;
      s.penVY.value = 0;
    }

    const POS_DEAD = 1.5; // px — 이 안이면 목표에 스냅 후 정지
    const VEL_DEAD = 18; // px/s

    // 완전 정지 조건: 목표 근접 + 펜 정지
    if (td <= POS_DEAD && penSp < 15) {
      bx = targetX;
      by = targetY;
      const clamped = clampToBoardAndWalls(s, bx, by, r, bx, by);
      bx = clamped.x;
      by = clamped.y;
      s.ballVX.value = 0;
      s.ballVY.value = 0;
    } else {
      // PD 추종: 위치 오차 → 스프링, 속도 오차 → 댐핑, 펜 속도 → 피드포워드
      // 계수: 프레임 60fps 기준 안정 범위
      const KP = 28; // 1/s 에 가까운 위치 이득 (속도 = KP * error 형태에 가깝게)
      const KD = 8; // 감쇠
      let fvx = pvx; // 피드포워드
      let fvy = pvy;
      if (td > 1e-4) {
        // 목표 상대 속도: 오차에 비례하되 상한
        const pull = Math.min(C.MAX_SPEED * 0.9, KP * td);
        fvx += (tdx / td) * pull;
        fvy += (tdy / td) * pull;
      }
      // 현재 구슬 속도에 대한 감쇠 (진동 억제)
      fvx -= vx * (KD * dt);
      fvy -= vy * (KD * dt);

      // 속도 상한
      let fsp = Math.sqrt(fvx * fvx + fvy * fvy);
      if (fsp > C.MAX_SPEED) {
        fvx = (fvx / fsp) * C.MAX_SPEED;
        fvy = (fvy / fsp) * C.MAX_SPEED;
        fsp = C.MAX_SPEED;
      }

      // 서브스텝 적분 + 앵커 기반 벽 처리
      if (wallCount > 0 && reach > 0) {
        let remaining = dt;
        const maxIter = C.MAX_FOLLOW_STEPS;
        for (let iter = 0; iter < maxIter && remaining > 1e-5; iter++) {
          const spd = Math.sqrt(fvx * fvx + fvy * fvy);
          if (spd < VEL_DEAD * 0.25 && td <= POS_DEAD * 2) {
            fvx = 0;
            fvy = 0;
            break;
          }
          const stepDt = Math.min(remaining, step / Math.max(spd, 1));
          const prevX = bx;
          const prevY = by;
          const nx0 = bx + fvx * stepDt;
          const ny0 = by + fvy * stepDt;
          // 직전 위치를 앵커로 전달 → 다른 통로 점프 차단
          const res = clampToBoardAndWalls(s, nx0, ny0, r, prevX, prevY);

          // 충돌음용 기록 (속도를 바꾸기 전 값)
          trackHits(s, acc, res, fvx, fvy);

          // ATTACHED: 튕기지 않고 법선 침투 속도만 제거 (슬라이드)
          if (res.wallHit) {
            const vn = fvx * res.wallNx + fvy * res.wallNy;
            if (vn < 0) {
              fvx -= vn * res.wallNx;
              fvy -= vn * res.wallNy;
            }
          }
          if (res.edgeNx !== 0) {
            const vn = fvx * res.edgeNx;
            if (vn < 0) fvx -= vn * res.edgeNx;
          }
          if (res.edgeNy !== 0) {
            const vn = fvy * res.edgeNy;
            if (vn < 0) fvy -= vn * res.edgeNy;
          }

          // 한 스텝 이동 거리 하드 캡 (순간이동 2차 방어)
          const mdx = res.x - prevX;
          const mdy = res.y - prevY;
          const md = Math.sqrt(mdx * mdx + mdy * mdy);
          const maxMove = step * 1.5;
          if (md > maxMove) {
            bx = prevX + (mdx / md) * maxMove;
            by = prevY + (mdy / md) * maxMove;
            const fix = clampToBoardAndWalls(s, bx, by, r, prevX, prevY);
            bx = fix.x;
            by = fix.y;
          } else {
            bx = res.x;
            by = res.y;
          }
          remaining -= stepDt;
        }
      } else {
        // Level 1: 벽 없음
        bx += fvx * dt;
        by += fvy * dt;
        const res = clampToBoardAndWalls(s, bx, by, r);
        trackHits(s, acc, res, fvx, fvy);
        bx = res.x;
        by = res.y;
      }

      // 분리 판정
      const distToTip = distance(bx, by, tip.x, tip.y);
      if (distToTip > C.DETACH_DISTANCE) {
        s.ballMode.value = BallMode.RELEASED;
        let rvx = fvx * 0.85;
        let rvy = fvy * 0.85;
        const rsp = Math.sqrt(rvx * rvx + rvy * rvy);
        if (rsp > C.MAX_RELEASE_SPEED) {
          rvx = (rvx / rsp) * C.MAX_RELEASE_SPEED;
          rvy = (rvy / rsp) * C.MAX_RELEASE_SPEED;
        }
        s.ballVX.value = rvx;
        s.ballVY.value = rvy;
      } else {
        // 부착 중: 다음 프레임 PD / 분리용으로 속도 유지
        // 단, 거의 정지 상태면 0으로 스냅해 잔떨림 제거
        const fsp2 = Math.sqrt(fvx * fvx + fvy * fvy);
        if (fsp2 < VEL_DEAD && td < POS_DEAD * 3) {
          s.ballVX.value = 0;
          s.ballVY.value = 0;
        } else {
          s.ballVX.value = fvx;
          s.ballVY.value = fvy;
        }
      }
    }
  } else {
    // ── 4) 자유/분리 상태: 자기력 → 가속 → 속도 → 위치 ──
    if (active) {
      const d = distance(tip.x, tip.y, bx, by);
      if (d <= C.ATTACH_DISTANCE) {
        // 부착! 현재의 상대 위치를 기억해 두고 거기서부터 빨려 들어간다
        // 단, 벽에 막혀 있지 않은 경우에만 (이미 통로 안이어야 함)
        s.ballMode.value = BallMode.ATTACHED;
        s.attachOffX.value = bx - tip.x;
        s.attachOffY.value = by - tip.y;
        s.ballVX.value = 0;
        s.ballVY.value = 0;
        s.ballX.value = bx;
        s.ballY.value = by;
        return; // 다음 프레임부터 부착 계산
      }
      if (d < C.MAGNET_RANGE && d > 0.001) {
        const a = magnetAccel(d);
        vx += ((tip.x - bx) / d) * a * dt;
        vy += ((tip.y - by) / d) * a * dt;
      }
    }

    // 마찰(감속): 프레임 속도와 무관하게 같은 느낌
    const damp = Math.exp(-C.FRICTION * dt);
    vx *= damp;
    vy *= damp;

    // 최대 속도 제한
    const sp = Math.sqrt(vx * vx + vy * vy);
    if (sp > C.MAX_SPEED) {
      vx = (vx / sp) * C.MAX_SPEED;
      vy = (vy / sp) * C.MAX_SPEED;
    }
    // 아주 느려지면 완전히 멈춤
    if (sp < 4) {
      vx = 0;
      vy = 0;
      if (s.ballMode.value === BallMode.RELEASED)
        s.ballMode.value = BallMode.FREE;
      // 정지해도 통로 밖으로 나가지 않게 보정
      const idle = clampToBoardAndWalls(s, bx, by, r);
      bx = idle.x;
      by = idle.y;
    }

    // 연속 충돌(Swept): 한 번에 step 이상 움직이지 않고 매 걸음마다 벽 보정
    // 빠른 이동에도 벽을 뚫지 않도록 남은 시간을 나눠 이동
    let remaining = dt;
    if (wallCount > 0 && reach > 0) {
      const maxIter = C.MAX_FOLLOW_STEPS;
      for (let iter = 0; iter < maxIter && remaining > 1e-5; iter++) {
        const spd = Math.sqrt(vx * vx + vy * vy);
        if (spd < 0.5) {
          vx = 0;
          vy = 0;
          break;
        }
        // 이번 걸음에서 이동할 거리 (최대 step px)
        const stepDt = Math.min(remaining, step / spd);
        const prevX = bx;
        const prevY = by;
        const nx0 = bx + vx * stepDt;
        const ny0 = by + vy * stepDt;
        const res = clampToBoardAndWalls(s, nx0, ny0, r, prevX, prevY);
        // 충돌음용 기록 (반발 적용 전 속도)
        trackHits(s, acc, res, vx, vy);
        // 부딪히면 법선 방향 속도만 반발 → 접선 속도는 남아 벽을 따라 미끄러짐
        const bounced = applyCollisionResponse(vx, vy, res);
        vx = bounced.vx;
        vy = bounced.vy;
        // 한 스텝 이동 상한 (다른 통로 점프 2차 방어)
        const mdx = res.x - prevX;
        const mdy = res.y - prevY;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        const maxMove = step * 1.5;
        if (md > maxMove) {
          bx = prevX + (mdx / md) * maxMove;
          by = prevY + (mdy / md) * maxMove;
          const fix = clampToBoardAndWalls(s, bx, by, r, prevX, prevY);
          bx = fix.x;
          by = fix.y;
        } else {
          bx = res.x;
          by = res.y;
        }
        remaining -= stepDt;
      }
    } else {
      // 벽 없음: 한 번에 이동 후 보드 경계만
      bx += vx * dt;
      by += vy * dt;
      const res = clampToBoardAndWalls(s, bx, by, r);
      trackHits(s, acc, res, vx, vy);
      const bounced = applyCollisionResponse(vx, vy, res);
      vx = bounced.vx;
      vy = bounced.vy;
      bx = res.x;
      by = res.y;
    }

    s.ballVX.value = vx;
    s.ballVY.value = vy;
  }

  // 최종 위치 확정 (항상 보드 안 + 벽 안)
  const final = clampToBoardAndWalls(s, bx, by, r);
  s.ballX.value = final.x;
  s.ballY.value = final.y;

  // 충돌음 이벤트 확정 (ATTACHED 만 접촉 유지 시간을 둔다)
  commitImpact(
    s,
    acc,
    dt,
    s.ballMode.value === BallMode.ATTACHED ? CONTACT_GRACE_ATTACHED : 0.0001,
  );
}

// ═══════════════════════════════════════════════════════════════
// 막대 장애물 (Level 13 전용)
//
// 막대 = 중앙 자석 좌석(obstacleX/Y)에서 고정 방향(obstacleDirX/Y)으로 뻗은 둥근 막대. 회전하지 않고 평행이동만 한다.
// 쇠구슬 물리(stepBallPhysics)는 건드리지 않고, 그 "뒤에" 막대 단계를 덧붙인다.
// obstacleEnabled === 0 인 레벨(Level 1~12)은 아래 함수가 한 줄도 실행되지 않는다.
//
// 규칙
//  - 자석 반응은 "자석 끝 ↔ 중앙 좌석" 사이에만 있다. 막대 몸체/끝은 펜을 끌어당기지 않고, 쇠구슬과도 자석 반응이 없다.
//  - 막대의 위치는 자석펜(과 자기 관성)으로만 바뀐다. 쇠구슬이 막대를 밀거나 끌지 못한다 (막대는 쇠구슬에게 벽처럼 단단하다).
//  - 막대는 쇠구슬을 밀 수 있다. 쇠구슬은 벽과 보드 경계를 계속 지킨다. 밀 수 없으면(쇠구슬이 벽에 막힘) 막대가 멈춘다.
//
// 한 프레임의 순서
//   1) 쇠구슬 이동 (기존 코드 그대로)
//   2) 쇠구슬이 움직여서 막대와 겹쳤으면 쇠구슬을 막대 밖으로 되돌림
//   3) 막대 이동 (작은 걸음마다: 벽 검사/슬라이딩 → 쇠구슬과 겹침 해소 → 속도 반응)
// ═══════════════════════════════════════════════════════════════

/** 점 (px,py) 와 선분 (ax,ay)-(bx,by) 사이의 거리 */
function pointSegmentDistance(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  "worklet";
  const ex = bx - ax;
  const ey = by - ay;
  const l2 = ex * ex + ey * ey;
  let u = l2 > 0 ? ((px - ax) * ex + (py - ay) * ey) / l2 : 0;
  u = u < 0 ? 0 : u > 1 ? 1 : u;
  const qx = px - (ax + ex * u);
  const qy = py - (ay + ey * u);
  return Math.sqrt(qx * qx + qy * qy);
}

/** 두 선분 (a-b), (c-d) 사이의 최단 거리. 교차하면 0 */
function segmentDistance(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
): number {
  "worklet";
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
  const d1 = pointSegmentDistance(ax, ay, cx, cy, dx, dy);
  const d2 = pointSegmentDistance(bx, by, cx, cy, dx, dy);
  const d3 = pointSegmentDistance(cx, cy, ax, ay, bx, by);
  const d4 = pointSegmentDistance(dx, dy, ax, ay, bx, by);
  return Math.min(Math.min(d1, d2), Math.min(d3, d4));
}

/**
 * 막대(좌석 위치 cx, cy)가 상대 막대(rival)와 겹치는가. (Level 14 에서만 rival 이 있다)
 * 두 막대의 중심축 선분 사이 거리가 두 반두께의 합보다 가까우면 겹친 것이다.
 */
function barOverlapsRival(s: PhysicsShared, cx: number, cy: number): boolean {
  "worklet";
  if (
    s.rivalEnabled === undefined ||
    s.rivalX === undefined ||
    s.rivalY === undefined ||
    s.rivalDirX === undefined ||
    s.rivalDirY === undefined ||
    s.rivalHalfLength === undefined ||
    s.rivalHalfThickness === undefined ||
    s.rivalEnabled.value !== 1
  )
    return false;
  const ht = s.obstacleHalfThickness.value;
  const core = s.obstacleHalfLength.value - ht;
  const dx = s.obstacleDirX.value;
  const dy = s.obstacleDirY.value;
  const rht = s.rivalHalfThickness.value;
  const rcore = s.rivalHalfLength.value - rht;
  const rdx = s.rivalDirX.value;
  const rdy = s.rivalDirY.value;
  const rx = s.rivalX.value;
  const ry = s.rivalY.value;
  const d = segmentDistance(
    cx - dx * core,
    cy - dy * core,
    cx + dx * core,
    cy + dy * core,
    rx - rdx * rcore,
    ry - rdy * rcore,
    rx + rdx * rcore,
    ry + rdy * rcore,
  );
  return d < ht + rht - 1e-6;
}

/** 막대(좌석 위치 cx, cy)가 보드 안이고 통로 안에 완전히 들어가며, 상대 막대와 겹치지 않는가. 몸체와 양 끝을 모두 본다 */
function barFits(s: PhysicsShared, cx: number, cy: number): boolean {
  "worklet";
  const hl = s.obstacleHalfLength.value;
  const ht = s.obstacleHalfThickness.value;
  const dx = s.obstacleDirX.value;
  const dy = s.obstacleDirY.value;
  const core = hl - ht;
  const ex = Math.abs(dx) * core + ht;
  const ey = Math.abs(dy) * core + ht;
  if (
    cx - ex < 0 ||
    cy - ey < 0 ||
    cx + ex > s.boardW.value ||
    cy + ey > s.boardH.value
  )
    return false;
  const count = s.wallCount.value;
  if (
    count > 0 &&
    !segmentInsideCorridor(
      s.wallSegs.value,
      count,
      s.obstacleWallReach.value,
      cx - dx * core,
      cy - dy * core,
      cx + dx * core,
      cy + dy * core,
    )
  )
    return false;
  // 막대끼리는 서로 관통하지 않는다 (상대는 고정된 장애물처럼 취급, 상대를 밀거나 끌지 않는다)
  return !barOverlapsRival(s, cx, cy);
}

/** (x, y) 에서 (dx, dy) 만큼 가려 할 때 막대가 들어맞는 가장 먼 비율 t (0~1). 이분 탐색 */
function barAdvanceFraction(
  s: PhysicsShared,
  x: number,
  y: number,
  dx: number,
  dy: number,
): number {
  "worklet";
  if (barFits(s, x + dx, y + dy)) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 7; i++) {
    const mid = (lo + hi) * 0.5;
    if (barFits(s, x + dx * mid, y + dy * mid)) lo = mid;
    else hi = mid;
  }
  return lo;
}

interface BarMove {
  x: number;
  y: number;
  blockedX: boolean; // x 방향 이동이 벽에 막힘
  blockedY: boolean;
}

/**
 * 막대를 (x, y) 에서 (dx, dy) 만큼 옮긴다. 벽에 막히면 막힌 만큼만 가고, 막히지 않은 축으로는 계속 미끄러진다.
 * 이동량은 호출하는 쪽이 BAR_STEP 이하로 나눠서 넘긴다 (벽을 뛰어넘지 못하게).
 */
function moveBar(
  s: PhysicsShared,
  x: number,
  y: number,
  dx: number,
  dy: number,
): BarMove {
  "worklet";
  const t = barAdvanceFraction(s, x, y, dx, dy);
  if (t >= 1) return { x: x + dx, y: y + dy, blockedX: false, blockedY: false };
  // 대각선 이동이 막힘: 막히기 직전까지 간 뒤 한 축씩 따로 시도 (벽을 따라 미끄러짐)
  let cx = x + dx * t;
  let cy = y + dy * t;
  let blockedX = false;
  let blockedY = false;
  if (Math.abs(dx) > 1e-9) {
    const rx = dx * (1 - t);
    const tx = barAdvanceFraction(s, cx, cy, rx, 0);
    cx += rx * tx;
    if (tx < 1) blockedX = true;
  }
  if (Math.abs(dy) > 1e-9) {
    const ry = dy * (1 - t);
    const ty = barAdvanceFraction(s, cx, cy, 0, ry);
    cy += ry * ty;
    if (ty < 1) blockedY = true;
  }
  // 한 축만 움직이는 이동이면 그 축이 막힌 것
  if (Math.abs(dx) <= 1e-9) blockedX = false;
  if (Math.abs(dy) <= 1e-9) blockedY = false;
  return { x: cx, y: cy, blockedX, blockedY };
}

/** 라운드 시작/재도전 때 막대를 정해진 자리와 방향에 두고 속도·조작 상태를 전부 지운다 */
export function resetObstacle(
  s: PhysicsShared,
  x: number,
  y: number,
  dirX: number,
  dirY: number,
) {
  "worklet";
  s.obstacleX.value = x;
  s.obstacleY.value = y;
  s.obstacleVX.value = 0;
  s.obstacleVY.value = 0;
  s.obstacleDirX.value = dirX;
  s.obstacleDirY.value = dirY;
  s.obstacleMode.value = ObstacleMode.FREE;
  s.obstacleAttachOffX.value = 0;
  s.obstacleAttachOffY.value = 0;
  s.penTarget.value = PenTarget.NONE;
}

/** 이 뷰가 다루는 막대를 잡았을 때의 PenTarget 값 (막대 1 = OBSTACLE, 막대 2 = OBSTACLE_2) */
function barTargetOf(s: PhysicsShared): number {
  "worklet";
  return s.barTarget !== undefined ? s.barTarget : PenTarget.OBSTACLE;
}

/** 자석 끝이 좌석 중심에서 이 거리 안이면 막대를 잡는다. 막대 길이의 절반을 넘지 않게 제한해서 몸체/끝은 잡히지 않는다 */
function seatGrabRadius(s: PhysicsShared): number {
  "worklet";
  return Math.min(
    GAME_CONFIG.BAR_SEAT_ATTACH_DISTANCE,
    s.obstacleHalfLength.value * 0.6,
  );
}

// 주의: Reanimated 워크릿은 "자기보다 위에서 정의된" 함수만 호출할 수 있다 (정의 시점에 캡처되기 때문).
// 그래서 attachBar 는 이 함수를 호출하는 selectPenTarget / stepObstacle 보다 위에 둔다.
/** 막대를 자석 끝에 붙인다. 지금의 상대 위치를 기억해 두고 거기서부터 서서히 끌려 들어간다 */
function attachBar(s: PhysicsShared, tipX: number, tipY: number) {
  "worklet";
  s.penTarget.value = barTargetOf(s);
  s.obstacleMode.value = ObstacleMode.ATTACHED;
  s.obstacleAttachOffX.value = s.obstacleX.value - tipX;
  s.obstacleAttachOffY.value = s.obstacleY.value - tipY;
  s.obstacleVX.value = 0;
  s.obstacleVY.value = 0;
}

/**
 * 막대 1만 다루는 뷰. Level 14 에서 막대 1의 상대(rival)로 막대 2를 지정한다.
 * 값(SharedValue)은 복사하지 않고 같은 것을 가리키므로, 뷰로 쓴 결과는 그대로 PlayScreen 의 상태에 반영된다.
 */
function barView1(s: PhysicsShared): PhysicsShared {
  "worklet";
  return {
    ...s,
    barTarget: PenTarget.OBSTACLE,
    rivalEnabled: s.obstacle2Enabled,
    rivalX: s.obstacle2X,
    rivalY: s.obstacle2Y,
    rivalDirX: s.obstacle2DirX,
    rivalDirY: s.obstacle2DirY,
    rivalHalfLength: s.obstacle2HalfLength,
    rivalHalfThickness: s.obstacle2HalfThickness,
  };
}

/**
 * 막대 2만 다루는 뷰: obstacle* 자리에 obstacle2* 를 끼워 넣어, 막대 1과 "똑같은" 물리 함수
 * (barFits / moveBar / attachBar / stepObstacle / resolveBallBarContact …)를 그대로 재사용한다.
 * 상태는 막대 1과 완전히 따로다 (서로 덮어쓰지 않는다). 화면(MovableObstacle)도 이 뷰를 그대로 받아 막대 2를 그린다.
 */
export function barView2(s: PhysicsShared): PhysicsShared {
  "worklet";
  return {
    ...s,
    obstacleEnabled: s.obstacle2Enabled,
    obstacleX: s.obstacle2X,
    obstacleY: s.obstacle2Y,
    obstacleVX: s.obstacle2VX,
    obstacleVY: s.obstacle2VY,
    obstacleMode: s.obstacle2Mode,
    obstacleHalfLength: s.obstacle2HalfLength,
    obstacleHalfThickness: s.obstacle2HalfThickness,
    obstacleDirX: s.obstacle2DirX,
    obstacleDirY: s.obstacle2DirY,
    obstacleWallReach: s.obstacle2WallReach,
    obstacleAttachOffX: s.obstacle2AttachOffX,
    obstacleAttachOffY: s.obstacle2AttachOffY,
    barTarget: PenTarget.OBSTACLE_2,
    rivalEnabled: s.obstacleEnabled,
    rivalX: s.obstacleX,
    rivalY: s.obstacleY,
    rivalDirX: s.obstacleDirX,
    rivalDirY: s.obstacleDirY,
    rivalHalfLength: s.obstacleHalfLength,
    rivalHalfThickness: s.obstacleHalfThickness,
  };
}

/** 라운드 시작/재도전 때 막대 2를 정해진 자리와 방향에 두고 속도·조작 상태를 전부 지운다 (막대 1은 resetObstacle) */
export function resetObstacle2(
  s: PhysicsShared,
  x: number,
  y: number,
  dirX: number,
  dirY: number,
) {
  "worklet";
  resetObstacle(barView2(s), x, y, dirX, dirY);
}

/**
 * 터치 시작 때 한 번 호출 (movePen 으로 펜 위치를 정한 직후).
 * 펜의 "자석 끝" 좌표(getTip, 펜 이미지의 좌상단이나 손가락 위치가 아님)가 무엇에 닿았는지로 조작 대상을 정한다.
 *  - 막대 1 / 막대 2: 자석 끝이 그 막대의 "중앙 좌석" 안 (몸체나 양 끝은 해당 없음)
 *  - 쇠구슬: 자석 끝이 구슬 중심에서 ATTACH_DISTANCE 이내 (기존 부착 거리 그대로)
 *  - 여러 대상에 닿으면 "자기 반경 대비 가장 가까운" 대상 하나,
 *    아무것도 안 닿으면 NONE (기존 동작 그대로 + 이후 좌석에 닿으면 막대가 붙을 수 있음)
 * 한 번 정해진 대상은 손을 뗄 때까지 바뀌지 않는다 (GameBoard 의 onFinalize 에서 NONE 으로 되돌림).
 */
export function selectPenTarget(s: PhysicsShared) {
  "worklet";
  s.penTarget.value = PenTarget.NONE;
  if (s.obstacleEnabled.value !== 1 || s.locked.value === 1) return;

  const C = GAME_CONFIG;
  const tip = getTip(s.penX.value, s.penY.value);
  const dBall = distance(tip.x, tip.y, s.ballX.value, s.ballY.value);
  const dSeat = distance(tip.x, tip.y, s.obstacleX.value, s.obstacleY.value);
  const seatR = seatGrabRadius(s);
  const ratioBall = dBall <= C.ATTACH_DISTANCE ? dBall / C.ATTACH_DISTANCE : 2;
  const ratioBar1 = dSeat <= seatR ? dSeat / seatR : 2;

  // 막대 2 (Level 14 에서만)
  let ratioBar2 = 2;
  if (s.obstacle2Enabled.value === 1) {
    const v2 = barView2(s);
    const dSeat2 = distance(
      tip.x,
      tip.y,
      v2.obstacleX.value,
      v2.obstacleY.value,
    );
    const seatR2 = seatGrabRadius(v2);
    if (dSeat2 <= seatR2) ratioBar2 = dSeat2 / seatR2;
  }

  // 비율이 2 이면 "닿지 않음". 가장 작은 비율이 이긴다 (같으면 쇠구슬 > 막대 1 > 막대 2 가 아니라 막대 1 > 막대 2)
  if (ratioBar1 < 2 && ratioBar1 < ratioBall && ratioBar1 <= ratioBar2) {
    attachBar(s, tip.x, tip.y);
  } else if (ratioBar2 < 2 && ratioBar2 < ratioBall) {
    attachBar(barView2(s), tip.x, tip.y);
  } else if (ratioBall < 2) {
    s.penTarget.value = PenTarget.BALL;
  }
}

interface ContactResult {
  touched: boolean;
  jammed: boolean;
  nx: number; // 막대(가장 가까운 점) → 쇠구슬 방향 법선
  ny: number;
  ballBlocked: boolean; // 쇠구슬이 벽/보드 테두리에 막혀 더 못 밀림
}

/** 쇠구슬 중심에서 막대 중심축까지의 최근접점과 거리 */
function ballToBar(s: PhysicsShared, bx: number, by: number) {
  "worklet";
  const hl = s.obstacleHalfLength.value;
  const ht = s.obstacleHalfThickness.value;
  const dx = s.obstacleDirX.value;
  const dy = s.obstacleDirY.value;
  const core = hl - ht;
  const cx = s.obstacleX.value;
  const cy = s.obstacleY.value;
  let u = (bx - cx) * dx + (by - cy) * dy;
  u = u < -core ? -core : u > core ? core : u;
  const px = cx + dx * u;
  const py = cy + dy * u;
  const ex = bx - px;
  const ey = by - py;
  return { px, py, ex, ey, d: Math.sqrt(ex * ex + ey * ey) };
}

/** 쇠구슬(반지름 rB)이 (x, y) 에 있을 때 상대 막대(rival)와 겹치는가. rival 이 없으면 false */
function ballOverlapsRival(
  s: PhysicsShared,
  x: number,
  y: number,
  rB: number,
): boolean {
  "worklet";
  if (
    s.rivalEnabled === undefined ||
    s.rivalX === undefined ||
    s.rivalY === undefined ||
    s.rivalDirX === undefined ||
    s.rivalDirY === undefined ||
    s.rivalHalfLength === undefined ||
    s.rivalHalfThickness === undefined ||
    s.rivalEnabled.value !== 1
  )
    return false;
  const rht = s.rivalHalfThickness.value;
  const core = s.rivalHalfLength.value - rht;
  const dx = s.rivalDirX.value;
  const dy = s.rivalDirY.value;
  const cx = s.rivalX.value;
  const cy = s.rivalY.value;
  const d = pointSegmentDistance(
    x,
    y,
    cx - dx * core,
    cy - dy * core,
    cx + dx * core,
    cy + dy * core,
  );
  return d < rB + rht - 1e-6;
}

/**
 * 쇠구슬 ↔ 막대 겹침 해소 (위치). 막대는 움직이지 않고 "쇠구슬만" 막대 밖으로 밀려난다.
 *  - 쇠구슬은 벽/보드 경계(clampToBoardAndWalls)를 지키면서 밀려난다
 *  - 벽에 막혀 다 못 밀려나면(쇠구슬이 막대와 벽 사이에 낌) 두 물체를 이동 "직전" 위치(prev)로 되돌린다 → 파고들지 않는다
 *  - ballImmovable: 쇠구슬이 자석에 붙어 펜이 위치를 정하고 있고, 움직이는 쪽이 막대인 경우. 쇠구슬을 밀 수 없으므로 바로 끼임 처리
 */
function separateBallBar(
  s: PhysicsShared,
  prevBX: number,
  prevBY: number,
  prevBarX: number,
  prevBarY: number,
  ballImmovable: boolean,
): ContactResult {
  "worklet";
  const C = GAME_CONFIG;
  const rB = s.ballRadius.value > 0 ? s.ballRadius.value : C.BALL_RADIUS;
  const minD = rB + s.obstacleHalfThickness.value;
  const out: ContactResult = {
    touched: false,
    jammed: false,
    nx: 0,
    ny: 0,
    ballBlocked: false,
  };

  for (let i = 0; i < 4; i++) {
    const bx = s.ballX.value;
    const by = s.ballY.value;
    const c = ballToBar(s, bx, by);
    if (c.d >= minD) break;
    out.touched = true;

    if (c.d > 1e-6) {
      out.nx = c.ex / c.d;
      out.ny = c.ey / c.d;
    } else {
      // 중심이 정확히 막대 중심축 위: 직전 위치 쪽, 그것도 없으면 막대에 수직인 방향
      const pc = ballToBar(s, prevBX, prevBY);
      if (pc.d > 1e-6) {
        out.nx = pc.ex / pc.d;
        out.ny = pc.ey / pc.d;
      } else {
        out.nx = -s.obstacleDirY.value;
        out.ny = s.obstacleDirX.value;
      }
    }
    if (ballImmovable) {
      out.ballBlocked = true;
      break;
    }
    const pen = minD - c.d + C.OBSTACLE_SEPARATION_SLOP;
    const r = clampToBoardAndWalls(
      s,
      bx + out.nx * pen,
      by + out.ny * pen,
      rB,
      bx,
      by,
    );
    if (
      Math.sqrt((r.x - bx) * (r.x - bx) + (r.y - by) * (r.y - by)) <
      pen * 0.9
    )
      out.ballBlocked = true;
    // Level 14: 밀려나는 자리가 상대 막대 안이면 쇠구슬은 갈 곳이 없다 (두 막대 사이에 낌) → 이동하지 않고 끼임 처리
    if (ballOverlapsRival(s, r.x, r.y, rB)) {
      out.ballBlocked = true;
      break;
    }
    s.ballX.value = r.x;
    s.ballY.value = r.y;
    if (out.ballBlocked) break;
  }

  // 아직 겹쳐 있으면 끼임 → 이동 전 위치로 되돌린다
  if (out.touched) {
    const c = ballToBar(s, s.ballX.value, s.ballY.value);
    if (c.d < minD - 0.05) {
      s.ballX.value = prevBX;
      s.ballY.value = prevBY;
      s.obstacleX.value = prevBarX;
      s.obstacleY.value = prevBarY;
      out.jammed = true;
      out.ballBlocked = true;
    }
  }
  return out;
}

/**
 * 접촉 속도 반응. 막대는 쇠구슬에게 벽처럼 단단하다 (막대의 속도는 쇠구슬 때문에 바뀌지 않는다).
 *  - 쇠구슬이 막대 쪽으로 다가오는 중이면(상대 속도 vrel < 0) 막대와 같은 속도로 따라가며 살짝 튕겨 나간다:
 *      v_ball += -(1 + e) * vrel * n         (vrel = (v_ball - v_bar)·n)
 *    막대가 쇠구슬 쪽으로 움직이면 쇠구슬은 막대 속도보다 조금 더 빨리 밀려나가 곧 떨어진다 → 끌고 다니는 동작 없음
 *  - 쇠구슬이 막혀서 못 밀리면 자석이 쥔 막대의 "쇠구슬 쪽으로 향하는 속도"만 없애 옆으로 미끄러지게 한다
 */
function applyBarContactVelocity(s: PhysicsShared, c: ContactResult) {
  "worklet";
  const C = GAME_CONFIG;
  const ballHeld = s.ballMode.value === BallMode.ATTACHED;
  const vox = s.obstacleVX.value;
  const voy = s.obstacleVY.value;

  if (c.ballBlocked) {
    // 쇠구슬을 밀 수 없는 접촉 → 막대가 쇠구슬 쪽으로 가던 속도 제거
    const von = vox * c.nx + voy * c.ny;
    if (von > 0) {
      s.obstacleVX.value = vox - von * c.nx;
      s.obstacleVY.value = voy - von * c.ny;
    }
    return;
  }
  if (ballHeld) return; // 자석이 쥔 쇠구슬의 속도는 펜 추종 제어기가 정한다

  const vbx = s.ballVX.value;
  const vby = s.ballVY.value;
  const vrel = (vbx - vox) * c.nx + (vby - voy) * c.ny;
  if (vrel >= 0) return; // 이미 멀어지는 중

  let nvx = vbx - (1 + C.OBSTACLE_BALL_RESTITUTION) * vrel * c.nx;
  let nvy = vby - (1 + C.OBSTACLE_BALL_RESTITUTION) * vrel * c.ny;
  const nsp = Math.sqrt(nvx * nvx + nvy * nvy);
  if (nsp > C.MAX_SPEED) {
    nvx = (nvx / nsp) * C.MAX_SPEED;
    nvy = (nvy / nsp) * C.MAX_SPEED;
  }
  s.ballVX.value = nvx;
  s.ballVY.value = nvy;
  // 정지 중이던 구슬이 밀려서 움직이기 시작하면 RELEASED 로 (FREE 와 물리는 같음)
  if (s.ballMode.value === BallMode.FREE) s.ballMode.value = BallMode.RELEASED;
}

/** 막대나 쇠구슬이 움직인 뒤의 접촉 처리: 위치 보정 → 속도 반응 */
function resolveBallBarContact(
  s: PhysicsShared,
  prevBX: number,
  prevBY: number,
  prevBarX: number,
  prevBarY: number,
  barMoved: boolean,
) {
  "worklet";
  const c = separateBallBar(
    s,
    prevBX,
    prevBY,
    prevBarX,
    prevBarY,
    barMoved && s.ballMode.value === BallMode.ATTACHED,
  );
  if (!c.touched) return;
  applyBarContactVelocity(s, c);
}

/** 막대 한 스텝: 자석 부착 이동 / 놓은 뒤 관성 이동. 작은 걸음마다 벽 검사와 쇠구슬 접촉을 처리한다 */
function stepObstacle(s: PhysicsShared, dt: number) {
  "worklet";
  const C = GAME_CONFIG;
  const tip = getTip(s.penX.value, s.penY.value);

  // ── 0) 아직 아무것도 잡지 않은 채(NONE) 자석 끝이 중앙 좌석에 닿으면 막대가 붙는다 (쇠구슬이 붙어 있거나 잡힌 상태가 아닐 때만) ──
  if (
    s.penActive.value === 1 &&
    s.penTarget.value === PenTarget.NONE &&
    s.obstacleMode.value !== ObstacleMode.ATTACHED &&
    s.ballMode.value !== BallMode.ATTACHED &&
    distance(tip.x, tip.y, s.obstacleX.value, s.obstacleY.value) <=
      seatGrabRadius(s)
  ) {
    attachBar(s, tip.x, tip.y);
  }

  const active =
    s.penActive.value === 1 && s.penTarget.value === barTargetOf(s);

  // ── 1) 손을 뗐다 → 분리 (쇠구슬과 같은 관성 규칙) ──
  if (!active && s.obstacleMode.value === ObstacleMode.ATTACHED) {
    let vx = s.penVX.value * C.RELEASE_INERTIA;
    let vy = s.penVY.value * C.RELEASE_INERTIA;
    const sp = Math.sqrt(vx * vx + vy * vy);
    if (sp > C.MAX_RELEASE_SPEED) {
      vx = (vx / sp) * C.MAX_RELEASE_SPEED;
      vy = (vy / sp) * C.MAX_RELEASE_SPEED;
    }
    s.obstacleVX.value = vx;
    s.obstacleVY.value = vy;
    s.obstacleMode.value = ObstacleMode.RELEASED;
  }

  const step = C.BAR_STEP;

  if (s.obstacleMode.value === ObstacleMode.ATTACHED) {
    // ── 2) 부착: 쇠구슬과 같은 PD 추종. 막대는 막힌 방향으로는 못 가고 열린 방향으로 미끄러진다 ──
    const decay = Math.exp(-C.ATTACH_SNAP_RATE * dt);
    const offX = s.obstacleAttachOffX.value * decay;
    const offY = s.obstacleAttachOffY.value * decay;
    s.obstacleAttachOffX.value = offX;
    s.obstacleAttachOffY.value = offY;

    let ox = s.obstacleX.value;
    let oy = s.obstacleY.value;
    const tdx = tip.x + offX - ox;
    const tdy = tip.y + offY - oy;
    const td = Math.sqrt(tdx * tdx + tdy * tdy);

    let pvx = s.penVX.value;
    let pvy = s.penVY.value;
    const penSp = Math.sqrt(pvx * pvx + pvy * pvy);
    if (penSp < 15) {
      pvx = 0;
      pvy = 0;
    }

    const POS_DEAD = 1.5;
    const VEL_DEAD = 18;

    // 펜이 멈췄고 목표에 거의 도착: 속도 0 (펜을 움직이지 않으면 막대도 움직이지 않는다)
    if (td <= POS_DEAD && penSp < 15) {
      s.obstacleVX.value = 0;
      s.obstacleVY.value = 0;
      return;
    }

    const KP = 28;
    const KD = 8;
    let fvx = pvx;
    let fvy = pvy;
    if (td > 1e-4) {
      const pull = Math.min(C.MAX_SPEED * 0.9, KP * td);
      fvx += (tdx / td) * pull;
      fvy += (tdy / td) * pull;
    }
    fvx -= s.obstacleVX.value * (KD * dt);
    fvy -= s.obstacleVY.value * (KD * dt);
    const fsp = Math.sqrt(fvx * fvx + fvy * fvy);
    if (fsp > C.MAX_SPEED) {
      fvx = (fvx / fsp) * C.MAX_SPEED;
      fvy = (fvy / fsp) * C.MAX_SPEED;
    }

    let remaining = dt;
    for (let iter = 0; iter < C.MAX_FOLLOW_STEPS && remaining > 1e-5; iter++) {
      const spd = Math.sqrt(fvx * fvx + fvy * fvy);
      if (spd < VEL_DEAD * 0.25 && td <= POS_DEAD * 2) {
        fvx = 0;
        fvy = 0;
        break;
      }
      const stepDt = Math.min(remaining, step / Math.max(spd, 1));
      const prevX = ox;
      const prevY = oy;
      const m = moveBar(s, ox, oy, fvx * stepDt, fvy * stepDt);
      // 막힌 방향 속도 제거 (벽에서 튕기지 않고 미끄러짐)
      if (m.blockedX) fvx = 0;
      if (m.blockedY) fvy = 0;

      s.obstacleX.value = m.x;
      s.obstacleY.value = m.y;
      s.obstacleVX.value = fvx;
      s.obstacleVY.value = fvy;
      resolveBallBarContact(
        s,
        s.ballX.value,
        s.ballY.value,
        prevX,
        prevY,
        true,
      );
      ox = s.obstacleX.value;
      oy = s.obstacleY.value;
      fvx = s.obstacleVX.value;
      fvy = s.obstacleVY.value;
      remaining -= stepDt;
    }

    // 자석이 막대를 놓침 (벽/쇠구슬에 막혀 자석 끝과 너무 멀어짐)
    if (distance(ox, oy, tip.x, tip.y) > C.DETACH_DISTANCE) {
      s.obstacleMode.value = ObstacleMode.RELEASED;
      let rvx = fvx * 0.85;
      let rvy = fvy * 0.85;
      const rsp = Math.sqrt(rvx * rvx + rvy * rvy);
      if (rsp > C.MAX_RELEASE_SPEED) {
        rvx = (rvx / rsp) * C.MAX_RELEASE_SPEED;
        rvy = (rvy / rsp) * C.MAX_RELEASE_SPEED;
      }
      s.obstacleVX.value = rvx;
      s.obstacleVY.value = rvy;
    } else {
      const fsp2 = Math.sqrt(fvx * fvx + fvy * fvy);
      if (fsp2 < VEL_DEAD && td < POS_DEAD * 3) {
        s.obstacleVX.value = 0;
        s.obstacleVY.value = 0;
      } else {
        s.obstacleVX.value = fvx;
        s.obstacleVY.value = fvy;
      }
    }
    return;
  }

  // ── 3) 자유/놓은 뒤: 마찰 → 관성 이동 (벽에서 튕김). 막대는 쇠구슬 때문에 움직이지 않는다 ──
  let ox = s.obstacleX.value;
  let oy = s.obstacleY.value;
  let vx = s.obstacleVX.value;
  let vy = s.obstacleVY.value;

  // 무거워서 쇠구슬보다 훨씬 빨리 멈춘다
  const damp = Math.exp(-C.BAR_FRICTION * dt);
  vx *= damp;
  vy *= damp;
  const sp = Math.sqrt(vx * vx + vy * vy);
  if (sp > C.MAX_SPEED) {
    vx = (vx / sp) * C.MAX_SPEED;
    vy = (vy / sp) * C.MAX_SPEED;
  }
  if (sp < 12) {
    vx = 0;
    vy = 0;
    if (s.obstacleMode.value === ObstacleMode.RELEASED) {
      s.obstacleMode.value = ObstacleMode.FREE;
    }
  }
  s.obstacleVX.value = vx;
  s.obstacleVY.value = vy;

  let remaining = dt;
  for (let iter = 0; iter < C.MAX_FOLLOW_STEPS && remaining > 1e-5; iter++) {
    vx = s.obstacleVX.value;
    vy = s.obstacleVY.value;
    const spd = Math.sqrt(vx * vx + vy * vy);
    if (spd < 0.5) {
      s.obstacleVX.value = 0;
      s.obstacleVY.value = 0;
      break;
    }
    const stepDt = Math.min(remaining, step / spd);
    const prevX = ox;
    const prevY = oy;
    const m = moveBar(s, ox, oy, vx * stepDt, vy * stepDt);
    // 막대는 무겁다: 벽에 부딪혀도 튕기지 않고, 막힌 방향의 속도만 없어진다 (열린 방향으로는 계속 미끄러진다)
    if (m.blockedX) vx = 0;
    if (m.blockedY) vy = 0;
    s.obstacleX.value = m.x;
    s.obstacleY.value = m.y;
    s.obstacleVX.value = vx;
    s.obstacleVY.value = vy;
    resolveBallBarContact(s, s.ballX.value, s.ballY.value, prevX, prevY, true);
    ox = s.obstacleX.value;
    oy = s.obstacleY.value;
    remaining -= stepDt;
  }
}

/**
 * 물리 한 스텝. 프레임마다 실제 경과 시간(dt, 초)을 넣어서 호출한다.
 *  - 막대가 없는 레벨: 기존 쇠구슬 물리만 (stepBallPhysics 와 완전히 같다)
 *  - Level 13 (막대 1개): 쇠구슬 → 겹침 해소 → 막대 1
 *  - Level 14 (막대 2개): 쇠구슬 → 겹침 해소(막대 1, 막대 2) → 막대 1 → 막대 2
 *    두 막대는 같은 함수를 쓰지만 상태는 따로다. 서로는 "고정된 장애물"로 보고 겹치지 않게 멈출 뿐, 밀거나 끌지 않는다.
 */
export function stepPhysics(s: PhysicsShared, rawDt: number) {
  "worklet";
  if (s.obstacleEnabled.value !== 1) {
    stepBallPhysics(s, rawDt);
    return;
  }
  const dt = Math.min(rawDt, GAME_CONFIG.MAX_DT);
  if (dt <= 0) return;

  const ballStartX = s.ballX.value;
  const ballStartY = s.ballY.value;
  stepBallPhysics(s, rawDt);

  // 쇠구슬이 자석으로 붙었다면 이번 터치의 대상은 쇠구슬로 확정 (이후 막대로 바뀌지 않는다)
  if (
    s.penActive.value === 1 &&
    s.penTarget.value === PenTarget.NONE &&
    s.ballMode.value === BallMode.ATTACHED
  ) {
    s.penTarget.value = PenTarget.BALL;
  }

  if (s.obstacle2Enabled.value !== 1) {
    // ── Level 13: 막대 1개 (기존 흐름 그대로) ──
    // 쇠구슬이 움직여서 막대와 겹쳤다면 쇠구슬만 막대 밖으로 되돌린다 (막대는 그대로)
    resolveBallBarContact(
      s,
      ballStartX,
      ballStartY,
      s.obstacleX.value,
      s.obstacleY.value,
      false,
    );
    stepObstacle(s, dt);
    return;
  }

  // ── Level 14: 막대 2개 ──
  const bar1 = barView1(s);
  const bar2 = barView2(s);
  resolveBallBarContact(
    bar1,
    ballStartX,
    ballStartY,
    bar1.obstacleX.value,
    bar1.obstacleY.value,
    false,
  );
  resolveBallBarContact(
    bar2,
    ballStartX,
    ballStartY,
    bar2.obstacleX.value,
    bar2.obstacleY.value,
    false,
  );
  stepObstacle(bar1, dt);
  stepObstacle(bar2, dt);
}
