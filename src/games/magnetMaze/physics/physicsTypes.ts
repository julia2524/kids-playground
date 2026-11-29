// import type { SharedValue } from "react-native-reanimated";

// // 쇠구슬 상태 (worklet에서 쓰기 편하도록 숫자 상수로 정의)
// export const BallMode = {
//   FREE: 0, // 자유 상태
//   ATTACHED: 1, // 자석펜에 부착
//   RELEASED: 2, // 방금 분리되어 굴러가는 중
// } as const;

// // 움직이는 장애물 상태 (Level 13 전용)
// export const ObstacleMode = {
//   FREE: 0, // 정지/자유 상태
//   ATTACHED: 1, // 자석펜에 부착
//   RELEASED: 2, // 방금 분리되어 미끄러지는 중
// } as const;

// // 이번 터치(펜을 잡은 동안)에서 조작하는 대상. 터치 시작 때 한 번 정하고 손을 뗄 때까지 바꾸지 않는다.
// export const PenTarget = {
//   NONE: 0, // 아무것도 잡지 않음 → 기존 동작 그대로 (쇠구슬이 자기력 범위 안이면 끌려옴)
//   BALL: 1, // 쇠구슬을 잡음 (기존 동작과 같음)
//   OBSTACLE: 2, // 장애물을 잡음
// } as const;

// // 물리 계산과 렌더링이 함께 읽고 쓰는 값들. 전부 "게임 보드 기준 좌표"다.
// export interface PhysicsShared {
//   // 보드 크기
//   boardW: SharedValue<number>;
//   boardH: SharedValue<number>;

//   // 쇠구슬
//   ballX: SharedValue<number>;
//   ballY: SharedValue<number>;
//   ballVX: SharedValue<number>;
//   ballVY: SharedValue<number>;
//   ballMode: SharedValue<number>;
//   ballRadius: SharedValue<number>; // 레벨마다 다를 수 있음
//   // 부착 시 (구슬 - 자석끝) 상대 좌표. 0으로 서서히 줄어들며 "착!" 하고 빨려 붙는다
//   attachOffX: SharedValue<number>;
//   attachOffY: SharedValue<number>;

//   // 자석펜 (손가락 위치 = 펜 중심)
//   penX: SharedValue<number>;
//   penY: SharedValue<number>;
//   penActive: SharedValue<number>; // 1 = 터치 중
//   /** 미로 바깥 투명 여유 공간 두께(px). 자석 끝은 미로 사각형 바깥 이만큼까지 나갈 수 있다 (구슬은 못 나감) */
//   penMargin: SharedValue<number>;
//   penVX: SharedValue<number>; // 자석 끝의 부드러운 속도 (손 뗄 때 관성에 사용)
//   penVY: SharedValue<number>;
//   prevTipX: SharedValue<number>;
//   prevTipY: SharedValue<number>;

//   // 벽 (라운드 시작 때 한 번 계산해서 넣어 두고, 매 프레임 읽기만 한다)
//   wallSegs: SharedValue<number[]>; // 통로 중심선 선분 [ax, ay, bx, by, ...] (보드 px)
//   wallCount: SharedValue<number>; // 선분 개수. 0 이면 벽 없음(충돌 안 함)
//   wallReach: SharedValue<number>; // 구슬 "중심"이 중심선에서 떨어질 수 있는 최대 거리
//   /** 1 = 라운드 확정(성공/실패) → 입력 차단, 물리 정지 */
//   locked: SharedValue<number>;
//   /** 목적지 도착 판정 영역 (보드 px). goalR <= 0 이면 목적지 없음 */
//   goalX: SharedValue<number>;
//   goalY: SharedValue<number>;
//   goalR: SharedValue<number>;

//   // ── 벽 충돌음 이벤트 (물리 → 화면). 화면은 wallCollisionEvent 가 바뀐 것을 보고 소리를 낸다 ──
//   /** 새 충돌이 생길 때마다 1씩 증가하는 번호 (boolean 이 아니라 카운터라서 프레임 사이에 누락되지 않음) */
//   wallCollisionEvent: SharedValue<number>;
//   /** 가장 최근 충돌의 강도 0~1 (법선 방향 충돌 속도 / MAX_SPEED) */
//   wallCollisionIntensity: SharedValue<number>;
//   /** 벽 접촉 유지 시간(초). 0 = 접촉 없음. 접촉이 끊긴 뒤 잠깐 남겨 두어 벽 슬라이딩 중 소리 반복을 막는다 */
//   wallContactTime: SharedValue<number>;
//   /**
//    * 최근 소리를 낸 접촉면 법선 2개 [ax, ay, bx, by, 다음에 덮어쓸 슬롯(0|1)].
//    * 코너(면 2개에 동시에 닿음)에서 소리가 번갈아 반복되지 않으면서, 새로운 면에 부딪힌 것은 구별하는 데 쓴다
//    */
//   wallContactNormals: SharedValue<number[]>;

//   // ── 막대 장애물 (Level 13 전용). obstacleEnabled === 0 이면 아래 값은 전부 쓰이지 않는다 ──
//   // 막대 = 중앙 자석 좌석(obstacleX/Y)을 기준으로 고정 방향(obstacleDirX/Y)으로 길게 뻗은 둥근 막대.
//   // 회전하지 않으므로 방향과 크기는 라운드 시작 때 한 번 정하고 끝까지 그대로다.
//   /** 1 = 이 레벨에 막대가 있음. 0 이면 stepPhysics 는 기존 쇠구슬 물리만 실행한다 */
//   obstacleEnabled: SharedValue<number>;
//   /** 중앙 자석 좌석의 위치 (= 막대의 중심) */
//   obstacleX: SharedValue<number>;
//   obstacleY: SharedValue<number>;
//   obstacleVX: SharedValue<number>;
//   obstacleVY: SharedValue<number>;
//   obstacleMode: SharedValue<number>;
//   /** 막대 전체 길이의 절반 (끝의 반원 포함) */
//   obstacleHalfLength: SharedValue<number>;
//   /** 막대 두께의 절반 */
//   obstacleHalfThickness: SharedValue<number>;
//   /** 고정 방향 단위벡터. 가로 막대 (1,0), 세로 막대 (0,1) */
//   obstacleDirX: SharedValue<number>;
//   obstacleDirY: SharedValue<number>;
//   /** 막대 중심축 위의 모든 점이 통로 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - 막대 반두께 */
//   obstacleWallReach: SharedValue<number>;
//   /** 부착 시 (좌석 - 자석끝) 상대 좌표. 0으로 서서히 줄어든다 (쇠구슬의 attachOff 와 같은 방식) */
//   obstacleAttachOffX: SharedValue<number>;
//   obstacleAttachOffY: SharedValue<number>;
//   /** PenTarget. 터치 시작 때 정하고, 잡은 뒤에는 손을 뗄 때까지 바뀌지 않는다 */
//   penTarget: SharedValue<number>;
// }

import type { SharedValue } from "react-native-reanimated";

// 쇠구슬 상태 (worklet에서 쓰기 편하도록 숫자 상수로 정의)
export const BallMode = {
  FREE: 0, // 자유 상태
  ATTACHED: 1, // 자석펜에 부착
  RELEASED: 2, // 방금 분리되어 굴러가는 중
} as const;

// 움직이는 장애물 상태 (Level 13 전용)
export const ObstacleMode = {
  FREE: 0, // 정지/자유 상태
  ATTACHED: 1, // 자석펜에 부착
  RELEASED: 2, // 방금 분리되어 미끄러지는 중
} as const;

// 이번 터치(펜을 잡은 동안)에서 조작하는 대상. 터치 시작 때 한 번 정하고 손을 뗄 때까지 바꾸지 않는다.
export const PenTarget = {
  NONE: 0, // 아무것도 잡지 않음 → 기존 동작 그대로 (쇠구슬이 자기력 범위 안이면 끌려옴)
  BALL: 1, // 쇠구슬을 잡음 (기존 동작과 같음)
  OBSTACLE: 2, // 장애물(막대) 1의 중앙 좌석을 잡음. Level 13 의 막대이며 값은 바꾸지 않는다
  OBSTACLE_2: 3, // 장애물(막대) 2의 중앙 좌석을 잡음 (Level 14 전용)
} as const;

// 물리 계산과 렌더링이 함께 읽고 쓰는 값들. 전부 "게임 보드 기준 좌표"다.
export interface PhysicsShared {
  // 보드 크기
  boardW: SharedValue<number>;
  boardH: SharedValue<number>;

  // 쇠구슬
  ballX: SharedValue<number>;
  ballY: SharedValue<number>;
  ballVX: SharedValue<number>;
  ballVY: SharedValue<number>;
  ballMode: SharedValue<number>;
  ballRadius: SharedValue<number>; // 레벨마다 다를 수 있음
  // 부착 시 (구슬 - 자석끝) 상대 좌표. 0으로 서서히 줄어들며 "착!" 하고 빨려 붙는다
  attachOffX: SharedValue<number>;
  attachOffY: SharedValue<number>;

  // 자석펜 (손가락 위치 = 펜 중심)
  penX: SharedValue<number>;
  penY: SharedValue<number>;
  penActive: SharedValue<number>; // 1 = 터치 중
  /** 미로 바깥 투명 여유 공간 두께(px). 자석 끝은 미로 사각형 바깥 이만큼까지 나갈 수 있다 (구슬은 못 나감) */
  penMargin: SharedValue<number>;
  penVX: SharedValue<number>; // 자석 끝의 부드러운 속도 (손 뗄 때 관성에 사용)
  penVY: SharedValue<number>;
  prevTipX: SharedValue<number>;
  prevTipY: SharedValue<number>;

  // 벽 (라운드 시작 때 한 번 계산해서 넣어 두고, 매 프레임 읽기만 한다)
  wallSegs: SharedValue<number[]>; // 통로 중심선 선분 [ax, ay, bx, by, ...] (보드 px)
  wallCount: SharedValue<number>; // 선분 개수. 0 이면 벽 없음(충돌 안 함)
  wallReach: SharedValue<number>; // 구슬 "중심"이 중심선에서 떨어질 수 있는 최대 거리
  /** 1 = 라운드 확정(성공/실패) → 입력 차단, 물리 정지 */
  locked: SharedValue<number>;
  /** 목적지 도착 판정 영역 (보드 px). goalR <= 0 이면 목적지 없음 */
  goalX: SharedValue<number>;
  goalY: SharedValue<number>;
  goalR: SharedValue<number>;

  // ── 벽 충돌음 이벤트 (물리 → 화면). 화면은 wallCollisionEvent 가 바뀐 것을 보고 소리를 낸다 ──
  /** 새 충돌이 생길 때마다 1씩 증가하는 번호 (boolean 이 아니라 카운터라서 프레임 사이에 누락되지 않음) */
  wallCollisionEvent: SharedValue<number>;
  /** 가장 최근 충돌의 강도 0~1 (법선 방향 충돌 속도 / MAX_SPEED) */
  wallCollisionIntensity: SharedValue<number>;
  /** 벽 접촉 유지 시간(초). 0 = 접촉 없음. 접촉이 끊긴 뒤 잠깐 남겨 두어 벽 슬라이딩 중 소리 반복을 막는다 */
  wallContactTime: SharedValue<number>;
  /**
   * 최근 소리를 낸 접촉면 법선 2개 [ax, ay, bx, by, 다음에 덮어쓸 슬롯(0|1)].
   * 코너(면 2개에 동시에 닿음)에서 소리가 번갈아 반복되지 않으면서, 새로운 면에 부딪힌 것은 구별하는 데 쓴다
   */
  wallContactNormals: SharedValue<number[]>;

  // ── 막대 장애물 (Level 13 전용). obstacleEnabled === 0 이면 아래 값은 전부 쓰이지 않는다 ──
  // 막대 = 중앙 자석 좌석(obstacleX/Y)을 기준으로 고정 방향(obstacleDirX/Y)으로 길게 뻗은 둥근 막대.
  // 회전하지 않으므로 방향과 크기는 라운드 시작 때 한 번 정하고 끝까지 그대로다.
  /** 1 = 이 레벨에 막대가 있음. 0 이면 stepPhysics 는 기존 쇠구슬 물리만 실행한다 */
  obstacleEnabled: SharedValue<number>;
  /** 중앙 자석 좌석의 위치 (= 막대의 중심) */
  obstacleX: SharedValue<number>;
  obstacleY: SharedValue<number>;
  obstacleVX: SharedValue<number>;
  obstacleVY: SharedValue<number>;
  obstacleMode: SharedValue<number>;
  /** 막대 전체 길이의 절반 (끝의 반원 포함) */
  obstacleHalfLength: SharedValue<number>;
  /** 막대 두께의 절반 */
  obstacleHalfThickness: SharedValue<number>;
  /** 고정 방향 단위벡터. 가로 막대 (1,0), 세로 막대 (0,1) */
  obstacleDirX: SharedValue<number>;
  obstacleDirY: SharedValue<number>;
  /** 막대 중심축 위의 모든 점이 통로 중심선에서 떨어질 수 있는 최대 거리 = corridorWidth / 2 - 막대 반두께 */
  obstacleWallReach: SharedValue<number>;
  /** 부착 시 (좌석 - 자석끝) 상대 좌표. 0으로 서서히 줄어든다 (쇠구슬의 attachOff 와 같은 방식) */
  obstacleAttachOffX: SharedValue<number>;
  obstacleAttachOffY: SharedValue<number>;
  /** PenTarget. 터치 시작 때 정하고, 잡은 뒤에는 손을 뗄 때까지 바뀌지 않는다 */
  penTarget: SharedValue<number>;

  // ── 막대 장애물 2 (Level 14 전용). obstacle2Enabled === 0 이면 아래 값은 전부 쓰이지 않는다 ──
  // 위의 obstacle* 는 "막대 1"(Level 13 의 막대 그대로)의 상태이고, 아래는 막대 2의 독립된 상태다.
  // 엔진은 같은 물리 함수를 두 막대에 적용하되(physicsEngine 의 barView1/barView2), 값은 서로 공유하지 않는다.
  obstacle2Enabled: SharedValue<number>;
  obstacle2X: SharedValue<number>;
  obstacle2Y: SharedValue<number>;
  obstacle2VX: SharedValue<number>;
  obstacle2VY: SharedValue<number>;
  obstacle2Mode: SharedValue<number>;
  obstacle2HalfLength: SharedValue<number>;
  obstacle2HalfThickness: SharedValue<number>;
  obstacle2DirX: SharedValue<number>;
  obstacle2DirY: SharedValue<number>;
  obstacle2WallReach: SharedValue<number>;
  obstacle2AttachOffX: SharedValue<number>;
  obstacle2AttachOffY: SharedValue<number>;

  // ── 아래는 엔진이 "막대 한 개짜리 뷰"를 만들 때만 채우는 선택 필드다 (PlayScreen 은 만들지 않는다) ──
  /** 이 뷰가 다루는 막대를 잡았을 때의 PenTarget 값. 없으면 PenTarget.OBSTACLE (= 막대 1) */
  barTarget?: number;
  /** 상대 막대(rival). 막대끼리는 서로 관통하지 않는다: 움직이는 쪽이 상대를 고정된 장애물로 보고 멈춘다 */
  rivalEnabled?: SharedValue<number>;
  rivalX?: SharedValue<number>;
  rivalY?: SharedValue<number>;
  rivalDirX?: SharedValue<number>;
  rivalDirY?: SharedValue<number>;
  rivalHalfLength?: SharedValue<number>;
  rivalHalfThickness?: SharedValue<number>;
}
