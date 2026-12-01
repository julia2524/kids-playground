import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";

import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import {
  runOnJS,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import styled from "styled-components/native";

// ============================================================
// Kids Playground 공통 컴포넌트
// ============================================================

import AppHeader from "../../components/AppHeader";
import ColorSortingFooter from "../../components/ColorSorting/ColorSortingFooter";
import ClassificationTestControls from "../../components/common/ClassificationTestControls";
import { RootStackParamList } from "../../navigation/types";
import { computeBoardLayout } from "../../utils/magnetMaze/boardLayout";
import ResultOverlay from "../../components/ResultOverlay";

// ============================================================
// Magnet Maze 컴포넌트
// ============================================================

import { GameBoard } from "../../components/MagnetMaze/GameBoard";
import { MagnetPen } from "../../components/MagnetMaze/MagnetPen";
import { IronBall } from "../../components/MagnetMaze/IronBall";
import { MovableObstacle } from "../../components/MagnetMaze/MovableObstacle";
import { PathGuide } from "../../components/MagnetMaze/PathGuide";
import { PathWall } from "../../components/MagnetMaze/PathWall";
import { TimeBar } from "../../components/MagnetMaze/TimeBar";

// ============================================================
// Magnet Maze 게임 로직
// ============================================================

import { GAME_CONFIG } from "../../constants/magnetMaze/gameConfig";

import {
  goalArrivalRadiusFor,
  isArrived,
} from "../../games/magnetMaze/game/arrival";

import {
  AUTO_ADVANCE_MS,
  createGame,
  gameReducer,
  newSessionSeed,
  remainingMs,
  starsOf,
  TIMEOUT_AUTO_ADVANCE_MS,
} from "../../games/magnetMaze/game/gameState";

import {
  LEVEL_CONFIGS,
  fitConfigToBoard,
  getLevelConfig,
} from "../../games/magnetMaze/levels/levelConfigs";

import { generateRound } from "../../games/magnetMaze/levels/levelGenerator";

import {
  buildWallGeometry,
  chooseBarStart,
  chooseNearEndBars,
  chooseRouteBars,
  chooseTwoBarStarts,
  computeBarSpec,
  type BarPlacement,
  type BarSpec,
} from "../../games/magnetMaze/physics/collisionGeometry";

import { resolveWalls } from "../../games/magnetMaze/physics/wallCollision";

import {
  getTip,
  movePen,
  barView2,
  resetObstacle,
  resetObstacle2,
  stepPhysics,
} from "../../games/magnetMaze/physics/physicsEngine";

import {
  BallMode,
  ObstacleMode,
  PenTarget,
  type PhysicsShared,
} from "../../games/magnetMaze/physics/physicsTypes";
import StarRow from "../../design-system/components/StarRow";

import { TutorialGhostBall } from "../../components/Tutorial/MagnetMaze/TutorialGoastBall";
import {
  TutPhase,
  TUTORIAL_PEN_SPEED,
  TUTORIAL_ATTACH_DISTANCE,
  TUTORIAL_GOAL_ARRIVE,
  TUTORIAL_FINISH_HOLD,
  TUTORIAL_FADE_OUT,
  shouldRunMazeTutorial,
} from "../../components/Tutorial/MagnetMaze/MazeTutorialController";
import { GoalBurst } from "../../components/MagnetMaze/GoalBurst";
import { useBackgroundMusic } from "../../utils/BackgroundMusicContext";
import {
  playEarnedNotes,
  playMagnetGoalSound,
  playMagnetTimeoutSound,
  playMagnetWallSound,
  playSound,
} from "../../utils/sound";
import { triggerHaptic } from "../../utils/haptic";

// ============================================================
// Constants
// ============================================================

/** 개발/테스트용 레벨·라운드 컨트롤 (다른 게임과 동일하게 기본 숨김) */
const SHOW_TEST_CONTROLS = true;

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

const PEN_START = {
  x: 0.5,
  y: 0.85,
};

// ============================================================
// Props
// ============================================================

type Props = {
  /** 게임 화면 뒤로가기 */
  onBack?: () => void;

  /** 홈으로 이동 */
  onHome?: () => void;

  /** 로드맵으로 이동 */
  onGoRoadmap?: () => void;
};

// ============================================================
// Screen
// ============================================================

export default function MagnetMazePlayScreen({
  onBack,
  onHome,
  onGoRoadmap,
}: Props) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProps>();

  const { playThemeBGM } = useBackgroundMusic();

  useEffect(() => {
    playThemeBGM("game");
    return () => {
      playThemeBGM("main");
    };
  }, []);

  // ==========================================================
  // Physics Shared Values
  // ==========================================================

  const s: PhysicsShared = {
    boardW: useSharedValue(0),
    boardH: useSharedValue(0),

    ballX: useSharedValue(-100),
    ballY: useSharedValue(-100),

    ballVX: useSharedValue(0),
    ballVY: useSharedValue(0),

    ballMode: useSharedValue<number>(BallMode.FREE),

    attachOffX: useSharedValue(0),
    attachOffY: useSharedValue(0),

    penX: useSharedValue(-100),
    penY: useSharedValue(-100),

    penActive: useSharedValue(0),
    penMargin: useSharedValue(0),

    penVX: useSharedValue(0),
    penVY: useSharedValue(0),

    prevTipX: useSharedValue(0),
    prevTipY: useSharedValue(0),

    ballRadius: useSharedValue<number>(GAME_CONFIG.BALL_RADIUS),

    wallSegs: useSharedValue<number[]>([]),
    wallCount: useSharedValue(0),
    wallReach: useSharedValue(0),

    locked: useSharedValue(1),

    goalX: useSharedValue(0),
    goalY: useSharedValue(0),
    goalR: useSharedValue(0),

    wallCollisionEvent: useSharedValue(0),
    wallCollisionIntensity: useSharedValue(0),
    wallContactTime: useSharedValue(0),
    wallContactNormals: useSharedValue<number[]>([0, 0, 0, 0, 0]),

    // 막대 장애물 (Level 13). 장애물이 없는 레벨은 obstacleEnabled = 0 으로 두고 화면 밖에 둔다.
    obstacleEnabled: useSharedValue(0),
    obstacleX: useSharedValue(-100),
    obstacleY: useSharedValue(-100),
    obstacleVX: useSharedValue(0),
    obstacleVY: useSharedValue(0),
    obstacleMode: useSharedValue<number>(ObstacleMode.FREE),
    obstacleHalfLength: useSharedValue<number>(0),
    obstacleHalfThickness: useSharedValue<number>(0),
    obstacleDirX: useSharedValue<number>(1),
    obstacleDirY: useSharedValue<number>(0),
    obstacleWallReach: useSharedValue<number>(0),
    obstacleAttachOffX: useSharedValue(0),
    obstacleAttachOffY: useSharedValue(0),
    penTarget: useSharedValue<number>(PenTarget.NONE),

    // 막대 장애물 2 (Level 14). 막대 1(위의 obstacle*)과 완전히 따로 관리하는 독립된 상태다.
    obstacle2Enabled: useSharedValue(0),
    obstacle2X: useSharedValue(-100),
    obstacle2Y: useSharedValue(-100),
    obstacle2VX: useSharedValue(0),
    obstacle2VY: useSharedValue(0),
    obstacle2Mode: useSharedValue<number>(ObstacleMode.FREE),
    obstacle2HalfLength: useSharedValue<number>(0),
    obstacle2HalfThickness: useSharedValue<number>(0),
    obstacle2DirX: useSharedValue<number>(1),
    obstacle2DirY: useSharedValue<number>(0),
    obstacle2WallReach: useSharedValue<number>(0),
    obstacle2AttachOffX: useSharedValue(0),
    obstacle2AttachOffY: useSharedValue(0),
  };
  // 막대 2를 그리는 컴포넌트에 넘기는 뷰 (같은 MovableObstacle 을 막대 1/2에 재사용하기 위함)
  const bar2View = barView2(s);

  // 이미 소리를 낸 충돌 번호 (UI 스레드 전용)
  const lastWallEventHandled = useSharedValue(0);

  // ==========================================================
  // Tutorial Shared Values (UI thread 즉시 취소용)
  // ==========================================================

  /** 1 = Level 1 자동 시연 중. 터치 시 GameBoard 에서 즉시 0 */
  const tutorialActive = useSharedValue<number>(0);
  /** TutPhase 값 (0~4). 리터럴 0 추론을 막기 위해 number 로 명시 */
  const tutorialPhase = useSharedValue<number>(TutPhase.IDLE);
  /** 현재 단계에서 경과한 시간 (초) */
  const tutorialElapsed = useSharedValue<number>(0);
  /** 시연용 가짜 구슬 (물리와 분리, 별 중심까지 이동) */
  const tutBallX = useSharedValue<number>(-100);
  const tutBallY = useSharedValue<number>(-100);
  const tutBallOpacity = useSharedValue<number>(0);
  const tutBallRadius = useSharedValue<number>(GAME_CONFIG.BALL_RADIUS);
  /** 시연 중 실제 구슬 숨김 (1=보임, 0=숨김) */
  const realBallVisibility = useSharedValue<number>(1);

  /**
   * 시연이 끝난 뒤 타이머를 켜야 하는지 JS 와 동기화.
   * false = 아직 시연 중, true = 플레이 가능(타이머 가동)
   */
  const [tutorialDone, setTutorialDone] = useState(true);
  // ==========================================================
  // Timeout Animation Shared Values
  // ==========================================================

  // 시간 초과 소멸 애니메이션 진행 중 여부
  const timeoutAnimationActive = useSharedValue<number>(0);

  // 소멸 애니메이션 경과 시간 (초)
  const timeoutAnimationElapsed = useSharedValue<number>(0);

  // 소멸 애니메이션 진행률 (0~1)
  const timeoutProgress = useSharedValue<number>(0);

  // 소멸 애니메이션 길이
  const TIMEOUT_ANIMATION_SECONDS = 0.35;

  // 시간 경과에 따른 구슬 시각적 축소 진행률 (0~1)
  const ballTimeProgress = useSharedValue<number>(0);

  // ==========================================================
  // Success Animation Shared Values
  // ==========================================================

  // 1 = 흡수 애니메이션 진행 중
  const successAnimationActive = useSharedValue<number>(0);

  // 애니메이션 경과 시간 (초)
  const successAnimationElapsed = useSharedValue<number>(0);

  // 0 ~ 1 전체 진행률
  const successProgress = useSharedValue<number>(0);

  // 전체 애니메이션 길이
  const SUCCESS_ANIMATION_SECONDS = 0.9;

  // 파티클 폭발 효과음 중복 재생 방지
  const successBurstSoundTriggered = useSharedValue<number>(0);

  // ==========================================================
  // Game State
  // ==========================================================

  const [game, dispatch] = useReducer(gameReducer, undefined, () =>
    createGame(1, LEVEL_CONFIGS[0].roundCount),
  );

  const { levelId, roundIndex } = game;

  /** size = 실제 미로 크기. 물리/벽/구슬 좌표의 기준 */
  const [size, setSize] = useState<{
    w: number;
    h: number;
  } | null>(null);

  /** 투명 여유 공간 두께 (눈에 보이는 게임판 - 실제 미로) */
  const [margin, setMargin] = useState(0);

  const baseConfig = getLevelConfig(levelId);

  const playing = game.phase === "PLAYING";

  // ==========================================================
  // Board Layout
  // ==========================================================

  // 눈에 보이는 게임판 크기가 측정되면 → 실제 미로 크기 + 투명 여유 공간을 계산한다.
  const onBoardLayout = useCallback(
    (boardW: number, boardH: number) => {
      if (boardW < 1 || boardH < 1) return;

      const layout = computeBoardLayout(boardW, boardH);
      const w = layout.mazeW;
      const h = layout.mazeH;

      s.boardW.value = w;
      s.boardH.value = h;
      s.penMargin.value = layout.margin;

      if (s.ballX.value < 0 || s.ballY.value < 0) {
        const r =
          s.ballRadius.value > 1 ? s.ballRadius.value : GAME_CONFIG.BALL_RADIUS;

        s.ballX.value = w * 0.5;
        s.ballY.value = h * 0.5;
        s.ballRadius.value = r;
      }

      setMargin((prev) => (prev === layout.margin ? prev : layout.margin));
      setSize((prev) =>
        prev && Math.abs(prev.w - w) < 0.5 && Math.abs(prev.h - h) < 0.5
          ? prev
          : { w, h },
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // ==========================================================
  // Level Configuration
  // ==========================================================

  const config = useMemo(
    () => (size ? fitConfigToBoard(baseConfig, size.w) : baseConfig),
    [baseConfig, size],
  );

  // ==========================================================
  // Round Generation
  // ==========================================================

  const { round, error, barSpec, barPlacement, barPlacement2 } = useMemo(() => {
    const none = {
      round: null,
      error: null,
      barSpec: null as BarSpec | null,
      barPlacement: null as BarPlacement | null,
      barPlacement2: null as BarPlacement | null, // Level 14 의 두 번째 막대
    };
    if (!size) return none;

    try {
      const makeRound = (seedOffset: number) =>
        generateRound(config, roundIndex, {
          boardAspect: size.w / size.h,
          boardWidthPx: size.w,
          // 레벨 플레이마다 고정된 시드 → 리렌더링/라운드 재시작에도 같은 미로, 레벨 재시작 시 새 미로
          baseSeed: game.sessionSeed + seedOffset,
        });

      const barCfg = config.movableObstacle;
      if (!barCfg) {
        return { ...none, round: makeRound(0), error: null };
      }

      // Level 13/14: 막대를 둘 수 있는 미로가 나올 때까지 같은 시드 규칙으로 다시 뽑는다 (결정적: 같은 입력이면 같은 결과).
      // 유효한 배치를 끝내 못 찾으면 막대를 잘못된 곳에 두지 않고 라운드 생성 실패로 처리한다.
      const spec = computeBarSpec(
        config.walls.corridorWidth,
        barCfg.lengthRatio,
        barCfg.thicknessRatio,
        GAME_CONFIG.OBSTACLE_MIN_REACH,
      );
      if (!spec.passable) {
        throw new Error(
          `Level ${levelId} 막대(길이 ${spec.length.toFixed(0)}, 두께 ${spec.thickness.toFixed(0)})가 통로(${config.walls.corridorWidth.toFixed(0)})를 지나갈 수 없음`,
        );
      }
      const MAX_BAR_ATTEMPTS = 24;
      for (let attempt = 0; attempt < MAX_BAR_ATTEMPTS; attempt++) {
        const r = makeRound(attempt * 7919);
        const g = buildWallGeometry(
          r,
          config.walls,
          config.ballRadius,
          size.w,
          size.h,
        );
        const ballStart = {
          x: r.startPosition.x * size.w,
          y: r.startPosition.y * size.h,
        };
        const goal = {
          x: r.goalPosition.x * size.w,
          y: r.goalPosition.y * size.h,
        };

        if (barCfg.count === 2) {
          // Level 14: 막대 2개. 각각 전체 형상을 검증하고, 서로/쇠구슬 시작점/목적지와 겹치지 않는 배치만 확정한다
          // Level 15: 막대 A 는 출발점 가까이, 막대 B 는 목적지 가까이 (우회/이동 둘 다 가능한 배치만)
          // Level 14: 두 막대 모두 랜덤 배치
          const two =
            barCfg.placement === "TWO_ROUTES"
              ? // Level 16: 막대 A 는 정답 경로, 막대 B 는 우회로를 막는다 (하나만 옮겨도 통과 가능한 배치만)
                chooseRouteBars(r, g, ballStart, goal, config.ballRadius, spec)
              : barCfg.placement === "NEAR_ENDS"
                ? chooseNearEndBars(
                    r,
                    g,
                    ballStart,
                    goal,
                    config.ballRadius,
                    spec,
                  )
                : chooseTwoBarStarts(
                    r,
                    g,
                    ballStart,
                    goal,
                    config.ballRadius,
                    spec,
                  );
          if (two) {
            return {
              round: r,
              error: null,
              barSpec: spec,
              barPlacement: two[0],
              barPlacement2: two[1],
            };
          }
          continue;
        }

        const placement = chooseBarStart(
          r,
          g,
          ballStart,
          goal,
          config.ballRadius,
          spec,
        );
        if (placement) {
          return {
            round: r,
            error: null,
            barSpec: spec,
            barPlacement: placement,
            barPlacement2: null as BarPlacement | null,
          };
        }
      }
      throw new Error(
        `Level ${levelId} Round ${roundIndex + 1} 막대 배치 실패 (${MAX_BAR_ATTEMPTS}회 시도)`,
      );
    } catch (e) {
      return { ...none, error: e instanceof Error ? e.message : String(e) };
    }
  }, [config, roundIndex, size, game.sessionSeed, levelId]);

  // ==========================================================
  // Wall Geometry
  // ==========================================================

  const walls = useMemo(
    () =>
      round && size
        ? buildWallGeometry(
            round,
            config.walls,
            config.ballRadius,
            size.w,
            size.h,
          )
        : null,
    [round, size, config],
  );

  // ==========================================================
  // Resolve Round
  // ==========================================================

  const resolvedSerial = useRef(-1);

  const resolve = useCallback(
    (kind: "SUCCESS" | "FAIL") => {
      if (resolvedSerial.current === game.serial) {
        return;
      }

      resolvedSerial.current = game.serial;

      // 라운드 종료 시 조작과 물리 정지
      s.locked.value = 1;
      s.penActive.value = 0;
      s.penTarget.value = PenTarget.NONE;
      // 시연 중이면 강제 종료
      tutorialActive.value = 0;
      tutorialPhase.value = TutPhase.IDLE;
      tutBallOpacity.value = 0;
      realBallVisibility.value = 1;

      dispatch({
        type: kind,
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [game.serial],
  );

  const resolveRef = useRef(resolve);

  resolveRef.current = resolve;

  const onArriveJS = useCallback(() => {
    resolveRef.current("SUCCESS");
  }, []);

  const onTimeoutAnimationCompleteJS = useCallback(() => {
    resolveRef.current("FAIL");
  }, []);
  const onGoalAnimationStartJS = useCallback(() => {
    playMagnetGoalSound();
  }, []);

  const onSuccessBurstJS = useCallback(() => {
    playSound("correct_sound");
  }, []);

  // 쇠구슬이 벽/보드 경계에 부딪힘 → 효과음 (볼륨은 강도에 비례)
  const onMagnetWallCollisionJS = useCallback((intensity: number) => {
    playMagnetWallSound(intensity);
  }, []);

  // 자석펜을 잡음 → grab 효과음 + 가벼운 햅틱
  const onPenGrabJS = useCallback(() => {
    playSound("grab");
    triggerHaptic("light");
  }, []);
  // ==========================================================
  // Tutorial end / interrupt → JS 타이머 동기화
  // ==========================================================

  const endTutorialJS = useCallback(() => {
    setTutorialDone(true);
  }, []);

  const endTutorialJSRef = useRef(endTutorialJS);
  endTutorialJSRef.current = endTutorialJS;

  const onEndTutorialFromWorklet = useCallback(() => {
    endTutorialJSRef.current();
  }, []);

  const onTutorialInterrupted = useCallback(() => {
    // GameBoard worklet 에서 tutorialActive 를 이미 0 으로 내림
    tutorialPhase.value = TutPhase.IDLE;
    tutBallOpacity.value = 0;
    realBallVisibility.value = 1;
    endTutorialJSRef.current();
  }, []);

  // ==========================================================
  // Physics + Arrival Detection + Tutorial
  // ==========================================================

  useFrameCallback((frame) => {
    "worklet";

    const ms = frame.timeSincePreviousFrame;

    if (ms == null || s.boardW.value === 0) {
      return;
    }

    const dt = Math.min(ms / 1000, GAME_CONFIG.MAX_DT);

    // ── 시간 초과: 쇠구슬 소멸 애니메이션 ──
    if (timeoutAnimationActive.value === 1) {
      timeoutAnimationElapsed.value += dt;

      const progress = Math.min(
        1,
        timeoutAnimationElapsed.value / TIMEOUT_ANIMATION_SECONDS,
      );

      timeoutProgress.value = progress;

      if (progress >= 1) {
        timeoutAnimationActive.value = 0;

        // 구슬이 완전히 사라진 다음 실패 처리
        runOnJS(onTimeoutAnimationCompleteJS)();
      }

      return;
    }

    // ── 정답 흡수 애니메이션 ──
    if (successAnimationActive.value === 1) {
      successAnimationElapsed.value += dt;

      const progress = Math.min(
        1,
        successAnimationElapsed.value / SUCCESS_ANIMATION_SECONDS,
      );

      successProgress.value = progress;

      // 파티클이 터지는 시점에 정답 효과음 한 번 재생
      if (progress >= 0.58 && successBurstSoundTriggered.value === 0) {
        successBurstSoundTriggered.value = 1;
        runOnJS(onSuccessBurstJS)();
      }

      if (progress >= 1) {
        successAnimationActive.value = 0;
        runOnJS(onArriveJS)();
      }

      return;
    }

    // 기존 라운드 종료 상태라면 물리 계산 중단
    if (s.locked.value === 1) {
      return;
    }

    // ── 자동 시연: 실제 펜 + 가짜 구슬로 별 중심까지 ──
    if (tutorialActive.value === 1) {
      tutorialElapsed.value += dt;
      const phase = tutorialPhase.value;

      if (phase === TutPhase.APPROACH) {
        // 자석 팁이 시연 구슬 쪽으로 천천히 접근
        const tip = getTip(s.penX.value, s.penY.value);
        const bx = tutBallX.value;
        const by = tutBallY.value;
        const dx = bx - tip.x;
        const dy = by - tip.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        s.penActive.value = 1;

        if (dist <= TUTORIAL_ATTACH_DISTANCE) {
          tutorialPhase.value = TutPhase.ATTACH;
          tutorialElapsed.value = 0;
          // 팁에 스냅
          tutBallX.value = tip.x;
          tutBallY.value = tip.y;
        } else if (dist > 0.5) {
          const step = Math.min(TUTORIAL_PEN_SPEED * dt, dist);
          const nx = tip.x + (dx / dist) * step;
          const ny = tip.y + (dy / dist) * step;
          const fingerX = nx - GAME_CONFIG.TIP_OFFSET_X;
          const fingerY = ny - GAME_CONFIG.TIP_OFFSET_Y;
          movePen(s, fingerX, fingerY, false);
        }
      } else if (phase === TutPhase.ATTACH) {
        // 짧게 붙인 느낌을 보여 준 뒤 이동
        s.penActive.value = 1;
        const tip = getTip(s.penX.value, s.penY.value);
        tutBallX.value = tip.x;
        tutBallY.value = tip.y;
        if (tutorialElapsed.value > 0.2) {
          tutorialPhase.value = TutPhase.MOVE_TO_GOAL;
          tutorialElapsed.value = 0;
        }
      } else if (phase === TutPhase.MOVE_TO_GOAL) {
        s.penActive.value = 1;

        const tip = getTip(s.penX.value, s.penY.value);
        // 별(목적지) 한가운데
        const gx = s.goalX.value;
        const gy = s.goalY.value;

        const dx = gx - tip.x;
        const dy = gy - tip.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist <= TUTORIAL_GOAL_ARRIVE) {
          // 팁·시연구슬을 별 중심에 고정
          const fingerX = gx - GAME_CONFIG.TIP_OFFSET_X;
          const fingerY = gy - GAME_CONFIG.TIP_OFFSET_Y;
          movePen(s, fingerX, fingerY, false);
          const tip2 = getTip(s.penX.value, s.penY.value);
          tutBallX.value = tip2.x;
          tutBallY.value = tip2.y;
          tutorialPhase.value = TutPhase.FINISHING;
          tutorialElapsed.value = 0;
        } else if (dist > 0.5) {
          const step = Math.min(TUTORIAL_PEN_SPEED * dt, dist);
          const nx = tip.x + (dx / dist) * step;
          const ny = tip.y + (dy / dist) * step;
          const fingerX = nx - GAME_CONFIG.TIP_OFFSET_X;
          const fingerY = ny - GAME_CONFIG.TIP_OFFSET_Y;
          movePen(s, fingerX, fingerY, false);
          const tip2 = getTip(s.penX.value, s.penY.value);
          tutBallX.value = tip2.x;
          tutBallY.value = tip2.y;
        }
      } else if (phase === TutPhase.FINISHING) {
        // 별 위에서 잠깐 보여 준 뒤 페이드아웃
        const tip = getTip(s.penX.value, s.penY.value);
        tutBallX.value = tip.x;
        tutBallY.value = tip.y;

        if (tutorialElapsed.value > TUTORIAL_FINISH_HOLD) {
          const fadeT = tutorialElapsed.value - TUTORIAL_FINISH_HOLD;
          const fade = Math.max(0, 1 - fadeT / TUTORIAL_FADE_OUT);
          tutBallOpacity.value = fade;

          if (fadeT >= TUTORIAL_FADE_OUT) {
            s.penActive.value = 0;
            tutorialActive.value = 0;
            tutorialPhase.value = TutPhase.IDLE;
            tutBallOpacity.value = 0;
            realBallVisibility.value = 1;
            runOnJS(onEndTutorialFromWorklet)();
          }
        }
      }

      // 시연 중에는 물리 구슬을 움직이지 않음 (시작 위치 유지)
      return;
    }

    // 기존 물리 한 스텝
    stepPhysics(s, dt);

    // 새 벽 충돌이 있었으면 JS 스레드로 효과음 요청
    // (한 프레임에 여러 번 부딪혀도 카운터만 보고 가장 강한 충돌 1회만 전달)
    if (s.wallCollisionEvent.value !== lastWallEventHandled.value) {
      lastWallEventHandled.value = s.wallCollisionEvent.value;
      runOnJS(onMagnetWallCollisionJS)(s.wallCollisionIntensity.value);
    }

    if (
      isArrived(
        s.ballX.value,
        s.ballY.value,
        s.goalX.value,
        s.goalY.value,
        s.goalR.value,
      )
    ) {
      s.locked.value = 1;
      s.penActive.value = 0;

      successAnimationElapsed.value = 0;
      successProgress.value = 0;
      successBurstSoundTriggered.value = 0;

      successAnimationActive.value = 1;

      // 흡수 애니메이션 시작과 동시에 블랙홀 효과음
      runOnJS(onGoalAnimationStartJS)();
    }
  });

  // ==========================================================
  // Place Ball + Initialize Round
  // ==========================================================

  const placeStart = useCallback(() => {
    if (!round || !size) return;

    const r =
      config.ballRadius > 1 ? config.ballRadius : GAME_CONFIG.BALL_RADIUS;

    s.ballRadius.value = r;

    // 이전 라운드의 성공 애니메이션 초기화
    successAnimationActive.value = 0;
    successAnimationElapsed.value = 0;
    successProgress.value = 0;
    successBurstSoundTriggered.value = 0;

    // 이전 라운드의 시간 초과 애니메이션 초기화
    timeoutAnimationActive.value = 0;
    timeoutAnimationElapsed.value = 0;
    timeoutProgress.value = 0;

    // 시간에 따른 구슬 축소 초기화
    ballTimeProgress.value = 0;

    if (walls) {
      s.wallSegs.value = walls.segs;
      s.wallCount.value = walls.segCount;
      s.wallReach.value = walls.reach;
    } else {
      s.wallSegs.value = [];
      s.wallCount.value = 0;
      s.wallReach.value = 0;
    }

    let sx = round.startPosition.x * size.w;
    let sy = round.startPosition.y * size.h;

    if (walls && walls.segCount > 0 && walls.reach > 0) {
      const snapped = resolveWalls(
        walls.segs,
        walls.segCount,
        walls.reach,
        sx,
        sy,
      );

      sx = snapped.x;
      sy = snapped.y;
    }

    sx = Math.max(r, Math.min(size.w - r, sx));

    sy = Math.max(r, Math.min(size.h - r, sy));

    s.ballX.value = sx;
    s.ballY.value = sy;

    s.ballVX.value = 0;
    s.ballVY.value = 0;

    s.ballMode.value = BallMode.FREE;

    s.attachOffX.value = 0;
    s.attachOffY.value = 0;

    s.penX.value = size.w * PEN_START.x;
    s.penY.value = size.h * PEN_START.y;

    s.penActive.value = 0;

    // 펜 속도 기준점 초기화 (시연 시작 시 튀지 않게)
    const tip0 = getTip(s.penX.value, s.penY.value);
    s.prevTipX.value = tip0.x;
    s.prevTipY.value = tip0.y;
    s.penVX.value = 0;
    s.penVY.value = 0;

    s.goalX.value = round.goalPosition.x * size.w;

    s.goalY.value = round.goalPosition.y * size.h;

    s.goalR.value = goalArrivalRadiusFor(
      config.walls.hasWalls ? config.walls.corridorWidth : undefined,
    );

    // ── 막대 장애물 (Level 13) ──
    // 라운드 시작 / 재도전 / 다음 라운드 / 새 세션 모두 이 함수를 거치므로,
    // 막대의 위치·방향·속도·조작 상태를 여기서 매번 처음부터 다시 정한다 (이전 라운드의 값이 남지 않는다).
    if (barSpec && barPlacement) {
      s.obstacleHalfLength.value = barSpec.halfLength;
      s.obstacleHalfThickness.value = barSpec.halfThickness;
      s.obstacleWallReach.value = barSpec.wallReach;
      resetObstacle(
        s,
        barPlacement.x,
        barPlacement.y,
        barPlacement.dirX,
        barPlacement.dirY,
      );
      s.obstacleEnabled.value = 1;
    } else {
      s.obstacleEnabled.value = 0;
      s.obstacleHalfLength.value = 0;
      s.obstacleHalfThickness.value = 0;
      s.obstacleWallReach.value = 0;
      resetObstacle(s, -100, -100, 1, 0);
    }

    // ── 막대 장애물 2 (Level 14). 막대 1과 같은 방식으로, 상태는 따로 초기화한다 ──
    if (barSpec && barPlacement2) {
      s.obstacle2HalfLength.value = barSpec.halfLength;
      s.obstacle2HalfThickness.value = barSpec.halfThickness;
      s.obstacle2WallReach.value = barSpec.wallReach;
      resetObstacle2(
        s,
        barPlacement2.x,
        barPlacement2.y,
        barPlacement2.dirX,
        barPlacement2.dirY,
      );
      s.obstacle2Enabled.value = 1;
    } else {
      s.obstacle2Enabled.value = 0;
      s.obstacle2HalfLength.value = 0;
      s.obstacle2HalfThickness.value = 0;
      s.obstacle2WallReach.value = 0;
      resetObstacle2(s, -100, -100, 1, 0);
    }

    s.locked.value = 0;

    // Level 1 전 라운드(1~5) 진입 시 자동 시연
    // Level 2 이상에서는 실행하지 않음
    if (shouldRunMazeTutorial(levelId)) {
      // 시연 구슬을 실제 시작 위치에 두고, 실제 구슬은 잠시 숨김
      tutBallX.value = sx;
      tutBallY.value = sy;
      tutBallRadius.value = r;
      tutBallOpacity.value = 1;
      realBallVisibility.value = 0;

      tutorialActive.value = 1;
      tutorialPhase.value = TutPhase.APPROACH;
      tutorialElapsed.value = 0;
      // 타이머는 시연이 끝나거나 아이가 터치할 때까지 대기
      setTutorialDone(false);
      // 시연 시작: 펜 활성화 (시각적으로 잡는 느낌)
      s.penActive.value = 1;
      const tip = getTip(s.penX.value, s.penY.value);
      s.prevTipX.value = tip.x;
      s.prevTipY.value = tip.y;
    } else {
      tutorialActive.value = 0;
      tutorialPhase.value = TutPhase.IDLE;
      tutorialElapsed.value = 0;
      tutBallOpacity.value = 0;
      realBallVisibility.value = 1;
      setTutorialDone(true);
    }
  }, [
    round,
    size,
    walls,
    config,
    levelId,
    roundIndex,
    barSpec,
    barPlacement,
    barPlacement2,
  ]);

  useEffect(() => {
    if (playing) {
      placeStart();
    } else {
      // 결과 화면 등에서는 시연 정리
      tutorialActive.value = 0;
      tutorialPhase.value = TutPhase.IDLE;
      tutBallOpacity.value = 0;
      realBallVisibility.value = 1;
      setTutorialDone(true);
    }
  }, [placeStart, game.serial, playing, levelId, roundIndex]);

  // ==========================================================
  // Timer (시연 중에는 정지)
  // ==========================================================

  const totalMs = config.timeLimitSeconds * 1000;

  // const [timeLeft, setTimeLeft] = useState(totalMs);

  // 시연이 끝나야(또는 시연 대상이 아니어야) 타이머 가동
  const timerActive = playing && !!round && tutorialDone;

  // useEffect(() => {
  //   if (!timerActive) return;

  //   const start = Date.now();
  //   ballTimeProgress.value = 0;

  //   setTimeLeft(totalMs);

  //   const id = setInterval(() => {
  //     // 성공 애니메이션이 시작되면 타이머 정지
  //     if (s.locked.value === 1) {
  //       clearInterval(id);
  //       return;
  //     }
  //     const left = remainingMs(start, Date.now(), totalMs);

  //     setTimeLeft(left);

  //     if (left <= 0) {
  //       clearInterval(id);

  //       // 시간 초과: 별을 얻지 못하고 라운드 종료
  //       // 별도의 실패 팝업은 표시하지 않는다.
  //       resolveRef.current("FAIL");
  //     }
  //   }, 50);

  //   return () => clearInterval(id);
  // }, [timerActive, game.serial, totalMs]);

  useEffect(() => {
    if (!timerActive) return;

    const start = Date.now();

    ballTimeProgress.value = 0;
    // setTimeLeft(totalMs);

    const id = setInterval(() => {
      // 성공 애니메이션 또는 라운드 종료 시 타이머 정지
      if (s.locked.value === 1) {
        clearInterval(id);
        return;
      }

      const left = remainingMs(start, Date.now(), totalMs);

      // 화면의 타이머 표시 갱신
      // setTimeLeft(left);

      // 0 → 1
      // 시간이 흐를수록 구슬 축소 진행률 증가
      const progress = Math.max(0, Math.min(1, 1 - left / totalMs));

      ballTimeProgress.value = progress;

      if (left <= 0) {
        clearInterval(id);

        // 이미 라운드가 종료되었다면 무시
        if (s.locked.value === 1) return;

        // 물리 조작 즉시 정지
        s.locked.value = 1;
        s.penActive.value = 0;

        // 시간 초과 효과음
        void playMagnetTimeoutSound();

        // 소멸 애니메이션 시작
        timeoutAnimationElapsed.value = 0;
        timeoutProgress.value = 0;
        timeoutAnimationActive.value = 1;
      }
    }, 50);

    return () => clearInterval(id);
  }, [timerActive, game.serial, totalMs]);
  // ==========================================================
  // Automatic Next Round
  // ==========================================================

  useEffect(() => {
    if (game.phase !== "ROUND_RESULT") return;

    const result = game.results[game.roundIndex];

    const delay =
      result === "success" ? AUTO_ADVANCE_MS : TIMEOUT_AUTO_ADVANCE_MS;

    const id = setTimeout(() => {
      dispatch({ type: "NEXT" });
    }, delay);

    return () => clearTimeout(id);
  }, [game.phase, game.serial, game.roundIndex]);
  // ==========================================================
  // Level Actions
  // ==========================================================

  const startLevel = useCallback((id: number) => {
    dispatch({
      type: "START_LEVEL",
      levelId: id,
      roundCount: getLevelConfig(id).roundCount,
      sessionSeed: newSessionSeed(),
    });
  }, []);

  const restartLevel = useCallback(() => {
    startLevel(levelId);
  }, [startLevel, levelId]);

  const nextLevelId = LEVEL_CONFIGS.find((c) => c.levelId > levelId)?.levelId;

  // ==========================================================
  // Stars
  // ==========================================================

  const earnedStars = starsOf(game.results);

  // ==========================================================
  // Earned Notes
  // ==========================================================

  const playedNotesSessionRef = useRef<string | null>(null);

  useEffect(() => {
    if (game.phase !== "LEVEL_RESULT") return;

    const sessionKey = `${levelId}:${game.sessionSeed}`;

    // 동일 레벨 결과에서 중복 재생 방지
    if (playedNotesSessionRef.current === sessionKey) return;

    playedNotesSessionRef.current = sessionKey;

    const noteCount = Math.min(
      game.roundCount,
      Math.max(0, Math.round(earnedStars)),
    );

    if (noteCount > 0) {
      playEarnedNotes(noteCount);
    }
  }, [game.phase, game.sessionSeed, game.roundCount, levelId, earnedStars]);

  // ==========================================================
  // Navigation Actions
  // ==========================================================

  const handleBack = useCallback(() => {
    if (onBack) onBack();
    else navigation.goBack();
  }, [onBack, navigation]);

  const handleHome = useCallback(() => {
    if (onHome) onHome();
    else navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  }, [onHome, navigation]);

  const handleGoRoadmap = useCallback(() => {
    if (onGoRoadmap) onGoRoadmap();
    else navigation.goBack();
  }, [onGoRoadmap, navigation]);

  // 테스트 컨트롤: 이전/다음 라운드 이동
  const gotoRound = useCallback((index: number) => {
    dispatch({ type: "GOTO_ROUND", roundIndex: index });
  }, []);

  const handleNextLevel = useCallback(() => {
    if (nextLevelId !== undefined) {
      startLevel(nextLevelId);
    }
  }, [nextLevelId, startLevel]);

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        backgroundColor: "#eef0fe",
      }}
    >
      {/* 배경: 분류게임/패턴게임과 동일한 Kids Playground 보라 계열 */}
      <LinearGradient
        colors={["#D9EAFF", "#EEE8FF", "#F8F5FF"]}
        style={StyleSheet.absoluteFill}
      />

      {/* 1. 공통 헤더 */}
      <AppHeader
        onBackPress={handleBack}
        title={
          <StarRow
            earnedStars={earnedStars}
            totalStars={game.roundCount}
            gameType="maze"
            size={30}
          />
        }
        onMascotPress={() => navigation.navigate("SettingScreen")}
      />

      <Container>
        {/* 2. 타이머 */}
        {/* <TimeBar remainingMs={timeLeft} totalMs={totalMs} /> */}

        {error && <ErrorText>{error}</ErrorText>}

        {/* 3. 게임판: 남는 공간 전체. 안쪽에 투명 여유 공간 + 실제 미로 */}
        <GameArea>
          <GameBoard
            s={s}
            margin={margin}
            mazeW={size?.w ?? 0}
            mazeH={size?.h ?? 0}
            onBoardLayout={onBoardLayout}
            tutorialActive={tutorialActive}
            onTutorialInterrupted={onTutorialInterrupted}
            onGrab={onPenGrabJS}
          >
            {walls && size && (
              <PathWall geometry={walls} width={size.w} height={size.h} />
            )}

            {round && size && (
              <PathGuide
                round={round}
                width={size.w}
                height={size.h}
                corridorWidth={
                  config.walls.hasWalls ? config.walls.corridorWidth : undefined
                }
                ballRadius={config.ballRadius}
              />
            )}
            {barSpec && barPlacement && (
              <MovableObstacle
                s={s}
                length={barSpec.length}
                thickness={barSpec.thickness}
                horizontal={barPlacement.dirX !== 0}
                timeoutProgress={timeoutProgress}
              />
            )}

            {barSpec && barPlacement2 && (
              <MovableObstacle
                s={bar2View}
                length={barSpec.length}
                thickness={barSpec.thickness}
                horizontal={barPlacement2.dirX !== 0}
                timeoutProgress={timeoutProgress}
              />
            )}

            <MagnetPen s={s} />

            <IronBall
              s={s}
              visibility={realBallVisibility}
              absorbProgress={successProgress}
              timeProgress={ballTimeProgress}
              timeoutProgress={timeoutProgress}
            />

            <GoalBurst s={s} progress={successProgress} />

            <TutorialGhostBall
              x={tutBallX}
              y={tutBallY}
              opacity={tutBallOpacity}
              radius={tutBallRadius}
            />
          </GameBoard>
        </GameArea>

        {/* 4. 라운드 진행: 분류/패턴게임과 같은 Footer */}
        <FooterWrapper collapsable={false}>
          <ColorSortingFooter
            totalRounds={game.roundCount}
            roundIndex={roundIndex}
          />
        </FooterWrapper>

        {SHOW_TEST_CONTROLS && (
          <ClassificationTestControls
            level={levelId}
            totalLevels={LEVEL_CONFIGS.length}
            roundIndex={roundIndex}
            totalRounds={game.roundCount}
            onChangeLevel={startLevel}
            onPreviousRound={() => gotoRound(roundIndex - 1)}
            onNextRound={() => gotoRound(roundIndex + 1)}
          />
        )}
      </Container>

      {/* 5. 레벨 완료 결과 화면 */}
      {game.phase === "LEVEL_RESULT" && (
        <ResultOverlay
          level={levelId}
          earnedStars={earnedStars}
          isLastLevel={nextLevelId === undefined}
          gameType="maze"
          onHome={handleHome}
          onRestart={restartLevel}
          onNextLevel={handleNextLevel}
          onGoRoadmap={handleGoRoadmap}
        />
      )}
    </View>
  );
}

// ============================================================
// Styles
// ============================================================

const Container = styled.View`
  flex: 1;
  padding-left: 16px;
  padding-right: 16px;
  padding-bottom: 8px;
`;

const ErrorText = styled.Text`
  color: #b91c1c;
  padding: 0 4px 4px;
  font-size: 12px;
`;

const GameArea = styled.View`
  flex: 1;
  direction: ltr;
`;

const FooterWrapper = styled.View`
  width: 100%;
  height: 44px;
  justify-content: center;
  margin-top: 4px;
  margin-bottom: 4px;
`;

// import {
//   useCallback,
//   useEffect,
//   useMemo,
//   useReducer,
//   useRef,
//   useState,
// } from "react";

// import { StyleSheet, View } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import { useNavigation } from "@react-navigation/native";
// import { NativeStackNavigationProp } from "@react-navigation/native-stack";

// import {
//   runOnJS,
//   useFrameCallback,
//   useSharedValue,
// } from "react-native-reanimated";

// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import styled from "styled-components/native";

// // ============================================================
// // Kids Playground 공통 컴포넌트
// // ============================================================

// import AppHeader from "../../components/AppHeader";
// import ColorSortingFooter from "../../components/ColorSorting/ColorSortingFooter";
// import ClassificationTestControls from "../../components/common/ClassificationTestControls";
// import { RootStackParamList } from "../../navigation/types";
// import { computeBoardLayout } from "../../utils/magnetMaze/boardLayout";
// import ResultOverlay from "../../components/ResultOverlay";

// // ============================================================
// // Magnet Maze 컴포넌트
// // ============================================================

// import { GameBoard } from "../../components/MagnetMaze/GameBoard";
// import { MagnetPen } from "../../components/MagnetMaze/MagnetPen";
// import { IronBall } from "../../components/MagnetMaze/IronBall";
// import { MovableObstacle } from "../../components/MagnetMaze/MovableObstacle";
// import { PathGuide } from "../../components/MagnetMaze/PathGuide";
// import { PathWall } from "../../components/MagnetMaze/PathWall";
// import { TimeBar } from "../../components/MagnetMaze/TimeBar";

// // ============================================================
// // Magnet Maze 게임 로직
// // ============================================================

// import { GAME_CONFIG } from "../../constants/magnetMaze/gameConfig";

// import {
//   goalArrivalRadiusFor,
//   isArrived,
// } from "../../games/magnetMaze/game/arrival";

// import {
//   AUTO_ADVANCE_MS,
//   createGame,
//   gameReducer,
//   newSessionSeed,
//   remainingMs,
//   starsOf,
//   TIMEOUT_AUTO_ADVANCE_MS,
// } from "../../games/magnetMaze/game/gameState";

// import {
//   LEVEL_CONFIGS,
//   fitConfigToBoard,
//   getLevelConfig,
// } from "../../games/magnetMaze/levels/levelConfigs";

// import { generateRound } from "../../games/magnetMaze/levels/levelGenerator";

// import {
//   buildWallGeometry,
//   chooseBarStart,
//   chooseNearEndBars,
//   chooseRouteBars,
//   chooseTwoBarStarts,
//   computeBarSpec,
//   type BarPlacement,
//   type BarSpec,
// } from "../../games/magnetMaze/physics/collisionGeometry";

// import { resolveWalls } from "../../games/magnetMaze/physics/wallCollision";

// import {
//   getTip,
//   movePen,
//   barView2,
//   resetObstacle,
//   resetObstacle2,
//   stepPhysics,
// } from "../../games/magnetMaze/physics/physicsEngine";

// import {
//   BallMode,
//   ObstacleMode,
//   PenTarget,
//   type PhysicsShared,
// } from "../../games/magnetMaze/physics/physicsTypes";
// import StarRow from "../../design-system/components/StarRow";

// import { TutorialGhostBall } from "../../components/Tutorial/MagnetMaze/TutorialGoastBall";
// import {
//   TutPhase,
//   TUTORIAL_PEN_SPEED,
//   TUTORIAL_ATTACH_DISTANCE,
//   TUTORIAL_GOAL_ARRIVE,
//   TUTORIAL_FINISH_HOLD,
//   TUTORIAL_FADE_OUT,
//   shouldRunMazeTutorial,
// } from "../../components/Tutorial/MagnetMaze/MazeTutorialController";
// import { GoalBurst } from "../../components/MagnetMaze/GoalBurst";
// import { useBackgroundMusic } from "../../utils/BackgroundMusicContext";
// import {
//   playEarnedNotes,
//   playMagnetGoalSound,
//   playMagnetTimeoutSound,
//   playMagnetWallSound,
//   playSound,
// } from "../../utils/sound";
// import { triggerHaptic } from "../../utils/haptic";

// // ============================================================
// // Constants
// // ============================================================

// const SHOW_TEST_CONTROLS = true;

// type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

// const PEN_START = {
//   x: 0.5,
//   y: 0.85,
// };

// // ============================================================
// // Diagnostic Helpers
// // ============================================================

// const profileNow = () => Date.now();

// const profileLog = (label: string, data: Record<string, unknown>) => {
//   console.log(`[MAZE_DIAG] ${label}`, data);
// };

// // ============================================================
// // Props
// // ============================================================

// type Props = {
//   onBack?: () => void;
//   onHome?: () => void;
//   onGoRoadmap?: () => void;
// };

// // ============================================================
// // Screen
// // ============================================================

// export default function MagnetMazePlayScreen({
//   onBack,
//   onHome,
//   onGoRoadmap,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const navigation = useNavigation<NavigationProps>();

//   const { playThemeBGM } = useBackgroundMusic();

//   useEffect(() => {
//     playThemeBGM("game");
//     return () => {
//       playThemeBGM("main");
//     };
//   }, []);

//   // ==========================================================
//   // Physics Shared Values
//   // ==========================================================

//   const s: PhysicsShared = {
//     boardW: useSharedValue(0),
//     boardH: useSharedValue(0),

//     ballX: useSharedValue(-100),
//     ballY: useSharedValue(-100),

//     ballVX: useSharedValue(0),
//     ballVY: useSharedValue(0),

//     ballMode: useSharedValue<number>(BallMode.FREE),

//     attachOffX: useSharedValue(0),
//     attachOffY: useSharedValue(0),

//     penX: useSharedValue(-100),
//     penY: useSharedValue(-100),

//     penActive: useSharedValue(0),
//     penMargin: useSharedValue(0),

//     penVX: useSharedValue(0),
//     penVY: useSharedValue(0),

//     prevTipX: useSharedValue(0),
//     prevTipY: useSharedValue(0),

//     ballRadius: useSharedValue<number>(GAME_CONFIG.BALL_RADIUS),

//     wallSegs: useSharedValue<number[]>([]),
//     wallCount: useSharedValue(0),
//     wallReach: useSharedValue(0),

//     locked: useSharedValue(1),

//     goalX: useSharedValue(0),
//     goalY: useSharedValue(0),
//     goalR: useSharedValue(0),

//     wallCollisionEvent: useSharedValue(0),
//     wallCollisionIntensity: useSharedValue(0),
//     wallContactTime: useSharedValue(0),
//     wallContactNormals: useSharedValue<number[]>([0, 0, 0, 0, 0]),

//     obstacleEnabled: useSharedValue(0),
//     obstacleX: useSharedValue(-100),
//     obstacleY: useSharedValue(-100),
//     obstacleVX: useSharedValue(0),
//     obstacleVY: useSharedValue(0),
//     obstacleMode: useSharedValue<number>(ObstacleMode.FREE),
//     obstacleHalfLength: useSharedValue<number>(0),
//     obstacleHalfThickness: useSharedValue<number>(0),
//     obstacleDirX: useSharedValue<number>(1),
//     obstacleDirY: useSharedValue<number>(0),
//     obstacleWallReach: useSharedValue<number>(0),
//     obstacleAttachOffX: useSharedValue(0),
//     obstacleAttachOffY: useSharedValue(0),
//     penTarget: useSharedValue<number>(PenTarget.NONE),

//     obstacle2Enabled: useSharedValue(0),
//     obstacle2X: useSharedValue(-100),
//     obstacle2Y: useSharedValue(-100),
//     obstacle2VX: useSharedValue(0),
//     obstacle2VY: useSharedValue(0),
//     obstacle2Mode: useSharedValue<number>(ObstacleMode.FREE),
//     obstacle2HalfLength: useSharedValue<number>(0),
//     obstacle2HalfThickness: useSharedValue<number>(0),
//     obstacle2DirX: useSharedValue<number>(1),
//     obstacle2DirY: useSharedValue(0),
//     obstacle2WallReach: useSharedValue<number>(0),
//     obstacle2AttachOffX: useSharedValue(0),
//     obstacle2AttachOffY: useSharedValue(0),
//   };

//   const bar2View = barView2(s);
//   const lastWallEventHandled = useSharedValue(0);

//   // ==========================================================
//   // Tutorial Shared Values
//   // ==========================================================

//   const tutorialActive = useSharedValue<number>(0);
//   const tutorialPhase = useSharedValue<number>(TutPhase.IDLE);
//   const tutorialElapsed = useSharedValue<number>(0);
//   const tutBallX = useSharedValue<number>(-100);
//   const tutBallY = useSharedValue<number>(-100);
//   const tutBallOpacity = useSharedValue<number>(0);
//   const tutBallRadius = useSharedValue<number>(GAME_CONFIG.BALL_RADIUS);
//   const realBallVisibility = useSharedValue<number>(1);

//   const [tutorialDone, setTutorialDone] = useState(true);

//   // ==========================================================
//   // Timeout Animation Shared Values
//   // ==========================================================

//   const timeoutAnimationActive = useSharedValue<number>(0);
//   const timeoutAnimationElapsed = useSharedValue<number>(0);
//   const timeoutProgress = useSharedValue<number>(0);

//   const TIMEOUT_ANIMATION_SECONDS = 0.35;

//   const ballTimeProgress = useSharedValue<number>(0);

//   // ==========================================================
//   // Success Animation Shared Values
//   // ==========================================================

//   const successAnimationActive = useSharedValue<number>(0);
//   const successAnimationElapsed = useSharedValue<number>(0);
//   const successProgress = useSharedValue<number>(0);

//   const SUCCESS_ANIMATION_SECONDS = 0.9;

//   const successBurstSoundTriggered = useSharedValue<number>(0);

//   // ==========================================================
//   // Game State
//   // ==========================================================

//   const [game, dispatch] = useReducer(gameReducer, undefined, () =>
//     createGame(1, LEVEL_CONFIGS[0].roundCount),
//   );

//   const { levelId, roundIndex } = game;

//   // Diagnostic refs
//   const renderCountRef = useRef(0);
//   renderCountRef.current += 1;

//   const generationCountRef = useRef(0);
//   const roundResultStartRef = useRef<number | null>(null);

//   const currentRoundKey = `${levelId}-${roundIndex + 1}-${game.serial}`;

//   const [size, setSize] = useState<{
//     w: number;
//     h: number;
//   } | null>(null);

//   const [margin, setMargin] = useState(0);

//   const baseConfig = getLevelConfig(levelId);
//   const playing = game.phase === "PLAYING";

//   // ==========================================================
//   // Board Layout
//   // ==========================================================

//   const onBoardLayout = useCallback(
//     (boardW: number, boardH: number) => {
//       if (boardW < 1 || boardH < 1) return;

//       const layout = computeBoardLayout(boardW, boardH);
//       const w = layout.mazeW;
//       const h = layout.mazeH;

//       s.boardW.value = w;
//       s.boardH.value = h;
//       s.penMargin.value = layout.margin;

//       if (s.ballX.value < 0 || s.ballY.value < 0) {
//         const r =
//           s.ballRadius.value > 1 ? s.ballRadius.value : GAME_CONFIG.BALL_RADIUS;

//         s.ballX.value = w * 0.5;
//         s.ballY.value = h * 0.5;
//         s.ballRadius.value = r;
//       }

//       setMargin((prev) => (prev === layout.margin ? prev : layout.margin));

//       setSize((prev) =>
//         prev && Math.abs(prev.w - w) < 0.5 && Math.abs(prev.h - h) < 0.5
//           ? prev
//           : { w, h },
//       );
//     },
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     [],
//   );

//   // ==========================================================
//   // Level Configuration
//   // ==========================================================

//   const config = useMemo(
//     () => (size ? fitConfigToBoard(baseConfig, size.w) : baseConfig),
//     [baseConfig, size],
//   );

//   // ==========================================================
//   // Round Generation - Diagnostic
//   // ==========================================================

//   const { round, error, barSpec, barPlacement, barPlacement2 } = useMemo(() => {
//     const generationId = ++generationCountRef.current;
//     const totalStart = profileNow();

//     const none = {
//       round: null,
//       error: null,
//       barSpec: null as BarSpec | null,
//       barPlacement: null as BarPlacement | null,
//       barPlacement2: null as BarPlacement | null,
//     };

//     profileLog("GENERATION_START", {
//       generationId,
//       level: levelId,
//       round: roundIndex + 1,
//       serial: game.serial,
//       phase: game.phase,
//       sessionSeed: game.sessionSeed,
//       hasSize: !!size,
//       boardWidth: size?.w ?? null,
//       boardHeight: size?.h ?? null,
//       renderCount: renderCountRef.current,
//     });

//     if (!size) {
//       profileLog("GENERATION_SKIPPED_NO_SIZE", {
//         generationId,
//         level: levelId,
//         round: roundIndex + 1,
//       });

//       return none;
//     }

//     try {
//       const makeRound = (seedOffset: number) => {
//         const start = profileNow();

//         const generated = generateRound(config, roundIndex, {
//           boardAspect: size.w / size.h,
//           boardWidthPx: size.w,
//           baseSeed: game.sessionSeed + seedOffset,
//         });

//         profileLog("MAZE_GENERATED", {
//           generationId,
//           level: levelId,
//           round: roundIndex + 1,
//           seedOffset,
//           elapsedMs: profileNow() - start,
//         });

//         return generated;
//       };

//       const barCfg = config.movableObstacle;

//       if (!barCfg) {
//         const generatedRound = makeRound(0);

//         profileLog("GENERATION_SUCCESS", {
//           generationId,
//           level: levelId,
//           round: roundIndex + 1,
//           totalMs: profileNow() - totalStart,
//           hasObstacle: false,
//         });

//         return {
//           ...none,
//           round: generatedRound,
//           error: null,
//         };
//       }

//       const specStart = profileNow();

//       const spec = computeBarSpec(
//         config.walls.corridorWidth,
//         barCfg.lengthRatio,
//         barCfg.thicknessRatio,
//         GAME_CONFIG.OBSTACLE_MIN_REACH,
//       );

//       profileLog("BAR_SPEC", {
//         generationId,
//         level: levelId,
//         round: roundIndex + 1,
//         elapsedMs: profileNow() - specStart,
//         passable: spec.passable,
//         length: spec.length,
//         thickness: spec.thickness,
//         halfLength: spec.halfLength,
//         halfThickness: spec.halfThickness,
//       });

//       if (!spec.passable) {
//         throw new Error(
//           `Level ${levelId} 막대(길이 ${spec.length.toFixed(0)}, 두께 ${spec.thickness.toFixed(0)})가 통로(${config.walls.corridorWidth.toFixed(0)})를 지나갈 수 없음`,
//         );
//       }

//       const MAX_BAR_ATTEMPTS = 24;

//       for (let attempt = 0; attempt < MAX_BAR_ATTEMPTS; attempt++) {
//         const attemptStart = profileNow();
//         const seedOffset = attempt * 7919;

//         const r = makeRound(seedOffset);

//         const geometryStart = profileNow();

//         const g = buildWallGeometry(
//           r,
//           config.walls,
//           config.ballRadius,
//           size.w,
//           size.h,
//         );

//         const geometryMs = profileNow() - geometryStart;

//         const ballStart = {
//           x: r.startPosition.x * size.w,
//           y: r.startPosition.y * size.h,
//         };

//         const goal = {
//           x: r.goalPosition.x * size.w,
//           y: r.goalPosition.y * size.h,
//         };

//         const placementStart = profileNow();

//         let result: [BarPlacement, BarPlacement] | null = null;
//         let singlePlacement: BarPlacement | null = null;
//         let placementType = "SINGLE";

//         if (barCfg.count === 2) {
//           if (barCfg.placement === "TWO_ROUTES") {
//             placementType = "TWO_ROUTES";
//             result = chooseRouteBars(
//               r,
//               g,
//               ballStart,
//               goal,
//               config.ballRadius,
//               spec,
//             );
//           } else if (barCfg.placement === "NEAR_ENDS") {
//             placementType = "NEAR_ENDS";
//             result = chooseNearEndBars(
//               r,
//               g,
//               ballStart,
//               goal,
//               config.ballRadius,
//               spec,
//             );
//           } else {
//             placementType = "TWO_BAR_STARTS";
//             result = chooseTwoBarStarts(
//               r,
//               g,
//               ballStart,
//               goal,
//               config.ballRadius,
//               spec,
//             );
//           }
//         } else {
//           singlePlacement = chooseBarStart(
//             r,
//             g,
//             ballStart,
//             goal,
//             config.ballRadius,
//             spec,
//           );
//         }

//         const placementMs = profileNow() - placementStart;
//         const attemptMs = profileNow() - attemptStart;

//         const success =
//           barCfg.count === 2 ? result !== null : singlePlacement !== null;

//         profileLog("BAR_PLACEMENT_ATTEMPT", {
//           generationId,
//           level: levelId,
//           round: roundIndex + 1,
//           attempt: attempt + 1,
//           seedOffset,
//           placementType,
//           geometryMs,
//           placementMs,
//           attemptMs,
//           success,
//           wallSegmentCount: g.segCount,
//           wallReach: g.reach,
//           barCount: barCfg.count,
//         });

//         if (barCfg.count === 2 && result) {
//           profileLog("GENERATION_SUCCESS", {
//             generationId,
//             level: levelId,
//             round: roundIndex + 1,
//             attempt: attempt + 1,
//             totalMs: profileNow() - totalStart,
//             placementType,
//           });

//           return {
//             round: r,
//             error: null,
//             barSpec: spec,
//             barPlacement: result[0],
//             barPlacement2: result[1],
//           };
//         }

//         if (barCfg.count !== 2 && singlePlacement) {
//           profileLog("GENERATION_SUCCESS", {
//             generationId,
//             level: levelId,
//             round: roundIndex + 1,
//             attempt: attempt + 1,
//             totalMs: profileNow() - totalStart,
//             placementType,
//           });

//           return {
//             round: r,
//             error: null,
//             barSpec: spec,
//             barPlacement: singlePlacement,
//             barPlacement2: null as BarPlacement | null,
//           };
//         }
//       }

//       throw new Error(
//         `Level ${levelId} Round ${roundIndex + 1} 막대 배치 실패 (${MAX_BAR_ATTEMPTS}회 시도)`,
//       );
//     } catch (e) {
//       const message = e instanceof Error ? e.message : String(e);

//       profileLog("GENERATION_ERROR", {
//         generationId,
//         level: levelId,
//         round: roundIndex + 1,
//         totalMs: profileNow() - totalStart,
//         error: message,
//       });

//       return {
//         ...none,
//         error: message,
//       };
//     }
//   }, [config, roundIndex, size, game.sessionSeed, levelId]);

//   // ==========================================================
//   // Wall Geometry - Diagnostic
//   // ==========================================================

//   const walls = useMemo(() => {
//     if (!round || !size) {
//       profileLog("WALL_GEOMETRY_SKIPPED", {
//         level: levelId,
//         round: roundIndex + 1,
//         hasRound: !!round,
//         hasSize: !!size,
//       });

//       return null;
//     }

//     const start = profileNow();

//     const result = buildWallGeometry(
//       round,
//       config.walls,
//       config.ballRadius,
//       size.w,
//       size.h,
//     );

//     profileLog("WALL_GEOMETRY_DONE", {
//       level: levelId,
//       round: roundIndex + 1,
//       elapsedMs: profileNow() - start,
//       segmentCount: result.segCount,
//       reach: result.reach,
//     });

//     return result;
//   }, [round, size, config]);

//   // ==========================================================
//   // Resolve Round
//   // ==========================================================

//   const resolvedSerial = useRef(-1);

//   const resolve = useCallback(
//     (kind: "SUCCESS" | "FAIL") => {
//       if (resolvedSerial.current === game.serial) {
//         return;
//       }

//       resolvedSerial.current = game.serial;

//       s.locked.value = 1;
//       s.penActive.value = 0;
//       s.penTarget.value = PenTarget.NONE;

//       tutorialActive.value = 0;
//       tutorialPhase.value = TutPhase.IDLE;
//       tutBallOpacity.value = 0;
//       realBallVisibility.value = 1;

//       dispatch({
//         type: kind,
//       });
//     },
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     [game.serial],
//   );

//   const resolveRef = useRef(resolve);
//   resolveRef.current = resolve;

//   const onArriveJS = useCallback(() => {
//     resolveRef.current("SUCCESS");
//   }, []);

//   const onTimeoutAnimationCompleteJS = useCallback(() => {
//     resolveRef.current("FAIL");
//   }, []);

//   const onGoalAnimationStartJS = useCallback(() => {
//     playMagnetGoalSound();
//   }, []);

//   const onSuccessBurstJS = useCallback(() => {
//     playSound("correct_sound");
//   }, []);

//   const onMagnetWallCollisionJS = useCallback((intensity: number) => {
//     playMagnetWallSound(intensity);
//   }, []);

//   const onPenGrabJS = useCallback(() => {
//     playSound("grab");
//     triggerHaptic("light");
//   }, []);

//   // ==========================================================
//   // Tutorial end / interrupt
//   // ==========================================================

//   const endTutorialJS = useCallback(() => {
//     setTutorialDone(true);
//   }, []);

//   const endTutorialJSRef = useRef(endTutorialJS);
//   endTutorialJSRef.current = endTutorialJS;

//   const onEndTutorialFromWorklet = useCallback(() => {
//     endTutorialJSRef.current();
//   }, []);

//   const onTutorialInterrupted = useCallback(() => {
//     tutorialPhase.value = TutPhase.IDLE;
//     tutBallOpacity.value = 0;
//     realBallVisibility.value = 1;
//     endTutorialJSRef.current();
//   }, []);

//   // ==========================================================
//   // Physics + Arrival Detection + Tutorial
//   // ==========================================================

//   useFrameCallback((frame) => {
//     "worklet";

//     const ms = frame.timeSincePreviousFrame;

//     if (ms == null || s.boardW.value === 0) {
//       return;
//     }

//     const dt = Math.min(ms / 1000, GAME_CONFIG.MAX_DT);

//     if (timeoutAnimationActive.value === 1) {
//       timeoutAnimationElapsed.value += dt;

//       const progress = Math.min(
//         1,
//         timeoutAnimationElapsed.value / TIMEOUT_ANIMATION_SECONDS,
//       );

//       timeoutProgress.value = progress;

//       if (progress >= 1) {
//         timeoutAnimationActive.value = 0;
//         runOnJS(onTimeoutAnimationCompleteJS)();
//       }

//       return;
//     }

//     if (successAnimationActive.value === 1) {
//       successAnimationElapsed.value += dt;

//       const progress = Math.min(
//         1,
//         successAnimationElapsed.value / SUCCESS_ANIMATION_SECONDS,
//       );

//       successProgress.value = progress;

//       if (progress >= 0.58 && successBurstSoundTriggered.value === 0) {
//         successBurstSoundTriggered.value = 1;
//         runOnJS(onSuccessBurstJS)();
//       }

//       if (progress >= 1) {
//         successAnimationActive.value = 0;
//         runOnJS(onArriveJS)();
//       }

//       return;
//     }

//     if (s.locked.value === 1) {
//       return;
//     }

//     if (tutorialActive.value === 1) {
//       tutorialElapsed.value += dt;
//       const phase = tutorialPhase.value;

//       if (phase === TutPhase.APPROACH) {
//         const tip = getTip(s.penX.value, s.penY.value);
//         const bx = tutBallX.value;
//         const by = tutBallY.value;
//         const dx = bx - tip.x;
//         const dy = by - tip.y;
//         const dist = Math.sqrt(dx * dx + dy * dy);

//         s.penActive.value = 1;

//         if (dist <= TUTORIAL_ATTACH_DISTANCE) {
//           tutorialPhase.value = TutPhase.ATTACH;
//           tutorialElapsed.value = 0;
//           tutBallX.value = tip.x;
//           tutBallY.value = tip.y;
//         } else if (dist > 0.5) {
//           const step = Math.min(TUTORIAL_PEN_SPEED * dt, dist);
//           const nx = tip.x + (dx / dist) * step;
//           const ny = tip.y + (dy / dist) * step;
//           const fingerX = nx - GAME_CONFIG.TIP_OFFSET_X;
//           const fingerY = ny - GAME_CONFIG.TIP_OFFSET_Y;
//           movePen(s, fingerX, fingerY, false);
//         }
//       } else if (phase === TutPhase.ATTACH) {
//         s.penActive.value = 1;
//         const tip = getTip(s.penX.value, s.penY.value);
//         tutBallX.value = tip.x;
//         tutBallY.value = tip.y;

//         if (tutorialElapsed.value > 0.2) {
//           tutorialPhase.value = TutPhase.MOVE_TO_GOAL;
//           tutorialElapsed.value = 0;
//         }
//       } else if (phase === TutPhase.MOVE_TO_GOAL) {
//         s.penActive.value = 1;

//         const tip = getTip(s.penX.value, s.penY.value);
//         const gx = s.goalX.value;
//         const gy = s.goalY.value;

//         const dx = gx - tip.x;
//         const dy = gy - tip.y;
//         const dist = Math.sqrt(dx * dx + dy * dy);

//         if (dist <= TUTORIAL_GOAL_ARRIVE) {
//           const fingerX = gx - GAME_CONFIG.TIP_OFFSET_X;
//           const fingerY = gy - GAME_CONFIG.TIP_OFFSET_Y;
//           movePen(s, fingerX, fingerY, false);

//           const tip2 = getTip(s.penX.value, s.penY.value);
//           tutBallX.value = tip2.x;
//           tutBallY.value = tip2.y;

//           tutorialPhase.value = TutPhase.FINISHING;
//           tutorialElapsed.value = 0;
//         } else if (dist > 0.5) {
//           const step = Math.min(TUTORIAL_PEN_SPEED * dt, dist);
//           const nx = tip.x + (dx / dist) * step;
//           const ny = tip.y + (dy / dist) * step;
//           const fingerX = nx - GAME_CONFIG.TIP_OFFSET_X;
//           const fingerY = ny - GAME_CONFIG.TIP_OFFSET_Y;
//           movePen(s, fingerX, fingerY, false);

//           const tip2 = getTip(s.penX.value, s.penY.value);
//           tutBallX.value = tip2.x;
//           tutBallY.value = tip2.y;
//         }
//       } else if (phase === TutPhase.FINISHING) {
//         const tip = getTip(s.penX.value, s.penY.value);
//         tutBallX.value = tip.x;
//         tutBallY.value = tip.y;

//         if (tutorialElapsed.value > TUTORIAL_FINISH_HOLD) {
//           const fadeT = tutorialElapsed.value - TUTORIAL_FINISH_HOLD;

//           const fade = Math.max(0, 1 - fadeT / TUTORIAL_FADE_OUT);

//           tutBallOpacity.value = fade;

//           if (fadeT >= TUTORIAL_FADE_OUT) {
//             s.penActive.value = 0;
//             tutorialActive.value = 0;
//             tutorialPhase.value = TutPhase.IDLE;
//             tutBallOpacity.value = 0;
//             realBallVisibility.value = 1;
//             runOnJS(onEndTutorialFromWorklet)();
//           }
//         }
//       }

//       return;
//     }

//     stepPhysics(s, dt);

//     if (s.wallCollisionEvent.value !== lastWallEventHandled.value) {
//       lastWallEventHandled.value = s.wallCollisionEvent.value;
//       runOnJS(onMagnetWallCollisionJS)(s.wallCollisionIntensity.value);
//     }

//     if (
//       isArrived(
//         s.ballX.value,
//         s.ballY.value,
//         s.goalX.value,
//         s.goalY.value,
//         s.goalR.value,
//       )
//     ) {
//       s.locked.value = 1;
//       s.penActive.value = 0;

//       successAnimationElapsed.value = 0;
//       successProgress.value = 0;
//       successBurstSoundTriggered.value = 0;

//       successAnimationActive.value = 1;

//       runOnJS(onGoalAnimationStartJS)();
//     }
//   });

//   // ==========================================================
//   // Place Ball + Initialize Round
//   // ==========================================================

//   const placeStart = useCallback(() => {
//     const placeStartStartedAt = profileNow();

//     profileLog("PLACE_START_BEGIN", {
//       level: levelId,
//       round: roundIndex + 1,
//       hasRound: !!round,
//       hasWalls: !!walls,
//     });

//     if (!round || !size) return;

//     const r =
//       config.ballRadius > 1 ? config.ballRadius : GAME_CONFIG.BALL_RADIUS;

//     s.ballRadius.value = r;

//     successAnimationActive.value = 0;
//     successAnimationElapsed.value = 0;
//     successProgress.value = 0;
//     successBurstSoundTriggered.value = 0;

//     timeoutAnimationActive.value = 0;
//     timeoutAnimationElapsed.value = 0;
//     timeoutProgress.value = 0;

//     ballTimeProgress.value = 0;

//     if (walls) {
//       s.wallSegs.value = walls.segs;
//       s.wallCount.value = walls.segCount;
//       s.wallReach.value = walls.reach;
//     } else {
//       s.wallSegs.value = [];
//       s.wallCount.value = 0;
//       s.wallReach.value = 0;
//     }

//     let sx = round.startPosition.x * size.w;
//     let sy = round.startPosition.y * size.h;

//     if (walls && walls.segCount > 0 && walls.reach > 0) {
//       const snapped = resolveWalls(
//         walls.segs,
//         walls.segCount,
//         walls.reach,
//         sx,
//         sy,
//       );

//       sx = snapped.x;
//       sy = snapped.y;
//     }

//     sx = Math.max(r, Math.min(size.w - r, sx));
//     sy = Math.max(r, Math.min(size.h - r, sy));

//     s.ballX.value = sx;
//     s.ballY.value = sy;

//     s.ballVX.value = 0;
//     s.ballVY.value = 0;

//     s.ballMode.value = BallMode.FREE;

//     s.attachOffX.value = 0;
//     s.attachOffY.value = 0;

//     s.penX.value = size.w * PEN_START.x;
//     s.penY.value = size.h * PEN_START.y;

//     s.penActive.value = 0;

//     const tip0 = getTip(s.penX.value, s.penY.value);
//     s.prevTipX.value = tip0.x;
//     s.prevTipY.value = tip0.y;
//     s.penVX.value = 0;
//     s.penVY.value = 0;

//     s.goalX.value = round.goalPosition.x * size.w;
//     s.goalY.value = round.goalPosition.y * size.h;

//     s.goalR.value = goalArrivalRadiusFor(
//       config.walls.hasWalls ? config.walls.corridorWidth : undefined,
//     );

//     if (barSpec && barPlacement) {
//       s.obstacleHalfLength.value = barSpec.halfLength;
//       s.obstacleHalfThickness.value = barSpec.halfThickness;
//       s.obstacleWallReach.value = barSpec.wallReach;

//       resetObstacle(
//         s,
//         barPlacement.x,
//         barPlacement.y,
//         barPlacement.dirX,
//         barPlacement.dirY,
//       );

//       s.obstacleEnabled.value = 1;
//     } else {
//       s.obstacleEnabled.value = 0;
//       s.obstacleHalfLength.value = 0;
//       s.obstacleHalfThickness.value = 0;
//       s.obstacleWallReach.value = 0;

//       resetObstacle(s, -100, -100, 1, 0);
//     }

//     if (barSpec && barPlacement2) {
//       s.obstacle2HalfLength.value = barSpec.halfLength;
//       s.obstacle2HalfThickness.value = barSpec.halfThickness;
//       s.obstacle2WallReach.value = barSpec.wallReach;

//       resetObstacle2(
//         s,
//         barPlacement2.x,
//         barPlacement2.y,
//         barPlacement2.dirX,
//         barPlacement2.dirY,
//       );

//       s.obstacle2Enabled.value = 1;
//     } else {
//       s.obstacle2Enabled.value = 0;
//       s.obstacle2HalfLength.value = 0;
//       s.obstacle2HalfThickness.value = 0;
//       s.obstacle2WallReach.value = 0;

//       resetObstacle2(s, -100, -100, 1, 0);
//     }

//     s.locked.value = 0;

//     profileLog("PLACE_START_DONE", {
//       level: levelId,
//       round: roundIndex + 1,
//       elapsedMs: profileNow() - placeStartStartedAt,
//       tutorial: shouldRunMazeTutorial(levelId),
//     });

//     if (shouldRunMazeTutorial(levelId)) {
//       tutBallX.value = sx;
//       tutBallY.value = sy;
//       tutBallRadius.value = r;
//       tutBallOpacity.value = 1;
//       realBallVisibility.value = 0;

//       tutorialActive.value = 1;
//       tutorialPhase.value = TutPhase.APPROACH;
//       tutorialElapsed.value = 0;

//       setTutorialDone(false);

//       s.penActive.value = 1;

//       const tip = getTip(s.penX.value, s.penY.value);
//       s.prevTipX.value = tip.x;
//       s.prevTipY.value = tip.y;
//     } else {
//       tutorialActive.value = 0;
//       tutorialPhase.value = TutPhase.IDLE;
//       tutorialElapsed.value = 0;
//       tutBallOpacity.value = 0;
//       realBallVisibility.value = 1;

//       setTutorialDone(true);
//     }
//   }, [
//     round,
//     size,
//     walls,
//     config,
//     levelId,
//     roundIndex,
//     barSpec,
//     barPlacement,
//     barPlacement2,
//   ]);

//   useEffect(() => {
//     if (playing) {
//       placeStart();
//     } else {
//       tutorialActive.value = 0;
//       tutorialPhase.value = TutPhase.IDLE;
//       tutBallOpacity.value = 0;
//       realBallVisibility.value = 1;
//       setTutorialDone(true);
//     }
//   }, [placeStart, game.serial, playing, levelId, roundIndex]);

//   // ==========================================================
//   // Timer
//   // ==========================================================

//   const totalMs = config.timeLimitSeconds * 1000;

//   const timerActive = playing && !!round && tutorialDone;

//   useEffect(() => {
//     if (!timerActive) return;

//     const start = Date.now();

//     ballTimeProgress.value = 0;

//     const id = setInterval(() => {
//       if (s.locked.value === 1) {
//         clearInterval(id);
//         return;
//       }

//       const left = remainingMs(start, Date.now(), totalMs);

//       const progress = Math.max(0, Math.min(1, 1 - left / totalMs));

//       ballTimeProgress.value = progress;

//       if (left <= 0) {
//         clearInterval(id);

//         if (s.locked.value === 1) return;

//         s.locked.value = 1;
//         s.penActive.value = 0;

//         void playMagnetTimeoutSound();

//         timeoutAnimationElapsed.value = 0;
//         timeoutProgress.value = 0;
//         timeoutAnimationActive.value = 1;
//       }
//     }, 50);

//     return () => clearInterval(id);
//   }, [timerActive, game.serial, totalMs]);

//   // ==========================================================
//   // Automatic Next Round - Diagnostic
//   // ==========================================================

//   useEffect(() => {
//     if (game.phase !== "ROUND_RESULT") return;

//     const result = game.results[game.roundIndex];

//     const delay =
//       result === "success" ? AUTO_ADVANCE_MS : TIMEOUT_AUTO_ADVANCE_MS;

//     roundResultStartRef.current = profileNow();

//     profileLog("ROUND_RESULT_SHOWN", {
//       level: game.levelId,
//       round: game.roundIndex + 1,
//       result,
//       autoAdvanceDelayMs: delay,
//       serial: game.serial,
//     });

//     const id = setTimeout(() => {
//       profileLog("NEXT_DISPATCH", {
//         level: game.levelId,
//         nextRound: game.roundIndex + 2,
//         result,
//         elapsedSinceResultMs:
//           roundResultStartRef.current == null
//             ? null
//             : profileNow() - roundResultStartRef.current,
//         serial: game.serial,
//       });

//       dispatch({ type: "NEXT" });
//     }, delay);

//     return () => clearTimeout(id);
//   }, [game.phase, game.serial, game.roundIndex]);

//   // ==========================================================
//   // JS Thread Delay Monitor
//   // ==========================================================

//   useEffect(() => {
//     let previousTime = profileNow();

//     const id = setInterval(() => {
//       const currentTime = profileNow();
//       const elapsed = currentTime - previousTime;
//       const delayedMs = elapsed - 100;

//       if (delayedMs >= 100) {
//         profileLog("JS_THREAD_DELAY", {
//           level: game.levelId,
//           round: game.roundIndex + 1,
//           phase: game.phase,
//           intervalMs: elapsed,
//           delayedMs,
//         });
//       }

//       previousTime = currentTime;
//     }, 100);

//     return () => clearInterval(id);
//   }, [game.levelId, game.roundIndex, game.phase]);

//   // ==========================================================
//   // Level Actions
//   // ==========================================================

//   const startLevel = useCallback((id: number) => {
//     dispatch({
//       type: "START_LEVEL",
//       levelId: id,
//       roundCount: getLevelConfig(id).roundCount,
//       sessionSeed: newSessionSeed(),
//     });
//   }, []);

//   const restartLevel = useCallback(() => {
//     startLevel(levelId);
//   }, [startLevel, levelId]);

//   const nextLevelId = LEVEL_CONFIGS.find((c) => c.levelId > levelId)?.levelId;

//   // ==========================================================
//   // Stars
//   // ==========================================================

//   const earnedStars = starsOf(game.results);

//   // ==========================================================
//   // Earned Notes
//   // ==========================================================

//   const playedNotesSessionRef = useRef<string | null>(null);

//   useEffect(() => {
//     if (game.phase !== "LEVEL_RESULT") return;

//     const sessionKey = `${levelId}:${game.sessionSeed}`;

//     if (playedNotesSessionRef.current === sessionKey) return;

//     playedNotesSessionRef.current = sessionKey;

//     const noteCount = Math.min(
//       game.roundCount,
//       Math.max(0, Math.round(earnedStars)),
//     );

//     if (noteCount > 0) {
//       playEarnedNotes(noteCount);
//     }
//   }, [game.phase, game.sessionSeed, game.roundCount, levelId, earnedStars]);

//   // ==========================================================
//   // Navigation Actions
//   // ==========================================================

//   const handleBack = useCallback(() => {
//     if (onBack) onBack();
//     else navigation.goBack();
//   }, [onBack, navigation]);

//   const handleHome = useCallback(() => {
//     if (onHome) onHome();
//     else navigation.reset({ index: 0, routes: [{ name: "Home" }] });
//   }, [onHome, navigation]);

//   const handleGoRoadmap = useCallback(() => {
//     if (onGoRoadmap) onGoRoadmap();
//     else navigation.goBack();
//   }, [onGoRoadmap, navigation]);

//   const gotoRound = useCallback((index: number) => {
//     dispatch({ type: "GOTO_ROUND", roundIndex: index });
//   }, []);

//   const handleNextLevel = useCallback(() => {
//     if (nextLevelId !== undefined) {
//       startLevel(nextLevelId);
//     }
//   }, [nextLevelId, startLevel]);

//   // ==========================================================
//   // Render
//   // ==========================================================

//   return (
//     <View
//       style={{
//         flex: 1,
//         paddingTop: insets.top,
//         paddingBottom: insets.bottom,
//         backgroundColor: "#eef0fe",
//       }}
//     >
//       <LinearGradient
//         colors={["#D9EAFF", "#EEE8FF", "#F8F5FF"]}
//         style={StyleSheet.absoluteFill}
//       />

//       <AppHeader
//         onBackPress={handleBack}
//         title={
//           <StarRow
//             earnedStars={earnedStars}
//             totalStars={game.roundCount}
//             gameType="maze"
//             size={30}
//           />
//         }
//         onMascotPress={() => navigation.navigate("SettingScreen")}
//       />

//       <Container>
//         {error && <ErrorText>{error}</ErrorText>}

//         <GameArea>
//           <GameBoard
//             s={s}
//             margin={margin}
//             mazeW={size?.w ?? 0}
//             mazeH={size?.h ?? 0}
//             onBoardLayout={onBoardLayout}
//             tutorialActive={tutorialActive}
//             onTutorialInterrupted={onTutorialInterrupted}
//             onGrab={onPenGrabJS}
//           >
//             {walls && size && (
//               <PathWall geometry={walls} width={size.w} height={size.h} />
//             )}

//             {round && size && (
//               <PathGuide
//                 round={round}
//                 width={size.w}
//                 height={size.h}
//                 corridorWidth={
//                   config.walls.hasWalls ? config.walls.corridorWidth : undefined
//                 }
//                 ballRadius={config.ballRadius}
//               />
//             )}

//             {barSpec && barPlacement && (
//               <MovableObstacle
//                 s={s}
//                 length={barSpec.length}
//                 thickness={barSpec.thickness}
//                 horizontal={barPlacement.dirX !== 0}
//                 timeoutProgress={timeoutProgress}
//               />
//             )}

//             {barSpec && barPlacement2 && (
//               <MovableObstacle
//                 s={bar2View}
//                 length={barSpec.length}
//                 thickness={barSpec.thickness}
//                 horizontal={barPlacement2.dirX !== 0}
//                 timeoutProgress={timeoutProgress}
//               />
//             )}

//             <MagnetPen s={s} />

//             <IronBall
//               s={s}
//               visibility={realBallVisibility}
//               absorbProgress={successProgress}
//               timeProgress={ballTimeProgress}
//               timeoutProgress={timeoutProgress}
//             />

//             <GoalBurst s={s} progress={successProgress} />

//             <TutorialGhostBall
//               x={tutBallX}
//               y={tutBallY}
//               opacity={tutBallOpacity}
//               radius={tutBallRadius}
//             />
//           </GameBoard>
//         </GameArea>

//         <FooterWrapper collapsable={false}>
//           <ColorSortingFooter
//             totalRounds={game.roundCount}
//             roundIndex={roundIndex}
//           />
//         </FooterWrapper>

//         {SHOW_TEST_CONTROLS && (
//           <ClassificationTestControls
//             level={levelId}
//             totalLevels={LEVEL_CONFIGS.length}
//             roundIndex={roundIndex}
//             totalRounds={game.roundCount}
//             onChangeLevel={startLevel}
//             onPreviousRound={() => gotoRound(roundIndex - 1)}
//             onNextRound={() => gotoRound(roundIndex + 1)}
//           />
//         )}
//       </Container>

//       {game.phase === "LEVEL_RESULT" && (
//         <ResultOverlay
//           level={levelId}
//           earnedStars={earnedStars}
//           isLastLevel={nextLevelId === undefined}
//           gameType="maze"
//           onHome={handleHome}
//           onRestart={restartLevel}
//           onNextLevel={handleNextLevel}
//           onGoRoadmap={handleGoRoadmap}
//         />
//       )}
//     </View>
//   );
// }

// // ============================================================
// // Styles
// // ============================================================

// const Container = styled.View`
//   flex: 1;
//   padding-left: 16px;
//   padding-right: 16px;
//   padding-bottom: 8px;
// `;

// const ErrorText = styled.Text`
//   color: #b91c1c;
//   padding: 0 4px 4px;
//   font-size: 12px;
// `;

// const GameArea = styled.View`
//   flex: 1;
//   direction: ltr;
// `;

// const FooterWrapper = styled.View`
//   width: 100%;
//   height: 44px;
//   justify-content: center;
//   margin-top: 4px;
//   margin-bottom: 4px;
// `;
