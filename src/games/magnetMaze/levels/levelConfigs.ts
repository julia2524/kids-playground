// import { GAME_CONFIG } from "../../../constants/magnetMaze/gameConfig";

// import {
//   type WallSettings,
//   type MagnetSettings,
//   type LevelConfig,
//   LevelType,
// } from "./levelTypes";

// const MAGNET: MagnetSettings = {
//   range: GAME_CONFIG.MAGNET_RANGE,
//   attachDistance: GAME_CONFIG.ATTACH_DISTANCE,
//   maxAccel: GAME_CONFIG.MAGNET_MAX_ACCEL,
// };

// const COMMON = {
//   roundCount: 5,
//   difficultyRange: [0, 1] as const,
//   magnetSettings: MAGNET,
// };

// // 벽이 있는 레벨은 통로 안을 지나야 하므로 쇠구슬을 조금 작게 쓴다.
// // const MAZE_BALL_RADIUS = 16;

// /**
//  * 쇠구슬 지름을 통로 너비의 75%로 통일한다.
//  * 물리엔진과 렌더링에서 동일한 반지름을 사용한다.
//  */
// const BALL_CORRIDOR_RATIO = 0.375;
// const getBallRadius = (corridorWidth: number) =>
//   corridorWidth * BALL_CORRIDOR_RATIO;

// const NO_WALLS: WallSettings = {
//   hasWalls: false,
//   corridorWidth: 0,
//   wallThickness: 0,
//   cornerRadius: 0,
//   minCorridorWidth: 0,
// };

// // ── Level 1. 자유 이동 ─────────────────────────────────────

// const level1: LevelConfig = {
//   ...COMMON,
//   levelId: 1,
//   levelType: LevelType.FREE,
//   timeLimitSeconds: 40,
//   ballRadius: GAME_CONFIG.BALL_RADIUS,
//   walls: NO_WALLS,
//   pathConstraints: {
//     variants: [
//       { angleDeg: 0, distance: 0.45 },
//       { angleDeg: 90, distance: 0.75 },
//       { angleDeg: 45, distance: 0.6 },
//       { angleDeg: 135, distance: 0.8 },
//       { angleDeg: -60, distance: 1.0 },
//     ],
//   },
// };

// // ── Level 2. 직선 미로 ─────────────────────────────────────

// const level2: LevelConfig = {
//   ...COMMON,
//   levelId: 2,
//   levelType: LevelType.STRAIGHT,
//   timeLimitSeconds: 35,
//   // ballRadius: GAME_CONFIG.BALL_RADIUS,
//   // Level 2
//   ballRadius: getBallRadius(88),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 88,
//     wallThickness: 14,
//     cornerRadius: 0,
//     minCorridorWidth: 52,
//   },
//   pathConstraints: {
//     variants: [
//       { direction: "LEFT_TO_RIGHT", length: 0.7 },
//       { direction: "RIGHT_TO_LEFT", length: 0.7 },
//       { direction: "TOP_TO_BOTTOM", length: 1.0 },
//       { direction: "BOTTOM_TO_TOP", length: 1.0 },
//       { direction: "TOP_LEFT_TO_BOTTOM_RIGHT", length: 1.0 },
//     ],
//   },
// };

// // ── Level 3. ㄱ자 · ㄴ자 미로 ──────────────────────────────

// const level3: LevelConfig = {
//   ...COMMON,
//   levelId: 3,
//   levelType: LevelType.L_SHAPE,
//   timeLimitSeconds: 40,
//   // ballRadius: GAME_CONFIG.BALL_RADIUS,
//   ballRadius: getBallRadius(84),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 84,
//     wallThickness: 14,
//     cornerRadius: 42,
//     minCorridorWidth: 52,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         shape: "GIYEOK",
//         horizontalLength: 0.6,
//         verticalLength: 0.8,
//       },
//       {
//         shape: "NIEUN",
//         horizontalLength: 0.55,
//         verticalLength: 0.9,
//       },
//       {
//         shape: "GIYEOK",
//         horizontalLength: 0.65,
//         verticalLength: 0.7,
//         rotationDeg: 180,
//       },
//       {
//         shape: "NIEUN",
//         horizontalLength: 0.5,
//         verticalLength: 1.0,
//         rotationDeg: 180,
//       },
//       {
//         shape: "NIEUN",
//         horizontalLength: 0.6,
//         verticalLength: 0.85,
//         mirrorY: true,
//       },
//     ],
//   },
// };

// // ── Level 4. 원형 미로 ─────────────────────────────────────

// const level4: LevelConfig = {
//   ...COMMON,
//   levelId: 4,
//   levelType: LevelType.CIRCLE,
//   timeLimitSeconds: 40,
//   // ballRadius: GAME_CONFIG.BALL_RADIUS,
//   ballRadius: getBallRadius(80),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 80,
//     wallThickness: 14,
//     cornerRadius: 0,
//     minCorridorWidth: 52,
//   },
//   pathConstraints: {
//     variants: [
//       { radius: 0.3, sweepDeg: 180, clockwise: true, startAngleDeg: 180 },
//       { radius: 0.3, sweepDeg: 180, clockwise: false, startAngleDeg: 0 },
//       { radius: 0.28, sweepDeg: 270, clockwise: true, startAngleDeg: 135 },
//       { radius: 0.28, sweepDeg: 270, clockwise: false, startAngleDeg: 45 },
//       { radius: 0.3, sweepDeg: 240, clockwise: true, startAngleDeg: 270 },
//     ],
//   },
// };

// // ── Level 5. 지그재그 미로 ──────────────────────────────────
// // 기존 Level 7 설정을 그대로 이동한다.

// const level5: LevelConfig = {
//   ...COMMON,
//   levelId: 5,
//   levelType: LevelType.ZIGZAG,
//   timeLimitSeconds: 50,
//   // ballRadius: GAME_CONFIG.BALL_RADIUS,
//   ballRadius: getBallRadius(72),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 72,
//     wallThickness: 14,
//     cornerRadius: 36,
//     minCorridorWidth: 52,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         orientation: "HORIZONTAL",
//         segmentWeights: [1, 1, 1],
//         span: 0.66,
//         amplitude: 0.36,
//       },
//       {
//         orientation: "HORIZONTAL",
//         segmentWeights: [1, 1, 1, 1],
//         span: 0.74,
//         amplitude: 0.34,
//         reversed: true,
//       },
//       {
//         orientation: "VERTICAL",
//         segmentWeights: [1, 1, 1, 1],
//         span: 0.9,
//         amplitude: 0.42,
//       },
//       {
//         orientation: "VERTICAL",
//         segmentWeights: [1, 1, 1, 1, 1],
//         span: 1.1,
//         amplitude: 0.42,
//         reversed: true,
//       },
//       {
//         orientation: "HORIZONTAL",
//         segmentWeights: [1, 1, 1, 1, 1, 1],
//         span: 0.82,
//         amplitude: 0.26,
//       },
//     ],
//   },
// };

// // ── Level 6. 둥근 달팽이 미로 ──────────────────────────────
// // randomVariants: 라운드마다 randomVariants.ts 의 generateSpiralVariant 가 새 나선을 만든다.
// // 아래 variants 는 생성 범위를 정한 기준 자료이며, 모든 라운드의 회전 수는 1.25 로 같다.

// const level6: LevelConfig = {
//   ...COMMON,
//   levelId: 6,
//   levelType: LevelType.SPIRAL,
//   timeLimitSeconds: 50,
//   randomVariants: true,
//   // ballRadius: GAME_CONFIG.BALL_RADIUS,
//   ballRadius: getBallRadius(58),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 58,
//     wallThickness: 8,
//     cornerRadius: 0,
//     minCorridorWidth: 48,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         turns: 1.25,
//         outerRadius: 0.38,
//         innerRadius: 0.085,
//         clockwise: true,
//         startOutside: true,
//         startAngleDeg: 180,
//       },
//       {
//         turns: 1.25,
//         outerRadius: 0.38,
//         innerRadius: 0.085,
//         clockwise: false,
//         startOutside: true,
//         startAngleDeg: 0,
//       },
//       {
//         turns: 1.25,
//         outerRadius: 0.38,
//         innerRadius: 0.085,
//         clockwise: true,
//         startOutside: false,
//         startAngleDeg: 270,
//       },
//       {
//         turns: 1.25,
//         outerRadius: 0.38,
//         innerRadius: 0.085,
//         clockwise: false,
//         startOutside: false,
//         startAngleDeg: 90,
//       },
//       {
//         turns: 1.25, // 라운드 5 만 난이도가 튀지 않도록 다른 라운드와 같게 (기존 1.75)
//         outerRadius: 0.38,
//         innerRadius: 0.085,
//         clockwise: true,
//         startOutside: true,
//         startAngleDeg: 225,
//       },
//     ],
//   },
// };

// // ── Level 7. 네모난 달팽이 미로 ────────────────────────────
// // randomVariants: 라운드마다 randomVariants.ts 의 generateSquareSpiralVariant 가 새 네모 나선을 만든다.
// // 아래 variants 는 생성 범위를 정한 기준 자료이며, 모든 라운드의 회전 수는 2 로 같다.

// const level7: LevelConfig = {
//   ...COMMON,
//   levelId: 7,
//   levelType: LevelType.SQUARE_SPIRAL,
//   timeLimitSeconds: 55,
//   randomVariants: true,
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(50),

//   walls: {
//     hasWalls: true,
//     corridorWidth: 50,
//     wallThickness: 8,
//     cornerRadius: 24,
//     minCorridorWidth: 44,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         turns: 2,
//         outerSize: 0.8,
//         innerSize: 0.23,
//         clockwise: true,
//         startOutside: true,
//         startDirection: "RIGHT",
//       },
//       {
//         turns: 2,
//         outerSize: 0.8,
//         innerSize: 0.23,
//         clockwise: false,
//         startOutside: true,
//         startDirection: "DOWN",
//       },
//       {
//         turns: 2,
//         outerSize: 0.8,
//         innerSize: 0.23,
//         clockwise: true,
//         startOutside: false,
//         startDirection: "LEFT",
//       },
//       {
//         turns: 2,
//         outerSize: 0.8,
//         innerSize: 0.23,
//         clockwise: false,
//         startOutside: false,
//         startDirection: "UP",
//       },
//       {
//         turns: 2, // 라운드 5 만 난이도가 튀지 않도록 다른 라운드와 같게 (기존 2.5 / 0.2)
//         outerSize: 0.8,
//         innerSize: 0.23,
//         clockwise: true,
//         startOutside: true,
//         startDirection: "DOWN",
//       },
//     ],
//   },
// };

// // ── Level 8. 첫 갈림길 미로 (일자 + ㄱ/ㄴ 조합) ──────────────
// // 학습 목표: 갈림길 1개 · 막다른 길 1개 경험, 잘못 들어간 뒤 되돌아오기
// // 구조: START ─→ JUNCTION ─→ GOAL (정답) + JUNCTION ─→ DEAD_END
// // Round 1~5는 같은 복잡도, 방향·배치만 다르게 한다.
// // randomVariants: 라운드마다 randomVariants.ts 의 generateBranchedVariant 가 새 갈림길 미로를 만든다.
// // 아래 variants 5개는 생성 범위(구간 길이, 막다른 길 길이, 갈림길 구조)를 정한 기준 자료다.

// const level8: LevelConfig = {
//   ...COMMON,
//   levelId: 8,
//   levelType: LevelType.BRANCHED,
//   timeLimitSeconds: 55,
//   randomVariants: true,
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(84),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 84,
//     wallThickness: 14,
//     cornerRadius: 36,
//     minCorridorWidth: 52,
//   },
//   pathConstraints: {
//     variants: [
//       // R1: 가로 일자 메인, 중간에서 위로 막다른 길 (T자)
//       //     START ─── JUNCTION ─── GOAL
//       //                   │
//       //                DEAD_END
//       {
//         mainPoints: [
//           { x: -0.38, y: 0 },
//           { x: 0, y: 0 },
//           { x: 0.38, y: 0 },
//         ],
//         branchPoints: [
//           { x: 0, y: 0 },
//           { x: 0, y: -0.32 },
//         ],
//       },
//       // R2: 세로 일자 메인, 중간에서 오른쪽으로 막다른 길
//       //     START
//       //       │
//       //    JUNCTION ── DEAD_END
//       //       │
//       //      GOAL
//       {
//         mainPoints: [
//           { x: 0, y: -0.4 },
//           { x: 0, y: 0 },
//           { x: 0, y: 0.4 },
//         ],
//         branchPoints: [
//           { x: 0, y: 0 },
//           { x: 0.32, y: 0 },
//         ],
//       },
//       // R3: ㄱ자 메인 (오른쪽→아래) + 갈림에서 위쪽으로 막다른 길
//       //              DEAD
//       //               ↑
//       //     START ─── JUNCTION
//       //                   │
//       //                   ↓
//       //                  GOAL
//       {
//         mainPoints: [
//           { x: -0.32, y: -0.12 },
//           { x: 0.2, y: -0.12 },
//           { x: 0.2, y: 0.36 },
//         ],
//         branchPoints: [
//           { x: 0.2, y: -0.12 },
//           { x: 0.2, y: -0.38 },
//         ],
//       },
//       // R4: ㄴ자 메인 (아래→오른쪽) + 갈림에서 왼쪽으로 막다른 길
//       //     START
//       //       │
//       //  DEAD ← JUNCTION ─── GOAL
//       {
//         mainPoints: [
//           { x: -0.1, y: -0.36 },
//           { x: -0.1, y: 0.18 },
//           { x: 0.36, y: 0.18 },
//         ],
//         branchPoints: [
//           { x: -0.1, y: 0.18 },
//           { x: -0.38, y: 0.18 },
//         ],
//       },
//       // R5: 가로→아래→오른쪽 (ㄱ 후 일자) 메인, 첫 코너에서 위쪽 막다른 길
//       //     DEAD
//       //       ↑
//       //     START ─── J ─── (아래) ─── GOAL (오른쪽)
//       {
//         mainPoints: [
//           { x: -0.36, y: -0.12 },
//           { x: 0.12, y: -0.12 },
//           { x: 0.12, y: 0.32 },
//           { x: 0.38, y: 0.32 },
//         ],
//         branchPoints: [
//           { x: 0.12, y: -0.12 },
//           { x: 0.12, y: -0.38 },
//         ],
//       },
//     ],
//   },
// };

// // ── Level 9. 갈림길이 두 번 나오는 미로 ─────────────────────
// // 학습 목표: 연속된 두 번의 선택 (START → 갈림길 A → 갈림길 B → GOAL), 갈림길마다 막다른 길 1개
// // 보드를 넓게 쓰도록 통로를 Level 8(폭 84 / 벽 14)보다 좁게 잡는다. 구슬(반지름 16)이 지나기에 충분하다.
// // randomVariants: 라운드마다 generateMultiBranchedVariant 가 4×4 격자 위에서 새 미로를 만든다.
// // variants 는 기준 자료용 예시 1개다(랜덤 생성이 꺼졌을 때만 사용).

// const level9: LevelConfig = {
//   ...COMMON,
//   levelId: 9,
//   levelType: LevelType.MULTI_BRANCHED,
//   junctionCount: 2,
//   timeLimitSeconds: 65,
//   randomVariants: true,
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(66),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 66,
//     wallThickness: 10,
//     cornerRadius: 28,
//     minCorridorWidth: 48,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         mainPoints: [
//           { x: -0.33, y: -0.33 },
//           { x: -0.33, y: -0.11 },
//           { x: 0.11, y: -0.11 },
//           { x: 0.11, y: 0.11 },
//           { x: 0.11, y: 0.33 },
//           { x: 0.33, y: 0.33 },
//         ],
//         branches: [
//           [
//             { x: -0.33, y: -0.11 },
//             { x: -0.11, y: -0.11 },
//             { x: -0.11, y: 0.33 },
//           ],
//           [
//             { x: 0.11, y: 0.11 },
//             { x: 0.33, y: 0.11 },
//             { x: 0.33, y: -0.11 },
//           ],
//         ],
//       },
//     ],
//   },
// };

// // ── Level 10. 갈림길이 세 번 나오는 미로 ─────────────────────
// // 학습 목표: 연속된 세 번의 선택 (START → A → B → C → GOAL), 갈림길마다 막다른 길 1개
// // Level 9 와 같은 생성기(MULTI_BRANCHED)를 junctionCount 만 3 으로 바꿔 재사용한다.
// // 통로 폭 / 벽 두께 / 구슬 크기는 Level 9 와 동일하고, 갈림길이 늘어난 만큼 5×5 격자를 쓴다.
// // variants 는 랜덤 생성이 꺼졌을 때만 쓰는 기준 예시 1개다.

// const level10: LevelConfig = {
//   ...COMMON,
//   levelId: 10,
//   levelType: LevelType.MULTI_BRANCHED,
//   junctionCount: 3,
//   timeLimitSeconds: 75,
//   randomVariants: true,
//   // 5×5 구조는 그대로 두고 칸 간격만 넓혀(가로: 보드 폭이 허용하는 최대, 세로: 적당히) 통로 벽이 겹치지 않게 한다
//   gridStretch: { pitchYMax: 0.26, edgePadPx: 2 },
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(66),

//   walls: {
//     hasWalls: true,
//     corridorWidth: 66,
//     wallThickness: 10,
//     cornerRadius: 28,
//     minCorridorWidth: 48,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         mainPoints: [
//           { x: -0.36, y: -0.36 },
//           { x: -0.36, y: -0.18 },
//           { x: 0, y: -0.18 },
//           { x: 0, y: 0.18 },
//           { x: 0.36, y: 0.18 },
//           { x: 0.36, y: 0.36 },
//         ],
//         branches: [
//           [
//             { x: -0.36, y: -0.18 },
//             { x: -0.18, y: -0.18 },
//             { x: -0.18, y: 0.18 },
//           ],
//           [
//             { x: 0, y: -0.18 },
//             { x: 0.36, y: -0.18 },
//             { x: 0.36, y: -0.36 },
//           ],
//           [
//             { x: 0, y: 0.18 },
//             { x: 0, y: 0.36 },
//             { x: -0.36, y: 0.36 },
//           ],
//         ],
//       },
//     ],
//   },
// };

// // ── Level 11. 직사각형 보드를 꽉 채우는 갈림길 3개 미로 ──────────
// // 난이도는 Level 10 과 같다: 갈림길 3개, 갈림길마다 선택지 2개, 막다른 길 3개.
// // 달라지는 것은 미로판의 쓰임새다. 정사각형 격자(4×4, 5×5)가 아니라 실제 게임판의 가로세로 비율에서
// // 열/행 수와 칸 간격을 계산한다 (rectBranched.ts). 통로 폭 / 벽 두께 / 구슬 크기는 Level 9~10 과 같다.
// // 보드가 세로로 길어 경로가 길어지므로 제한 시간만 늘렸다.
// // variants 는 랜덤 생성이 꺼졌을 때만 쓰는 기준 예시 1개다.

// const level11: LevelConfig = {
//   ...COMMON,
//   levelId: 11,
//   levelType: LevelType.RECT_BRANCHED,
//   junctionCount: 3,
//   timeLimitSeconds: 85,
//   randomVariants: true,
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(66),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 66,
//     wallThickness: 10,
//     cornerRadius: 28,
//     minCorridorWidth: 48,
//   },
//   pathConstraints: {
//     variants: [
//       {
//         mainPoints: [
//           { x: -0.3, y: -0.8 },
//           { x: -0.3, y: -0.4 },
//           { x: 0.1, y: -0.4 },
//           { x: 0.1, y: 0 },
//           { x: -0.3, y: 0 },
//           { x: -0.3, y: 0.4 },
//           { x: 0.3, y: 0.4 },
//           { x: 0.3, y: 0.8 },
//         ],
//         branches: [
//           [
//             { x: -0.3, y: -0.4 },
//             { x: -0.3, y: -0.2 },
//           ],
//           [
//             { x: 0.1, y: 0 },
//             { x: 0.3, y: 0 },
//             { x: 0.3, y: -0.4 },
//           ],
//           [
//             { x: -0.3, y: 0.4 },
//             { x: -0.3, y: 0.8 },
//           ],
//         ],
//       },
//     ],
//   },
// };

// // ── Level 12. 실제 자석미로 교구판: 외곽 통로 + 내부 통로, 정답 경로가 여러 개 ──
// // 보드 전체가 하나의 미로다 (gridMaze.ts). 출발지와 목적지는 외곽 통로 위에 있고,
// // 바깥으로 돌아가도(외곽 경로), 안쪽으로 질러가도(내부 경로) 목적지에 도착한다. 순환 구조를 허용한다.
// // 통로 폭/벽 두께는 격자를 촘촘하게 쓰도록 Level 9~11(66/10)보다 조금 좁게(56/10) 잡았다. 구슬(반지름 16)에는 충분하다.
// // 코너 둥글기(cornerRadius)는 0: 통로가 칸 단위 직선 구간이고, 렌더링과 충돌이 같은 중심선을 쓴다.
// // pathConstraints.variants 는 쓰지 않는다 (형태는 보드 크기와 시드로 생성).

// const level12: LevelConfig = {
//   ...COMMON,
//   levelId: 12,
//   levelType: LevelType.GRID_MAZE,
//   timeLimitSeconds: 95,
//   randomVariants: true,
//   // ballRadius: MAZE_BALL_RADIUS,
//   ballRadius: getBallRadius(56),
//   walls: {
//     hasWalls: true,
//     corridorWidth: 56,
//     wallThickness: 10,
//     cornerRadius: 0,
//     minCorridorWidth: 40,
//   },
//   pathConstraints: { variants: [] },
// };

// // ── Level 13. Level 12 와 같은 격자 미로 + 가운데에 자석 좌석이 있는 막대 장애물 1개 ──
// // 미로 생성/검증은 Level 12 와 똑같이 GRID_MAZE 를 그대로 쓴다 (새 미로 알고리즘 없음).
// // 통로 폭/벽 두께/쇠구슬 크기/제한 시간/라운드 수도 Level 12 와 같다. 달라지는 것은 막대가 있다는 것뿐이다.
// // 5라운드 모두 같은 난이도이고, 라운드마다 새 미로에 맞게 막대의 위치와 방향만 다시 정해진다.
// // 막대는 회전하지 않는다. 길이 = 통로 폭 × 1.8, 두께 = 통로 폭 × 0.8 (통로 폭 56 기준 길이 ≈ 101, 두께 ≈ 45).
// // 격자 한 칸(통로 폭 × 1.5 정도)보다 길어서 가로 막대는 가로 통로로만, 세로 막대는 세로 통로로만 지나간다.
// // 두께가 통로 폭의 80% 라서 통로에 꽉 끼듯 움직이고(옆 여유 ≈ 통로 폭의 10%), 쇠구슬(지름 = 통로 폭의 75%)은 막대 옆으로 비집고 지나가지 못한다.

// const level13: LevelConfig = {
//   ...level12,
//   levelId: 13,
//   movableObstacle: { lengthRatio: 1.8, thicknessRatio: 0.8 },
// };

// // ── Level 14. Level 13 과 모든 것이 같고, 막대 장애물이 1개 → 2개 ──
// // Level 13 설정(level13)은 그대로 두고 그것을 이어받는다. 달라지는 것은 막대 개수(count: 2)뿐이다.
// // 미로/통로 폭/쇠구슬/제한 시간/5라운드/막대 크기는 Level 13 과 같다. 막대 1은 Level 13 의 막대 그대로이고,
// // 막대 2가 추가된다. 두 막대의 방향(가로/세로)과 시작 위치는 라운드마다 따로 정해진다 (같은 시드면 같은 결과).

// const level14: LevelConfig = {
//   ...level13,
//   levelId: 14,
//   movableObstacle: { ...level13.movableObstacle!, count: 2 },
// };

// // ── Level 15. Level 14 와 같은 미로 + 같은 막대 2개. 달라지는 것은 출발점/목적지/막대 시작 위치뿐 ──
// // 미로(벽/통로)는 Level 14 와 같은 시드로 만들어서 모양이 그대로다 (mazeSourceLevelId: 14).
// // 쇠구슬 출발점과 목적지는 "서로 겹치지 않는 경로가 정확히 2개"인 두 갈래 길의 양쪽 끝에 놓는다 (forkLayout).
// // 막대 1(A)은 출발점 가까이, 막대 2(B)는 목적지 가까이의 가장 짧은 경로 위에 놓인다.
// // 막대를 반드시 치워야 하는 레벨은 아니다: 막대를 옮겨서 가도 되고, 막대가 없는 다른 갈래로 돌아가도 된다.
// // (둘 다 가능한 배치만 확정한다 - collisionGeometry.chooseNearEndBars)

// const level15: LevelConfig = {
//   ...level14,
//   levelId: 15,
//   mazeSourceLevelId: 14,
//   forkLayout: true,
//   movableObstacle: { ...level14.movableObstacle!, placement: "NEAR_ENDS" },
// };

// export const LEVEL_CONFIGS: readonly LevelConfig[] = [
//   level1,
//   level2,
//   level3,
//   level4,
//   level5,
//   level6,
//   level7,
//   level8,
//   level9,
//   level10,
//   level11,
//   level12,
//   level13,
//   level14,
//   level15,
// ];

// /**
//  * 통로/벽/구슬의 기준이 되는 보드 한 변(px).
//  */
// export const REFERENCE_BOARD_PX = 430;

// /** 보드 한 변이 boardSidePx 일 때의 비율(최대 1) */
// export function boardScale(boardSidePx: number): number {
//   return Math.min(1, boardSidePx / REFERENCE_BOARD_PX);
// }

// /** 벽이 있는 레벨의 설정을 보드 크기에 맞게 줄인다. */
// export function fitConfigToBoard(
//   config: LevelConfig,
//   boardSidePx: number,
// ): LevelConfig {
//   const k = boardScale(boardSidePx);

//   if (!config.walls.hasWalls || k >= 1) return config;

//   const w = config.walls;

//   return {
//     ...config,
//     ballRadius: config.ballRadius * k,
//     walls: {
//       ...w,
//       corridorWidth: w.corridorWidth * k,
//       wallThickness: w.wallThickness * k,
//       cornerRadius: w.cornerRadius * k,
//       minCorridorWidth: w.minCorridorWidth * k,
//     },
//   } as LevelConfig;
// }

// export function getLevelConfig(levelId: number): LevelConfig {
//   const config = LEVEL_CONFIGS.find((c) => c.levelId === levelId);

//   if (!config) {
//     throw new Error(`[levelConfigs] Level ${levelId} 설정이 없습니다`);
//   }

//   return config;
// }

import { GAME_CONFIG } from "../../../constants/magnetMaze/gameConfig";

import {
  type WallSettings,
  type MagnetSettings,
  type LevelConfig,
  LevelType,
} from "./levelTypes";

const MAGNET: MagnetSettings = {
  range: GAME_CONFIG.MAGNET_RANGE,
  attachDistance: GAME_CONFIG.ATTACH_DISTANCE,
  maxAccel: GAME_CONFIG.MAGNET_MAX_ACCEL,
};

const COMMON = {
  roundCount: 5,
  difficultyRange: [0, 1] as const,
  magnetSettings: MAGNET,
};

// 벽이 있는 레벨은 통로 안을 지나야 하므로 쇠구슬을 조금 작게 쓴다.
// const MAZE_BALL_RADIUS = 16;

/**
 * 쇠구슬 지름을 통로 너비의 75%로 통일한다.
 * 물리엔진과 렌더링에서 동일한 반지름을 사용한다.
 */
const BALL_CORRIDOR_RATIO = 0.375;
const getBallRadius = (corridorWidth: number) =>
  corridorWidth * BALL_CORRIDOR_RATIO;

const NO_WALLS: WallSettings = {
  hasWalls: false,
  corridorWidth: 0,
  wallThickness: 0,
  cornerRadius: 0,
  minCorridorWidth: 0,
};

// ── Level 1. 자유 이동 ─────────────────────────────────────

const level1: LevelConfig = {
  ...COMMON,
  levelId: 1,
  levelType: LevelType.FREE,
  timeLimitSeconds: 40,
  ballRadius: GAME_CONFIG.BALL_RADIUS,
  walls: NO_WALLS,
  pathConstraints: {
    variants: [
      { angleDeg: 0, distance: 0.45 },
      { angleDeg: 90, distance: 0.75 },
      { angleDeg: 45, distance: 0.6 },
      { angleDeg: 135, distance: 0.8 },
      { angleDeg: -60, distance: 1.0 },
    ],
  },
};

// ── Level 2. 직선 미로 ─────────────────────────────────────

const level2: LevelConfig = {
  ...COMMON,
  levelId: 2,
  levelType: LevelType.STRAIGHT,
  timeLimitSeconds: 35,
  // ballRadius: GAME_CONFIG.BALL_RADIUS,
  // Level 2
  ballRadius: getBallRadius(88),
  walls: {
    hasWalls: true,
    corridorWidth: 88,
    wallThickness: 14,
    cornerRadius: 0,
    minCorridorWidth: 52,
  },
  pathConstraints: {
    variants: [
      { direction: "LEFT_TO_RIGHT", length: 0.7 },
      { direction: "RIGHT_TO_LEFT", length: 0.7 },
      { direction: "TOP_TO_BOTTOM", length: 1.0 },
      { direction: "BOTTOM_TO_TOP", length: 1.0 },
      { direction: "TOP_LEFT_TO_BOTTOM_RIGHT", length: 1.0 },
    ],
  },
};

// ── Level 3. ㄱ자 · ㄴ자 미로 ──────────────────────────────

const level3: LevelConfig = {
  ...COMMON,
  levelId: 3,
  levelType: LevelType.L_SHAPE,
  timeLimitSeconds: 40,
  // ballRadius: GAME_CONFIG.BALL_RADIUS,
  ballRadius: getBallRadius(84),
  walls: {
    hasWalls: true,
    corridorWidth: 84,
    wallThickness: 14,
    cornerRadius: 42,
    minCorridorWidth: 52,
  },
  pathConstraints: {
    variants: [
      {
        shape: "GIYEOK",
        horizontalLength: 0.6,
        verticalLength: 0.8,
      },
      {
        shape: "NIEUN",
        horizontalLength: 0.55,
        verticalLength: 0.9,
      },
      {
        shape: "GIYEOK",
        horizontalLength: 0.65,
        verticalLength: 0.7,
        rotationDeg: 180,
      },
      {
        shape: "NIEUN",
        horizontalLength: 0.5,
        verticalLength: 1.0,
        rotationDeg: 180,
      },
      {
        shape: "NIEUN",
        horizontalLength: 0.6,
        verticalLength: 0.85,
        mirrorY: true,
      },
    ],
  },
};

// ── Level 4. 원형 미로 ─────────────────────────────────────

const level4: LevelConfig = {
  ...COMMON,
  levelId: 4,
  levelType: LevelType.CIRCLE,
  timeLimitSeconds: 40,
  // ballRadius: GAME_CONFIG.BALL_RADIUS,
  ballRadius: getBallRadius(80),
  walls: {
    hasWalls: true,
    corridorWidth: 80,
    wallThickness: 14,
    cornerRadius: 0,
    minCorridorWidth: 52,
  },
  pathConstraints: {
    variants: [
      { radius: 0.3, sweepDeg: 180, clockwise: true, startAngleDeg: 180 },
      { radius: 0.3, sweepDeg: 180, clockwise: false, startAngleDeg: 0 },
      { radius: 0.28, sweepDeg: 270, clockwise: true, startAngleDeg: 135 },
      { radius: 0.28, sweepDeg: 270, clockwise: false, startAngleDeg: 45 },
      { radius: 0.3, sweepDeg: 240, clockwise: true, startAngleDeg: 270 },
    ],
  },
};

// ── Level 5. 지그재그 미로 ──────────────────────────────────
// 기존 Level 7 설정을 그대로 이동한다.

const level5: LevelConfig = {
  ...COMMON,
  levelId: 5,
  levelType: LevelType.ZIGZAG,
  timeLimitSeconds: 50,
  // ballRadius: GAME_CONFIG.BALL_RADIUS,
  ballRadius: getBallRadius(72),
  walls: {
    hasWalls: true,
    corridorWidth: 72,
    wallThickness: 14,
    cornerRadius: 36,
    minCorridorWidth: 52,
  },
  pathConstraints: {
    variants: [
      {
        orientation: "HORIZONTAL",
        segmentWeights: [1, 1, 1],
        span: 0.66,
        amplitude: 0.36,
      },
      {
        orientation: "HORIZONTAL",
        segmentWeights: [1, 1, 1, 1],
        span: 0.74,
        amplitude: 0.34,
        reversed: true,
      },
      {
        orientation: "VERTICAL",
        segmentWeights: [1, 1, 1, 1],
        span: 0.9,
        amplitude: 0.42,
      },
      {
        orientation: "VERTICAL",
        segmentWeights: [1, 1, 1, 1, 1],
        span: 1.1,
        amplitude: 0.42,
        reversed: true,
      },
      {
        orientation: "HORIZONTAL",
        segmentWeights: [1, 1, 1, 1, 1, 1],
        span: 0.82,
        amplitude: 0.26,
      },
    ],
  },
};

// ── Level 6. 둥근 달팽이 미로 ──────────────────────────────
// randomVariants: 라운드마다 randomVariants.ts 의 generateSpiralVariant 가 새 나선을 만든다.
// 아래 variants 는 생성 범위를 정한 기준 자료이며, 모든 라운드의 회전 수는 1.25 로 같다.

const level6: LevelConfig = {
  ...COMMON,
  levelId: 6,
  levelType: LevelType.SPIRAL,
  timeLimitSeconds: 50,
  randomVariants: true,
  // ballRadius: GAME_CONFIG.BALL_RADIUS,
  ballRadius: getBallRadius(58),
  walls: {
    hasWalls: true,
    corridorWidth: 58,
    wallThickness: 8,
    cornerRadius: 0,
    minCorridorWidth: 48,
  },
  pathConstraints: {
    variants: [
      {
        turns: 1.25,
        outerRadius: 0.38,
        innerRadius: 0.085,
        clockwise: true,
        startOutside: true,
        startAngleDeg: 180,
      },
      {
        turns: 1.25,
        outerRadius: 0.38,
        innerRadius: 0.085,
        clockwise: false,
        startOutside: true,
        startAngleDeg: 0,
      },
      {
        turns: 1.25,
        outerRadius: 0.38,
        innerRadius: 0.085,
        clockwise: true,
        startOutside: false,
        startAngleDeg: 270,
      },
      {
        turns: 1.25,
        outerRadius: 0.38,
        innerRadius: 0.085,
        clockwise: false,
        startOutside: false,
        startAngleDeg: 90,
      },
      {
        turns: 1.25, // 라운드 5 만 난이도가 튀지 않도록 다른 라운드와 같게 (기존 1.75)
        outerRadius: 0.38,
        innerRadius: 0.085,
        clockwise: true,
        startOutside: true,
        startAngleDeg: 225,
      },
    ],
  },
};

// ── Level 7. 네모난 달팽이 미로 ────────────────────────────
// randomVariants: 라운드마다 randomVariants.ts 의 generateSquareSpiralVariant 가 새 네모 나선을 만든다.
// 아래 variants 는 생성 범위를 정한 기준 자료이며, 모든 라운드의 회전 수는 2 로 같다.

const level7: LevelConfig = {
  ...COMMON,
  levelId: 7,
  levelType: LevelType.SQUARE_SPIRAL,
  timeLimitSeconds: 55,
  randomVariants: true,
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(50),

  walls: {
    hasWalls: true,
    corridorWidth: 50,
    wallThickness: 8,
    cornerRadius: 24,
    minCorridorWidth: 44,
  },
  pathConstraints: {
    variants: [
      {
        turns: 2,
        outerSize: 0.8,
        innerSize: 0.23,
        clockwise: true,
        startOutside: true,
        startDirection: "RIGHT",
      },
      {
        turns: 2,
        outerSize: 0.8,
        innerSize: 0.23,
        clockwise: false,
        startOutside: true,
        startDirection: "DOWN",
      },
      {
        turns: 2,
        outerSize: 0.8,
        innerSize: 0.23,
        clockwise: true,
        startOutside: false,
        startDirection: "LEFT",
      },
      {
        turns: 2,
        outerSize: 0.8,
        innerSize: 0.23,
        clockwise: false,
        startOutside: false,
        startDirection: "UP",
      },
      {
        turns: 2, // 라운드 5 만 난이도가 튀지 않도록 다른 라운드와 같게 (기존 2.5 / 0.2)
        outerSize: 0.8,
        innerSize: 0.23,
        clockwise: true,
        startOutside: true,
        startDirection: "DOWN",
      },
    ],
  },
};

// ── Level 8. 첫 갈림길 미로 (일자 + ㄱ/ㄴ 조합) ──────────────
// 학습 목표: 갈림길 1개 · 막다른 길 1개 경험, 잘못 들어간 뒤 되돌아오기
// 구조: START ─→ JUNCTION ─→ GOAL (정답) + JUNCTION ─→ DEAD_END
// Round 1~5는 같은 복잡도, 방향·배치만 다르게 한다.
// randomVariants: 라운드마다 randomVariants.ts 의 generateBranchedVariant 가 새 갈림길 미로를 만든다.
// 아래 variants 5개는 생성 범위(구간 길이, 막다른 길 길이, 갈림길 구조)를 정한 기준 자료다.

const level8: LevelConfig = {
  ...COMMON,
  levelId: 8,
  levelType: LevelType.BRANCHED,
  timeLimitSeconds: 55,
  randomVariants: true,
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(84),
  walls: {
    hasWalls: true,
    corridorWidth: 84,
    wallThickness: 14,
    cornerRadius: 36,
    minCorridorWidth: 52,
  },
  pathConstraints: {
    variants: [
      // R1: 가로 일자 메인, 중간에서 위로 막다른 길 (T자)
      //     START ─── JUNCTION ─── GOAL
      //                   │
      //                DEAD_END
      {
        mainPoints: [
          { x: -0.38, y: 0 },
          { x: 0, y: 0 },
          { x: 0.38, y: 0 },
        ],
        branchPoints: [
          { x: 0, y: 0 },
          { x: 0, y: -0.32 },
        ],
      },
      // R2: 세로 일자 메인, 중간에서 오른쪽으로 막다른 길
      //     START
      //       │
      //    JUNCTION ── DEAD_END
      //       │
      //      GOAL
      {
        mainPoints: [
          { x: 0, y: -0.4 },
          { x: 0, y: 0 },
          { x: 0, y: 0.4 },
        ],
        branchPoints: [
          { x: 0, y: 0 },
          { x: 0.32, y: 0 },
        ],
      },
      // R3: ㄱ자 메인 (오른쪽→아래) + 갈림에서 위쪽으로 막다른 길
      //              DEAD
      //               ↑
      //     START ─── JUNCTION
      //                   │
      //                   ↓
      //                  GOAL
      {
        mainPoints: [
          { x: -0.32, y: -0.12 },
          { x: 0.2, y: -0.12 },
          { x: 0.2, y: 0.36 },
        ],
        branchPoints: [
          { x: 0.2, y: -0.12 },
          { x: 0.2, y: -0.38 },
        ],
      },
      // R4: ㄴ자 메인 (아래→오른쪽) + 갈림에서 왼쪽으로 막다른 길
      //     START
      //       │
      //  DEAD ← JUNCTION ─── GOAL
      {
        mainPoints: [
          { x: -0.1, y: -0.36 },
          { x: -0.1, y: 0.18 },
          { x: 0.36, y: 0.18 },
        ],
        branchPoints: [
          { x: -0.1, y: 0.18 },
          { x: -0.38, y: 0.18 },
        ],
      },
      // R5: 가로→아래→오른쪽 (ㄱ 후 일자) 메인, 첫 코너에서 위쪽 막다른 길
      //     DEAD
      //       ↑
      //     START ─── J ─── (아래) ─── GOAL (오른쪽)
      {
        mainPoints: [
          { x: -0.36, y: -0.12 },
          { x: 0.12, y: -0.12 },
          { x: 0.12, y: 0.32 },
          { x: 0.38, y: 0.32 },
        ],
        branchPoints: [
          { x: 0.12, y: -0.12 },
          { x: 0.12, y: -0.38 },
        ],
      },
    ],
  },
};

// ── Level 9. 갈림길이 두 번 나오는 미로 ─────────────────────
// 학습 목표: 연속된 두 번의 선택 (START → 갈림길 A → 갈림길 B → GOAL), 갈림길마다 막다른 길 1개
// 보드를 넓게 쓰도록 통로를 Level 8(폭 84 / 벽 14)보다 좁게 잡는다. 구슬(반지름 16)이 지나기에 충분하다.
// randomVariants: 라운드마다 generateMultiBranchedVariant 가 4×4 격자 위에서 새 미로를 만든다.
// variants 는 기준 자료용 예시 1개다(랜덤 생성이 꺼졌을 때만 사용).

const level9: LevelConfig = {
  ...COMMON,
  levelId: 9,
  levelType: LevelType.MULTI_BRANCHED,
  junctionCount: 2,
  timeLimitSeconds: 65,
  randomVariants: true,
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(66),
  walls: {
    hasWalls: true,
    corridorWidth: 66,
    wallThickness: 10,
    cornerRadius: 28,
    minCorridorWidth: 48,
  },
  pathConstraints: {
    variants: [
      {
        mainPoints: [
          { x: -0.33, y: -0.33 },
          { x: -0.33, y: -0.11 },
          { x: 0.11, y: -0.11 },
          { x: 0.11, y: 0.11 },
          { x: 0.11, y: 0.33 },
          { x: 0.33, y: 0.33 },
        ],
        branches: [
          [
            { x: -0.33, y: -0.11 },
            { x: -0.11, y: -0.11 },
            { x: -0.11, y: 0.33 },
          ],
          [
            { x: 0.11, y: 0.11 },
            { x: 0.33, y: 0.11 },
            { x: 0.33, y: -0.11 },
          ],
        ],
      },
    ],
  },
};

// ── Level 10. 갈림길이 세 번 나오는 미로 ─────────────────────
// 학습 목표: 연속된 세 번의 선택 (START → A → B → C → GOAL), 갈림길마다 막다른 길 1개
// Level 9 와 같은 생성기(MULTI_BRANCHED)를 junctionCount 만 3 으로 바꿔 재사용한다.
// 통로 폭 / 벽 두께 / 구슬 크기는 Level 9 와 동일하고, 갈림길이 늘어난 만큼 5×5 격자를 쓴다.
// variants 는 랜덤 생성이 꺼졌을 때만 쓰는 기준 예시 1개다.

const level10: LevelConfig = {
  ...COMMON,
  levelId: 10,
  levelType: LevelType.MULTI_BRANCHED,
  junctionCount: 3,
  timeLimitSeconds: 75,
  randomVariants: true,
  // 5×5 구조는 그대로 두고 칸 간격만 넓혀(가로: 보드 폭이 허용하는 최대, 세로: 적당히) 통로 벽이 겹치지 않게 한다
  gridStretch: { pitchYMax: 0.26, edgePadPx: 2 },
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(66),

  walls: {
    hasWalls: true,
    corridorWidth: 66,
    wallThickness: 10,
    cornerRadius: 28,
    minCorridorWidth: 48,
  },
  pathConstraints: {
    variants: [
      {
        mainPoints: [
          { x: -0.36, y: -0.36 },
          { x: -0.36, y: -0.18 },
          { x: 0, y: -0.18 },
          { x: 0, y: 0.18 },
          { x: 0.36, y: 0.18 },
          { x: 0.36, y: 0.36 },
        ],
        branches: [
          [
            { x: -0.36, y: -0.18 },
            { x: -0.18, y: -0.18 },
            { x: -0.18, y: 0.18 },
          ],
          [
            { x: 0, y: -0.18 },
            { x: 0.36, y: -0.18 },
            { x: 0.36, y: -0.36 },
          ],
          [
            { x: 0, y: 0.18 },
            { x: 0, y: 0.36 },
            { x: -0.36, y: 0.36 },
          ],
        ],
      },
    ],
  },
};

// ── Level 11. 직사각형 보드를 꽉 채우는 갈림길 3개 미로 ──────────
// 난이도는 Level 10 과 같다: 갈림길 3개, 갈림길마다 선택지 2개, 막다른 길 3개.
// 달라지는 것은 미로판의 쓰임새다. 정사각형 격자(4×4, 5×5)가 아니라 실제 게임판의 가로세로 비율에서
// 열/행 수와 칸 간격을 계산한다 (rectBranched.ts). 통로 폭 / 벽 두께 / 구슬 크기는 Level 9~10 과 같다.
// 보드가 세로로 길어 경로가 길어지므로 제한 시간만 늘렸다.
// variants 는 랜덤 생성이 꺼졌을 때만 쓰는 기준 예시 1개다.

const level11: LevelConfig = {
  ...COMMON,
  levelId: 11,
  levelType: LevelType.RECT_BRANCHED,
  junctionCount: 3,
  timeLimitSeconds: 85,
  randomVariants: true,
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(66),
  walls: {
    hasWalls: true,
    corridorWidth: 66,
    wallThickness: 10,
    cornerRadius: 28,
    minCorridorWidth: 48,
  },
  pathConstraints: {
    variants: [
      {
        mainPoints: [
          { x: -0.3, y: -0.8 },
          { x: -0.3, y: -0.4 },
          { x: 0.1, y: -0.4 },
          { x: 0.1, y: 0 },
          { x: -0.3, y: 0 },
          { x: -0.3, y: 0.4 },
          { x: 0.3, y: 0.4 },
          { x: 0.3, y: 0.8 },
        ],
        branches: [
          [
            { x: -0.3, y: -0.4 },
            { x: -0.3, y: -0.2 },
          ],
          [
            { x: 0.1, y: 0 },
            { x: 0.3, y: 0 },
            { x: 0.3, y: -0.4 },
          ],
          [
            { x: -0.3, y: 0.4 },
            { x: -0.3, y: 0.8 },
          ],
        ],
      },
    ],
  },
};

// ── Level 12. 실제 자석미로 교구판: 외곽 통로 + 내부 통로, 정답 경로가 여러 개 ──
// 보드 전체가 하나의 미로다 (gridMaze.ts). 출발지와 목적지는 외곽 통로 위에 있고,
// 바깥으로 돌아가도(외곽 경로), 안쪽으로 질러가도(내부 경로) 목적지에 도착한다. 순환 구조를 허용한다.
// 통로 폭/벽 두께는 격자를 촘촘하게 쓰도록 Level 9~11(66/10)보다 조금 좁게(56/10) 잡았다. 구슬(반지름 16)에는 충분하다.
// 코너 둥글기(cornerRadius)는 0: 통로가 칸 단위 직선 구간이고, 렌더링과 충돌이 같은 중심선을 쓴다.
// pathConstraints.variants 는 쓰지 않는다 (형태는 보드 크기와 시드로 생성).

const level12: LevelConfig = {
  ...COMMON,
  levelId: 12,
  levelType: LevelType.GRID_MAZE,
  timeLimitSeconds: 95,
  randomVariants: true,
  // ballRadius: MAZE_BALL_RADIUS,
  ballRadius: getBallRadius(56),
  walls: {
    hasWalls: true,
    corridorWidth: 56,
    wallThickness: 10,
    cornerRadius: 0,
    minCorridorWidth: 40,
  },
  pathConstraints: { variants: [] },
};

// ── Level 13. Level 12 와 같은 격자 미로 + 가운데에 자석 좌석이 있는 막대 장애물 1개 ──
// 미로 생성/검증은 Level 12 와 똑같이 GRID_MAZE 를 그대로 쓴다 (새 미로 알고리즘 없음).
// 통로 폭/벽 두께/쇠구슬 크기/제한 시간/라운드 수도 Level 12 와 같다. 달라지는 것은 막대가 있다는 것뿐이다.
// 5라운드 모두 같은 난이도이고, 라운드마다 새 미로에 맞게 막대의 위치와 방향만 다시 정해진다.
// 막대는 회전하지 않는다. 길이 = 통로 폭 × 1.8, 두께 = 통로 폭 × 0.8 (통로 폭 56 기준 길이 ≈ 101, 두께 ≈ 45).
// 격자 한 칸(통로 폭 × 1.5 정도)보다 길어서 가로 막대는 가로 통로로만, 세로 막대는 세로 통로로만 지나간다.
// 두께가 통로 폭의 80% 라서 통로에 꽉 끼듯 움직이고(옆 여유 ≈ 통로 폭의 10%), 쇠구슬(지름 = 통로 폭의 75%)은 막대 옆으로 비집고 지나가지 못한다.

const level13: LevelConfig = {
  ...level12,
  levelId: 13,
  movableObstacle: { lengthRatio: 1.8, thicknessRatio: 0.8 },
};

// ── Level 14. Level 13 과 모든 것이 같고, 막대 장애물이 1개 → 2개 ──
// Level 13 설정(level13)은 그대로 두고 그것을 이어받는다. 달라지는 것은 막대 개수(count: 2)뿐이다.
// 미로/통로 폭/쇠구슬/제한 시간/5라운드/막대 크기는 Level 13 과 같다. 막대 1은 Level 13 의 막대 그대로이고,
// 막대 2가 추가된다. 두 막대의 방향(가로/세로)과 시작 위치는 라운드마다 따로 정해진다 (같은 시드면 같은 결과).

const level14: LevelConfig = {
  ...level13,
  levelId: 14,
  movableObstacle: { ...level13.movableObstacle!, count: 2 },
};

// ── Level 15. Level 14 와 같은 미로 + 같은 막대 2개. 달라지는 것은 출발점/목적지/막대 시작 위치뿐 ──
// 미로(벽/통로)는 Level 14 와 같은 시드로 만들어서 모양이 그대로다 (mazeSourceLevelId: 14).
// 쇠구슬 출발점과 목적지는 "서로 겹치지 않는 경로가 정확히 2개"인 두 갈래 길의 양쪽 끝에 놓는다 (forkLayout).
// 막대 1(A)은 출발점 가까이, 막대 2(B)는 목적지 가까이의 가장 짧은 경로 위에 놓인다.
// 막대를 반드시 치워야 하는 레벨은 아니다: 막대를 옮겨서 가도 되고, 막대가 없는 다른 갈래로 돌아가도 된다.
// (둘 다 가능한 배치만 확정한다 - collisionGeometry.chooseNearEndBars)

const level15: LevelConfig = {
  ...level14,
  levelId: 15,
  mazeSourceLevelId: 14,
  forkLayout: true,
  movableObstacle: { ...level14.movableObstacle!, placement: "NEAR_ENDS" },
};

// ── Level 16: 두 막대 중 하나만 옮겨도 길이 열린다 ──
// 미로/출발점/목적지는 Level 15 와 완전히 같다. 두 갈래 길 중 한쪽(정답 경로)은 막대 A, 다른 쪽(우회로)은 막대 B 가 막는다.
// 처음엔 둘 다 막혀서 통과 불가, A 만 옮겨도 / B 만 옮겨도 / 둘 다 옮겨도 통과 가능한 배치만 확정한다
// (collisionGeometry.chooseRouteBars).
const level16: LevelConfig = {
  ...level15,
  levelId: 16,
  movableObstacle: { ...level15.movableObstacle!, placement: "TWO_ROUTES" },
};

export const LEVEL_CONFIGS: readonly LevelConfig[] = [
  level1,
  level2,
  level3,
  level4,
  level5,
  level6,
  level7,
  level8,
  level9,
  level10,
  level11,
  level12,
  level13,
  level14,
  level15,
  level16,
];

/**
 * 통로/벽/구슬의 기준이 되는 보드 한 변(px).
 */
export const REFERENCE_BOARD_PX = 430;

/** 보드 한 변이 boardSidePx 일 때의 비율(최대 1) */
export function boardScale(boardSidePx: number): number {
  return Math.min(1, boardSidePx / REFERENCE_BOARD_PX);
}

/** 벽이 있는 레벨의 설정을 보드 크기에 맞게 줄인다. */
export function fitConfigToBoard(
  config: LevelConfig,
  boardSidePx: number,
): LevelConfig {
  const k = boardScale(boardSidePx);

  if (!config.walls.hasWalls || k >= 1) return config;

  const w = config.walls;

  return {
    ...config,
    ballRadius: config.ballRadius * k,
    walls: {
      ...w,
      corridorWidth: w.corridorWidth * k,
      wallThickness: w.wallThickness * k,
      cornerRadius: w.cornerRadius * k,
      minCorridorWidth: w.minCorridorWidth * k,
    },
  } as LevelConfig;
}

export function getLevelConfig(levelId: number): LevelConfig {
  const config = LEVEL_CONFIGS.find((c) => c.levelId === levelId);

  if (!config) {
    throw new Error(`[levelConfigs] Level ${levelId} 설정이 없습니다`);
  }

  return config;
}
