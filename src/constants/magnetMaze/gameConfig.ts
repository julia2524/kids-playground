// // 모든 단위는 게임 보드 기준 px. 실제 기기에서 테스트하며 조정하세요.
// export const GAME_CONFIG = {
//   // 자석펜 (손가락 = 펜 중심, 자석 끝은 중심에서 위쪽으로 떨어져 있음)
//   // 손가락 위치 = 펜 그림의 중심. 자석 끝(구슬이 붙는 점)은 손가락 위쪽에 있어서 손에 가려지지 않음

//   // 자석펜
//   PEN_WIDTH: 48,
//   PEN_HEIGHT: 145,
//   TIP_OFFSET_X: 0,
//   TIP_OFFSET_Y: -68, // 펜 중심 → 자석 끝 상대 좌표 (펜 그림을 바꾸면 이 값만 조정)

//   // 쇠구슬
//   BALL_RADIUS: 22,

//   // 목표 지점 (현재는 그림용, 도착 판정은 다음 단계에서 사용)
//   GOAL_RADIUS: 36,

//   // 자기력
//   MAGNET_RANGE: 150, // 영향 범위
//   MAGNET_MAX_ACCEL: 2600, // px/s^2 (가까울수록 강함)
//   ATTACH_DISTANCE: 40, // 이 거리 안이면 착! 부착

//   // 이동
//   MAX_SPEED: 900, // px/s
//   FRICTION: 2.5, // 클수록 빨리 멈춤 (구슬이 굴러가는 느낌)
//   WALL_BOUNCE: 0.6, // 보드 테두리 반발 계수. 모든 레벨 공통 (Level 1 의 튕김 기준)
//   ATTACH_SNAP_RATE: 14, // 부착 시 끝부분으로 빨려 들어가는 속도
//   RELEASE_INERTIA: 0.9, // 손 뗄 때 펜 속도를 얼마나 전달할지 (0 = 즉시 정지)
//   MAX_RELEASE_SPEED: 700,

//   // 벽 충돌
//   COLLISION_STEP: 8, // 한 번에 이동할 최대 거리(px). 빠른 이동도 이 간격으로 쪼개 검사해서 벽을 뛰어넘지 못함
//   MAX_FOLLOW_STEPS: 80, // 부착 상태에서 한 프레임에 따라갈 수 있는 최대 횟수 (80 × 8px)
//   PATH_WALL_BOUNCE: 0.6, // 경로(미로) 벽 반발 계수. 보드 테두리와 따로 조절 가능 (기존 WALL_RESTITUTION 0.2 → Level 1 과 같은 튕김으로 통일. 0 = 안 튕김)
//   DETACH_DISTANCE: 90, // 벽에 막혀 자석 끝과 이만큼 멀어지면 자석이 구슬을 놓침

//   MAX_DT: 1 / 30, // 프레임이 늦어도 움직임이 튀지 않도록 제한
// };

// 모든 단위는 게임 보드 기준 px. 실제 기기에서 테스트하며 조정하세요.
export const GAME_CONFIG = {
  // 자석펜 (손가락 = 펜 중심, 자석 끝은 중심에서 위쪽으로 떨어져 있음)
  // 손가락 위치 = 펜 그림의 중심. 자석 끝(구슬이 붙는 점)은 손가락 위쪽에 있어서 손에 가려지지 않음

  // 자석펜
  PEN_WIDTH: 48,
  PEN_HEIGHT: 145,
  TIP_OFFSET_X: 0,
  TIP_OFFSET_Y: -68, // 펜 중심 → 자석 끝 상대 좌표 (펜 그림을 바꾸면 이 값만 조정)

  // 쇠구슬
  BALL_RADIUS: 22,

  // 목표 지점 (현재는 그림용, 도착 판정은 다음 단계에서 사용)
  GOAL_RADIUS: 36,

  // 자기력
  MAGNET_RANGE: 150, // 영향 범위
  MAGNET_MAX_ACCEL: 2600, // px/s^2 (가까울수록 강함)
  ATTACH_DISTANCE: 40, // 이 거리 안이면 착! 부착

  // 이동
  MAX_SPEED: 900, // px/s
  FRICTION: 2.5, // 클수록 빨리 멈춤 (구슬이 굴러가는 느낌)
  WALL_BOUNCE: 0.6, // 보드 테두리 반발 계수. 모든 레벨 공통 (Level 1 의 튕김 기준)
  ATTACH_SNAP_RATE: 14, // 부착 시 끝부분으로 빨려 들어가는 속도
  RELEASE_INERTIA: 0.9, // 손 뗄 때 펜 속도를 얼마나 전달할지 (0 = 즉시 정지)
  MAX_RELEASE_SPEED: 700,

  // 벽 충돌
  COLLISION_STEP: 8, // 한 번에 이동할 최대 거리(px). 빠른 이동도 이 간격으로 쪼개 검사해서 벽을 뛰어넘지 못함
  MAX_FOLLOW_STEPS: 80, // 부착 상태에서 한 프레임에 따라갈 수 있는 최대 횟수 (80 × 8px)
  PATH_WALL_BOUNCE: 0.6, // 경로(미로) 벽 반발 계수. 보드 테두리와 따로 조절 가능 (기존 WALL_RESTITUTION 0.2 → Level 1 과 같은 튕김으로 통일. 0 = 안 튕김)
  DETACH_DISTANCE: 90, // 벽에 막혀 자석 끝과 이만큼 멀어지면 자석이 구슬을 놓침

  MAX_DT: 1 / 30, // 프레임이 늦어도 움직임이 튀지 않도록 제한

  // 움직이는 장애물 (Level 13 전용. 다른 레벨의 물리에는 쓰이지 않는다)
  // 반지름/질량은 레벨 설정(movableObstacle.radiusRatio)과 통로 폭에서 계산한다. 질량은 반지름² (면적) 비례.
  OBSTACLE_BALL_RESTITUTION: 0.25, // 장애물 ↔ 쇠구슬 충돌 반발 계수 (작을수록 "툭" 밀어내는 느낌)
  OBSTACLE_MIN_REACH: 2.5, // 장애물 중심이 중심선에서 움직일 수 있는 최소 여유(px). 이보다 좁으면 반지름을 줄인다
  OBSTACLE_SEPARATION_ITERS: 6, // 한 번의 겹침 해소에서 반복할 최대 횟수 (벽에 끼인 경우 다른 쪽이 대신 밀려나도록)
  OBSTACLE_SEPARATION_SLOP: 0.02, // 겹침 해소 후 남기는 아주 작은 틈(px). 같은 접촉이 프레임마다 다시 겹치며 떨리는 것을 막는다
};
