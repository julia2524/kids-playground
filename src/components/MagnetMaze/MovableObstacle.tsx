import Animated, {
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

import Svg, {
  Circle,
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

import styled from "styled-components/native";

import type { PhysicsShared } from "../../games/magnetMaze/physics/physicsTypes";

type Props = {
  s: PhysicsShared;
  /** 막대 전체 길이 / 두께 (px). 물리에서 쓰는 값과 같은 BarSpec 의 length / thickness */
  length: number;
  thickness: number;
  /** true = 가로 막대, false = 세로 막대. 방향은 라운드 시작 때 정해지고 회전하지 않는다 */
  horizontal: boolean;
  /** 시간 초과 시 소멸 진행률 (쇠구슬과 같이 사라지게) */
  timeoutProgress?: SharedValue<number>;
};

/**
 * 막대 장애물 (Level 13). 중앙 좌석 위치만 물리의 SharedValue 에서 읽고, 방향/크기는 라운드 동안 변하지 않는다.
 * 회전(rotate) 변환은 쓰지 않는다: 가로 막대는 (길이 × 두께), 세로 막대는 (두께 × 길이) 로 그린다.
 * 좌석은 그림의 정중앙이고, 물리의 좌석 좌표(obstacleX/Y = 자석 끝이 붙는 점)와 같은 위치다.
 * 터치는 GameBoard 가 처리하므로 pointerEvents="none".
 */
export function MovableObstacle({
  s,
  length,
  thickness,
  horizontal,
  timeoutProgress,
}: Props) {
  const w = horizontal ? length : thickness;
  const h = horizontal ? thickness : length;

  const style = useAnimatedStyle(() => {
    const enabled = s.obstacleEnabled.value === 1;
    const timeoutT = timeoutProgress
      ? Math.max(0, Math.min(1, timeoutProgress.value))
      : 0;
    return {
      width: w,
      height: h,
      opacity: enabled ? 1 - timeoutT : 0,
      // 자석펜(zIndex 25)보다 아래에 그린다: 막대를 잡을 때 펜이 막대 위로 보여야 한다.
      // Android 에서는 elevation 이 zIndex 보다 우선해서 막대가 펜 위로 올라오므로 elevation 은 주지 않는다.
      zIndex: 20,
      elevation: 0,
      transform: [
        { translateX: s.obstacleX.value - w / 2 },
        { translateY: s.obstacleY.value - h / 2 },
        { scale: 1 - timeoutT },
      ],
    };
  });

  const r = thickness / 2;
  const seatR = thickness * 0.34; // 좌석(자석이 붙는 자리) 반지름
  const cx = w / 2;
  const cy = h / 2;

  return (
    <AnimatedContainer pointerEvents="none" collapsable={false} style={style}>
      <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <Defs>
          {/* 몸통: 길이 방향으로 은은한 입체감 */}
          <LinearGradient
            id="barBody"
            x1="0"
            y1="0"
            x2={horizontal ? "0" : "1"}
            y2={horizontal ? "1" : "0"}
          >
            <Stop offset="0" stopColor="#FFD08A" />
            <Stop offset="0.5" stopColor="#F59A4A" />
            <Stop offset="1" stopColor="#C85A2A" />
          </LinearGradient>
          <RadialGradient id="barSeat" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FFFFFF" />
            <Stop offset="0.55" stopColor="#E8E1FF" />
            <Stop offset="1" stopColor="#8C74E0" />
          </RadialGradient>
        </Defs>

        {/* 둥근 막대 몸통 (양 끝 반원) */}
        <Rect
          x={0}
          y={0}
          width={w}
          height={h}
          rx={r}
          ry={r}
          fill="url(#barBody)"
        />
        <Rect
          x={1.2}
          y={1.2}
          width={w - 2.4}
          height={h - 2.4}
          rx={r - 1.2}
          ry={r - 1.2}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.35}
          strokeWidth={1.2}
        />

        {/* 중앙 자석 좌석: 유일한 자석 접촉 지점 */}
        <Circle cx={cx} cy={cy} r={seatR + 3} fill="#7A3A1A" opacity={0.35} />
        <Circle cx={cx} cy={cy} r={seatR} fill="url(#barSeat)" />
        <Circle
          cx={cx}
          cy={cy}
          r={seatR}
          fill="none"
          stroke="#6B4FD1"
          strokeWidth={1.6}
        />
        <Circle cx={cx} cy={cy} r={seatR * 0.32} fill="#6B4FD1" />
      </Svg>
    </AnimatedContainer>
  );
}

const AnimatedContainer = styled(Animated.View)`
  position: absolute;
  left: 0;
  top: 0;
`;
