import React from "react";
import { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function AngkorWatPuzzleScene() {
  return (
    <G transform="translate(0,-20)">
      {/* 하늘 */}
      <Rect x="0" y="0" width="240" height="300" fill="#4DBCEB" />

      {/* 구름 */}
      <Path d="M0 48 Q12 35 25 44 Q34 25 51 39 Q64 34 70 48 Z" fill="#F5FAF8" />
      <Path
        d="M170 38 Q182 24 194 35 Q207 19 219 34 Q234 29 240 43 L240 51 L170 51 Z"
        fill="#F5FAF8"
      />

      {/* 먼 산과 정글 */}
      <Path
        d="M0 112 Q25 87 50 108 Q75 85 100 110 Q130 88 153 107 Q180 82 205 108 Q225 90 240 105 L240 190 L0 190 Z"
        fill="#B9E8E8"
      />
      <Path
        d="M0 137 Q20 105 42 132 Q60 107 81 132 L96 190 L0 190 Z"
        fill="#2E8B57"
      />
      <Path
        d="M145 132 Q167 103 185 131 Q207 101 225 130 Q237 117 240 129 L240 190 L145 190 Z"
        fill="#2E8B57"
      />

      {/* 사원 뒤쪽 작은 첨탑 */}
      <G>
        <Path d="M39 139 L42 116 L47 105 L51 116 L54 139 Z" fill="#C99E6E" />
        <Path d="M42 116 L47 105 L47 139 L39 139 Z" fill="#F0D6B2" />
        <Path
          d="M186 139 L189 116 L194 105 L199 116 L202 139 Z"
          fill="#C99E6E"
        />
        <Path d="M189 116 L194 105 L194 139 L186 139 Z" fill="#F0D6B2" />
      </G>

      {/* 왼쪽 탑 - 아래 회랑과 이어지는 구조 */}
      <G>
        <Path d="M49 143 L53 119 L58 108 L63 119 L67 143 Z" fill="#C99E6E" />
        <Path d="M53 119 L58 108 L58 143 L49 143 Z" fill="#F0D6B2" />
        <Path d="M51 126 L65 126 L66 130 L50 130 Z" fill="#A87B4F" />
        <Path d="M53 117 L63 117 L65 121 L51 121 Z" fill="#FFF4D7" />
        <Path d="M55 109 Q58 99 61 109 L63 116 L53 116 Z" fill="#E6C69A" />
        <Path
          d="M58 101 Q53 108 55 115 Q58 119 61 115 Q64 108 58 101 Z"
          fill="#F0D6B2"
        />
      </G>

      {/* 오른쪽 탑 */}
      <G>
        <Path
          d="M173 143 L177 119 L182 108 L187 119 L191 143 Z"
          fill="#C99E6E"
        />
        <Path d="M177 119 L182 108 L182 143 L173 143 Z" fill="#F0D6B2" />
        <Path d="M175 126 L189 126 L190 130 L174 130 Z" fill="#A87B4F" />
        <Path d="M177 117 L187 117 L189 121 L175 121 Z" fill="#FFF4D7" />
        <Path d="M179 109 Q182 99 185 109 L187 116 L177 116 Z" fill="#E6C69A" />
        <Path
          d="M182 101 Q177 108 179 115 Q182 119 185 115 Q188 108 182 101 Z"
          fill="#F0D6B2"
        />
      </G>

      {/* 중앙 탑 - 앙코르와트의 가장 높은 연꽃 봉오리 탑 */}
      <G>
        <Path
          d="M99 145 L103 105 L108 89 L113 73 L120 42 L127 73 L132 89 L137 105 L141 145 Z"
          fill="#C99E6E"
        />
        <Path
          d="M99 145 L103 105 L108 89 L113 73 L120 42 L120 145 Z"
          fill="#F0D6B2"
        />

        {/* 탑의 층층이 쌓인 돌 장식 */}
        <Path d="M103 105 L137 105 L140 110 L100 110 Z" fill="#A87B4F" />
        <Path d="M108 89 L132 89 L136 94 L104 94 Z" fill="#FFF4D7" />
        <Path d="M113 73 L127 73 L132 79 L108 79 Z" fill="#C99E6E" />

        <Path d="M103 110 L140 110 L137 115 L104 115 Z" fill="#D7B58B" />
        <Path d="M108 94 L136 94 L132 99 L108 99 Z" fill="#E8C99F" />

        {/* 연꽃 봉오리 꼭대기 */}
        <Path
          d="M120 42
             Q111 54 112 65
             Q114 72 120 75
             Q126 72 128 65
             Q129 54 120 42 Z"
          fill="#F0D6B2"
        />
        <Path
          d="M120 42
             Q125 54 120 75
             Q126 72 128 65
             Q129 54 120 42 Z"
          fill="#C99E6E"
        />
        <Path
          d="M120 42 Q116 52 120 62"
          stroke="#FFF4D7"
          strokeWidth="2"
          fill="none"
        />

        {/* 탑의 작은 세로 장식 */}
        <Path d="M116 82 L120 79 L124 82 L123 88 L117 88 Z" fill="#8C6040" />
        <Path
          d="M116 101 L120 98 L124 101 L123 106 L117 106 Z"
          fill="#8C6040"
        />
      </G>

      {/* 핵심: 세 탑을 하나로 이어주는 사원 지붕 */}
      <Path
        d="
          M29 145
          L49 137
          L68 137
          L82 133
          L99 137
          L141 137
          L158 133
          L172 137
          L191 137
          L211 145
          L211 154
          L29 154 Z
        "
        fill="#C99E6E"
      />
      <Path
        d="
          M29 145
          L49 137
          L68 137
          L82 133
          L99 137
          L141 137
          L158 133
          L172 137
          L191 137
          L211 145
          L211 149
          L29 149 Z
        "
        fill="#F0D6B2"
      />

      {/* 지붕 아래 연결된 회랑 본체 */}
      <Rect x="31" y="151" width="178" height="34" fill="#C99E6E" />
      <Rect x="31" y="151" width="178" height="5" fill="#FFF4D7" />

      {/* 회랑의 밝은 면 */}
      <Path d="M31 156 H120 V185 H31 Z" fill="#F0D6B2" />

      {/* 회랑의 어두운 면 */}
      <Path d="M120 156 H209 V185 H120 Z" fill="#C99E6E" />

      {/* 회랑 기둥 */}
      {Array.from({ length: 10 }, (_, i) => {
        const x = 39 + i * 18;
        return (
          <G key={i}>
            <Rect x={x} y="157" width="5" height="27" fill="#FFF4D7" />
            <Rect x={x + 5} y="157" width="2" height="27" fill="#A87B4F" />
            <Rect x={x - 1} y="157" width="8" height="3" fill="#E8C99F" />
            <Rect x={x - 1} y="182" width="8" height="3" fill="#A87B4F" />
          </G>
        );
      })}

      {/* 중앙 출입문 */}
      <Path d="M105 185 L105 164 Q120 143 135 164 L135 185 Z" fill="#8C6040" />
      <Path d="M111 185 L111 166 Q120 153 129 166 L129 185 Z" fill="#4A3528" />
      <Path
        d="M102 164 Q120 137 138 164 L134 167 Q120 147 106 167 Z"
        fill="#FFF4D7"
      />
      <Rect x="117" y="170" width="6" height="15" fill="#6E472B" />

      {/* 출입문 양옆 장식 */}
      <Path d="M96 155 L120 139 L144 155 Z" fill="#E8C99F" />
      <Path d="M104 155 L120 145 L136 155 Z" fill="#C99E6E" />

      {/* 야자수 왼쪽 */}
      <G>
        <Path
          d="M19 190 Q22 163 16 142"
          stroke="#8C5332"
          strokeWidth="5"
          fill="none"
        />
        <Path
          d="M16 145 Q-2 132 1 119 Q14 127 18 139 Q10 116 17 111 Q27 127 20 140 Q32 119 43 121 Q39 137 21 145 Q43 133 48 143 Q33 151 19 148 Z"
          fill="#48B85C"
        />
        <Path
          d="M16 145 Q6 129 4 121 M18 143 Q23 124 18 113 M20 145 Q34 128 42 124"
          stroke="#76C91B"
          strokeWidth="2"
          fill="none"
        />
      </G>

      {/* 야자수 오른쪽 */}
      <G>
        <Path
          d="M221 190 Q217 163 225 142"
          stroke="#8C5332"
          strokeWidth="5"
          fill="none"
        />
        <Path
          d="M225 145 Q205 132 203 120 Q219 125 224 139 Q216 116 225 111 Q234 127 228 140 Q241 121 250 125 Q244 140 229 147 Q248 137 253 147 Q239 154 225 149 Z"
          fill="#48B85C"
        />
        <Path
          d="M225 145 Q211 128 206 122 M225 143 Q230 124 225 113 M228 145 Q241 130 249 128"
          stroke="#76C91B"
          strokeWidth="2"
          fill="none"
        />
      </G>

      {/* 잔디 광장 */}
      <Rect x="0" y="185" width="240" height="115" fill="#76C91B" />
      <Path
        d="M0 192 Q55 183 100 192 Q160 183 240 193 L240 300 L0 300 Z"
        fill="#5FA812"
        opacity="0.5"
      />

      {/* 양쪽 연못 */}
      <Path
        d="M8 213 Q39 199 77 211 Q88 225 69 238 Q32 248 8 231 Z"
        fill="#3398DC"
      />
      <Path
        d="M163 211 Q202 198 232 213 Q238 230 215 239 Q180 246 160 230 Z"
        fill="#3398DC"
      />

      {/* 연못 반사 */}
      <Path
        d="M17 217 Q42 207 68 216"
        stroke="#82C2E5"
        strokeWidth="3"
        opacity="0.8"
        fill="none"
      />
      <Path
        d="M176 217 Q201 207 224 217"
        stroke="#82C2E5"
        strokeWidth="3"
        opacity="0.8"
        fill="none"
      />
      <Path
        d="M24 228 Q44 222 62 229"
        stroke="#82C2E5"
        strokeWidth="2"
        opacity="0.6"
        fill="none"
      />
      <Path
        d="M180 228 Q200 221 219 229"
        stroke="#82C2E5"
        strokeWidth="2"
        opacity="0.6"
        fill="none"
      />

      {/* 중앙으로 이어지는 모래길 */}
      <Path d="M105 185 L135 185 L174 300 L66 300 Z" fill="#F0D6B2" />
      <Path
        d="M119 185 L121 185 L135 300 L105 300 Z"
        fill="#FFF4D7"
        opacity="0.45"
      />

      {/* 길가의 풀과 꽃 */}
      <G>
        <Path d="M15 275 l-4 -10 l5 6 l4 -9 l-1 13 Z" fill="#2E8B57" />
        <Circle cx="17" cy="263" r="3" fill="#FFF4D7" />
        <Path d="M224 279 l-4 -11 l5 7 l4 -9 l-1 13 Z" fill="#2E8B57" />
        <Circle cx="226" cy="266" r="3" fill="#F7D66A" />
        <Circle cx="48" cy="286" r="2" fill="#FFF4D7" />
        <Circle cx="194" cy="286" r="2" fill="#FFF4D7" />
      </G>

      {/* 여행자 그림자 */}
      <Ellipse cx="49" cy="282" rx="15" ry="4" fill="#3C7D25" opacity="0.4" />
      <Ellipse cx="185" cy="283" rx="14" ry="4" fill="#3C7D25" opacity="0.4" />

      {/* 왼쪽 여행자 - 모자를 쓰고 사진 촬영 */}
      <G>
        {/* 다리 */}
        <Path d="M43 265 L42 279 L47 279 L50 266 Z" fill="#F2B78C" />
        <Path d="M52 265 L54 279 L59 279 L58 264 Z" fill="#F2B78C" />
        <Path d="M40 278 L49 278 L49 282 L39 282 Z" fill="#5B6C8E" />
        <Path d="M53 278 L61 278 L63 282 L53 282 Z" fill="#5B6C8E" />

        {/* 몸 */}
        <Path
          d="M40 244 Q49 239 59 245 L62 267 Q50 272 39 266 Z"
          fill="#F08E78"
        />
        {/* 배낭 */}
        <Path
          d="M37 246 Q32 246 34 259 L39 264 L43 260 L42 247 Z"
          fill="#E6B95F"
        />
        <Path d="M36 250 L41 251 L41 258 L36 257 Z" fill="#C58A3D" />

        {/* 팔 */}
        <Path d="M57 249 L68 241 L72 245 L62 256 Z" fill="#F2B78C" />
        <Circle cx="71" cy="243" r="3" fill="#F2B78C" />

        {/* 카메라 */}
        <Rect x="66" y="235" width="11" height="8" rx="2" fill="#536B7B" />
        <Circle cx="72" cy="239" r="2.5" fill="#D9F4F7" />

        {/* 얼굴 */}
        <Circle cx="49" cy="235" r="9" fill="#F2B78C" />
        <Path d="M40 233 Q40 223 50 224 Q58 224 59 233 Z" fill="#6E472B" />
        {/* 모자 */}
        <Path d="M37 230 Q49 218 61 230 L59 233 L39 233 Z" fill="#F2CF75" />
        <Path d="M35 232 Q49 229 63 232" stroke="#D29B4D" strokeWidth="3" />
        <Circle cx="52" cy="236" r="1" fill="#6E472B" />
        <Path
          d="M46 241 Q49 244 53 241"
          stroke="#B96E5A"
          strokeWidth="1.2"
          fill="none"
        />
      </G>

      {/* 오른쪽 여행자 - 사원을 감상하는 모습 */}
      <G>
        {/* 다리 */}
        <Path d="M180 266 L178 279 L183 279 L186 266 Z" fill="#F2B78C" />
        <Path d="M189 266 L191 279 L196 279 L195 266 Z" fill="#F2B78C" />
        <Path d="M176 278 L185 278 L185 282 L175 282 Z" fill="#6685A8" />
        <Path d="M190 278 L198 278 L200 282 L190 282 Z" fill="#6685A8" />

        {/* 몸 */}
        <Path
          d="M177 246 Q187 239 196 246 L198 267 Q186 272 175 266 Z"
          fill="#83C8D2"
        />

        {/* 팔 */}
        <Path d="M178 249 L169 260 L173 263 L183 253 Z" fill="#F2B78C" />
        <Path d="M195 249 L203 259 L200 263 L191 254 Z" fill="#F2B78C" />

        {/* 얼굴 */}
        <Circle cx="187" cy="236" r="9" fill="#F2B78C" />
        <Path
          d="M178 235 Q177 225 187 225 Q196 225 197 235 Q191 229 178 235 Z"
          fill="#6E472B"
        />
        <Circle cx="184" cy="237" r="1" fill="#6E472B" />
        <Circle cx="191" cy="237" r="1" fill="#6E472B" />
        <Path
          d="M184 242 Q187 245 191 242"
          stroke="#B96E5A"
          strokeWidth="1.2"
          fill="none"
        />
      </G>
    </G>
  );
}
