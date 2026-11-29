import Animated, {
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

import Svg, {
  Circle,
  Defs,
  Ellipse,
  Path,
  RadialGradient,
  Stop,
} from "react-native-svg";

import styled from "styled-components/native";

import type { PhysicsShared } from "../../games/magnetMaze/physics/physicsTypes";

/** 그림은 항상 이 크기(지름)로 그리고, 실제 반지름(s.obstacleRadius)에 맞춰 scale 로 늘이고 줄인다 */
const BASE_R = 32;
const BASE_SIZE = BASE_R * 2;

type Props = {
  s: PhysicsShared;
  /** 시간 초과 시 소멸 진행률 (쇠구슬과 같이 사라지게) */
  timeoutProgress?: SharedValue<number>;
};

/**
 * 움직이는 장애물 (Level 13). 위치/크기는 전부 물리의 SharedValue 를 그대로 읽는다.
 * 터치는 GameBoard 가 처리하므로 pointerEvents="none".
 * 쇠구슬(은빛 구슬)과 한눈에 구별되도록 더 크고, 따뜻한 주황색 "자석 돌" 모양으로 그린다.
 */
export function MovableObstacle({ s, timeoutProgress }: Props) {
  const style = useAnimatedStyle(() => {
    const enabled = s.obstacleEnabled.value === 1;
    const r = s.obstacleRadius.value > 1 ? s.obstacleRadius.value : BASE_R;
    const timeoutT = timeoutProgress
      ? Math.max(0, Math.min(1, timeoutProgress.value))
      : 0;

    return {
      width: BASE_SIZE,
      height: BASE_SIZE,
      opacity: enabled ? 1 - timeoutT : 0,
      zIndex: 90, // 쇠구슬(100)보다 아래, 자석펜(25)보다 위
      elevation: 7,
      transform: [
        { translateX: s.obstacleX.value - BASE_R },
        { translateY: s.obstacleY.value - BASE_R },
        { scale: (r / BASE_R) * (1 - timeoutT) },
      ],
    };
  });

  return (
    <AnimatedContainer pointerEvents="none" collapsable={false} style={style}>
      <Svg width={BASE_SIZE} height={BASE_SIZE} viewBox="0 0 64 64">
        <Defs>
          <RadialGradient id="obstacleBody" cx="34%" cy="28%" r="80%">
            <Stop offset="0" stopColor="#FFE3A3" />
            <Stop offset="0.35" stopColor="#FFB45A" />
            <Stop offset="0.7" stopColor="#F27A3A" />
            <Stop offset="1" stopColor="#B84A25" />
          </RadialGradient>
          <RadialGradient id="obstacleShade" cx="70%" cy="82%" r="70%">
            <Stop offset="0" stopColor="#7A2A12" stopOpacity="0.55" />
            <Stop offset="1" stopColor="#7A2A12" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Circle cx="32" cy="32" r="32" fill="url(#obstacleBody)" />
        <Circle cx="32" cy="32" r="32" fill="url(#obstacleShade)" />

        {/* 말굽 자석 무늬: 쇠구슬과 다른 물체라는 것을 알려 준다 */}
        <Path
          d="M20 40 V27 a12 12 0 0 1 24 0 V40"
          fill="none"
          stroke="#FFF6E0"
          strokeWidth={6}
          strokeLinecap="butt"
          opacity={0.92}
        />
        <Path
          d="M17 40 H23 M41 40 H47"
          stroke="#E0463C"
          strokeWidth={6}
          strokeLinecap="butt"
        />

        <Circle
          cx="32"
          cy="32"
          r="29.5"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        <Ellipse cx="21" cy="14" rx="9" ry="4.2" fill="#FFFFFF" opacity={0.6} />
      </Svg>
    </AnimatedContainer>
  );
}

const AnimatedContainer = styled(Animated.View)`
  position: absolute;
  left: 0;
  top: 0;
`;
