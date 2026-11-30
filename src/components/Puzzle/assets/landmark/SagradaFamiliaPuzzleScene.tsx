// import React from "react";
// import Svg, { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

// export function SagradaFamiliaPuzzleScene() {
//   return (
//     <Svg
//       width="100%"
//       height="100%"
//       viewBox="0 0 240 300"
//       preserveAspectRatio="xMidYMid meet"
//     >
//       {/* 하늘 */}
//       <Rect x="0" y="0" width="240" height="300" fill="#4DBCEB" />

//       {/* 상단 구름 */}
//       <G fill="#F5FAF8">
//         <Ellipse cx="30" cy="39" rx="20" ry="7" />
//         <Circle cx="20" cy="34" r="7" />
//         <Circle cx="32" cy="32" r="9" />
//         <Circle cx="44" cy="37" r="7" />

//         <Ellipse cx="202" cy="49" rx="22" ry="7" />
//         <Circle cx="190" cy="43" r="7" />
//         <Circle cx="203" cy="41" r="9" />
//         <Circle cx="216" cy="46" r="7" />
//       </G>

//       {/* 먼 배경 구름 */}
//       <Path
//         d="
//           M0 142
//           C15 128 24 132 34 140
//           C44 122 62 124 73 140
//           C86 124 102 127 112 141
//           C127 124 144 127 154 140
//           C168 125 184 128 194 141
//           C209 125 229 130 240 143
//           L240 205 L0 205 Z
//         "
//         fill="#B9E8E8"
//       />

//       {/* 먼 언덕 */}
//       <Path
//         d="
//           M0 169
//           C35 148 57 151 83 166
//           C113 145 145 151 169 166
//           C198 147 220 155 240 169
//           L240 220 L0 220 Z
//         "
//         fill="#72C7BE"
//       />

//       {/* 먼 숲 */}
//       <G fill="#48B85C">
//         <Circle cx="12" cy="174" r="12" />
//         <Circle cx="27" cy="169" r="13" />
//         <Circle cx="45" cy="177" r="11" />
//         <Circle cx="196" cy="174" r="13" />
//         <Circle cx="214" cy="168" r="14" />
//         <Circle cx="232" cy="177" r="12" />
//       </G>

//       {/* 성당 본당 지붕 뒤쪽 */}
//       <Path d="M35 151 L52 112 L69 151 Z" fill="#E5DEC9" />
//       <Path d="M55 151 L76 105 L97 151 Z" fill="#FAF8ED" />
//       <Path d="M82 151 L102 113 L122 151 Z" fill="#E5DEC9" />

//       {/* 성당 본당 */}
//       <Path
//         d="
//           M27 151
//           L42 135
//           L55 151
//           L72 126
//           L88 151
//           L104 132
//           L121 151
//           L145 151
//           L145 190
//           L27 190 Z
//         "
//         fill="#F0D6B2"
//       />
//       <Path
//         d="
//           M27 151
//           L42 135
//           L55 151
//           L72 126
//           L88 151
//           L104 132
//           L121 151
//           L145 151
//           L145 160
//           L27 160 Z
//         "
//         fill="#FFF4D7"
//       />
//       <Path
//         d="M27 160 L145 160 L145 190 L27 190 Z"
//         fill="#C99E6E"
//         opacity="0.45"
//       />

//       {/* 본당 벽면 장식 */}
//       <G>
//         <Circle cx="47" cy="168" r="7" fill="#6B9BD2" />
//         <Circle cx="47" cy="168" r="4" fill="#E987A0" />
//         <Circle cx="47" cy="168" r="2" fill="#FFF4D7" />

//         <Circle cx="81" cy="168" r="7" fill="#6B9BD2" />
//         <Circle cx="81" cy="168" r="4" fill="#E987A0" />
//         <Circle cx="81" cy="168" r="2" fill="#FFF4D7" />

//         <Circle cx="115" cy="168" r="7" fill="#6B9BD2" />
//         <Circle cx="115" cy="168" r="4" fill="#E987A0" />
//         <Circle cx="115" cy="168" r="2" fill="#FFF4D7" />
//       </G>

//       {/* 본당 아치형 창문 */}
//       <G fill="#5C4033">
//         <Path d="M34 190 L34 179 Q39 169 44 179 L44 190 Z" />
//         <Path d="M64 190 L64 179 Q69 169 74 179 L74 190 Z" />
//         <Path d="M96 190 L96 179 Q101 169 106 179 L106 190 Z" />
//         <Path d="M126 190 L126 179 Q131 169 136 179 L136 190 Z" />
//       </G>

//       <G fill="#82C2E5">
//         <Path d="M36 188 L36 180 Q39 174 42 180 L42 188 Z" />
//         <Path d="M66 188 L66 180 Q69 174 72 180 L72 188 Z" />
//         <Path d="M98 188 L98 180 Q101 174 104 180 L104 188 Z" />
//         <Path d="M128 188 L128 180 Q131 174 134 180 L134 188 Z" />
//       </G>

//       {/* 왼쪽 낮은 첨탑 */}
//       <G>
//         <Path
//           d="M57 145 C57 125 60 105 66 84 C72 105 76 125 76 145 Z"
//           fill="#C99E6E"
//         />
//         <Path
//           d="M57 145 C58 119 62 98 66 84 C68 109 68 129 67 145 Z"
//           fill="#FFF4D7"
//         />
//         <Path d="M62 91 L66 78 L70 91 Z" fill="#A87B4F" />
//         <Path
//           d="M62 145 L62 132 M68 145 L68 132"
//           stroke="#A87B4F"
//           strokeWidth="2"
//         />
//         <G fill="#5C4033">
//           <Circle cx="66" cy="105" r="2" />
//           <Circle cx="66" cy="114" r="2" />
//           <Circle cx="66" cy="123" r="2" />
//         </G>
//       </G>

//       {/* 왼쪽 중앙 첨탑 */}
//       <G>
//         <Path
//           d="M82 145 C82 115 87 84 94 57 C101 84 106 115 106 145 Z"
//           fill="#C99E6E"
//         />
//         <Path
//           d="M82 145 C84 109 89 77 94 57 C97 91 97 120 96 145 Z"
//           fill="#FFF4D7"
//         />
//         <Path d="M89 65 L94 49 L99 65 Z" fill="#A87B4F" />
//         <G fill="#5C4033">
//           <Circle cx="94" cy="79" r="2" />
//           <Circle cx="94" cy="89" r="2" />
//           <Circle cx="94" cy="99" r="2" />
//           <Circle cx="94" cy="109" r="2" />
//           <Circle cx="94" cy="119" r="2" />
//           <Circle cx="94" cy="129" r="2" />
//         </G>
//       </G>

//       {/* 오른쪽 중앙 첨탑 */}
//       <G>
//         <Path
//           d="M132 145 C132 112 137 79 145 51 C153 79 158 112 158 145 Z"
//           fill="#C99E6E"
//         />
//         <Path
//           d="M132 145 C134 109 140 74 145 51 C148 87 149 118 147 145 Z"
//           fill="#FFF4D7"
//         />
//         <Path d="M139 60 L145 43 L151 60 Z" fill="#A87B4F" />
//         <G fill="#5C4033">
//           <Circle cx="145" cy="73" r="2" />
//           <Circle cx="145" cy="84" r="2" />
//           <Circle cx="145" cy="95" r="2" />
//           <Circle cx="145" cy="106" r="2" />
//           <Circle cx="145" cy="117" r="2" />
//           <Circle cx="145" cy="128" r="2" />
//         </G>
//       </G>

//       {/* 오른쪽 바깥 첨탑 */}
//       <G>
//         <Path
//           d="M163 148 C163 123 167 98 173 77 C180 98 184 123 184 148 Z"
//           fill="#C99E6E"
//         />
//         <Path
//           d="M163 148 C165 120 169 91 173 77 C176 106 176 128 175 148 Z"
//           fill="#FFF4D7"
//         />
//         <Path d="M168 84 L173 70 L178 84 Z" fill="#A87B4F" />
//         <G fill="#5C4033">
//           <Circle cx="173" cy="98" r="2" />
//           <Circle cx="173" cy="108" r="2" />
//           <Circle cx="173" cy="118" r="2" />
//           <Circle cx="173" cy="128" r="2" />
//         </G>
//       </G>

//       {/* 중앙 가장 높은 첨탑 */}
//       <G>
//         <Path
//           d="M105 146 C105 101 112 54 120 20 C128 54 135 101 135 146 Z"
//           fill="#C99E6E"
//         />
//         <Path
//           d="M105 146 C108 96 115 44 120 20 C124 65 125 108 123 146 Z"
//           fill="#FFF4D7"
//         />
//         <Path d="M113 29 L120 11 L127 29 Z" fill="#A87B4F" />

//         {/* 첨탑 상단 황금 장식 */}
//         <Path
//           d="M120 4 L120 19"
//           stroke="#D69E2E"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//         <Path
//           d="M113 10 L127 10"
//           stroke="#ECC94B"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//         <Circle cx="120" cy="4" r="3" fill="#ECC94B" />

//         {/* 첨탑 격자 창문 */}
//         <G fill="#5C4033">
//           <Circle cx="120" cy="39" r="2" />
//           <Circle cx="120" cy="49" r="2" />
//           <Circle cx="120" cy="59" r="2" />
//           <Circle cx="120" cy="69" r="2" />
//           <Circle cx="120" cy="79" r="2" />
//           <Circle cx="120" cy="89" r="2" />
//           <Circle cx="120" cy="99" r="2" />
//           <Circle cx="120" cy="109" r="2" />
//           <Circle cx="120" cy="119" r="2" />
//         </G>
//       </G>

//       {/* 첨탑 사이 생명수 사이프러스 장식 */}
//       <G>
//         <Path
//           d="
//             M120 148
//             C113 139 111 130 115 124
//             C109 119 111 111 117 108
//             C113 100 117 94 120 91
//             C123 94 127 100 123 108
//             C129 111 131 119 125 124
//             C129 130 127 139 120 148 Z
//           "
//           fill="#48B85C"
//         />
//         <Path
//           d="M120 145 L120 112"
//           stroke="#2E8B57"
//           strokeWidth="2"
//           strokeLinecap="round"
//         />
//       </G>

//       {/* 성당 하단 공원 숲 */}
//       <G>
//         <Circle cx="14" cy="185" r="19" fill="#2E8B57" />
//         <Circle cx="34" cy="179" r="17" fill="#48B85C" />
//         <Circle cx="54" cy="187" r="17" fill="#76C91B" />
//         <Circle cx="75" cy="184" r="19" fill="#2E8B57" />
//         <Circle cx="95" cy="188" r="17" fill="#48B85C" />
//         <Circle cx="116" cy="185" r="18" fill="#76C91B" />
//         <Circle cx="139" cy="185" r="18" fill="#2E8B57" />
//         <Circle cx="160" cy="181" r="18" fill="#48B85C" />
//         <Circle cx="181" cy="186" r="18" fill="#76C91B" />
//         <Circle cx="204" cy="180" r="19" fill="#2E8B57" />
//         <Circle cx="227" cy="187" r="18" fill="#48B85C" />
//       </G>

//       {/* 나무 하이라이트 */}
//       <G fill="#76C91B">
//         <Circle cx="23" cy="174" r="7" />
//         <Circle cx="61" cy="178" r="7" />
//         <Circle cx="103" cy="179" r="7" />
//         <Circle cx="151" cy="174" r="7" />
//         <Circle cx="191" cy="176" r="7" />
//         <Circle cx="219" cy="179" r="7" />
//       </G>

//       {/* 공원 잔디 */}
//       <Path
//         d="M0 192 Q55 181 105 193 Q164 181 240 193 L240 300 L0 300 Z"
//         fill="#76C91B"
//       />

//       {/* 연못 */}
//       <Path
//         d="
//           M0 207
//           C45 194 82 204 119 205
//           C163 206 200 192 240 204
//           L240 300 L0 300 Z
//         "
//         fill="#3398DC"
//       />

//       {/* 연못 안쪽 수면 */}
//       <Path
//         d="
//           M0 224
//           C48 213 83 222 121 221
//           C166 221 202 211 240 220
//           L240 300 L0 300 Z
//         "
//         fill="#48BDB5"
//         opacity="0.48"
//       />

//       {/* 성당 수면 반사 */}
//       <G opacity="0.35" fill="#82C2E5">
//         <Path d="M111 213 L115 228 L125 228 L129 213 Z" />
//         <Path d="M87 215 L91 235 L98 235 L101 215 Z" />
//         <Path d="M139 215 L143 234 L150 234 L154 215 Z" />
//         <Path d="M61 219 L65 232 L70 232 L74 219 Z" />
//         <Path d="M164 218 L168 231 L174 231 L178 218 Z" />
//       </G>

//       {/* 잔잔한 물결 */}
//       <G
//         stroke="#D9F7F5"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         fill="none"
//         opacity="0.8"
//       >
//         <Path d="M13 235 Q23 231 33 235" />
//         <Path d="M48 249 Q60 245 72 249" />
//         <Path d="M174 239 Q185 235 196 239" />
//         <Path d="M205 258 Q217 254 229 258" />
//         <Path d="M22 278 Q34 274 46 278" />
//         <Path d="M113 267 Q126 263 139 267" />
//         <Path d="M158 286 Q169 282 180 286" />
//       </G>

//       {/* 연못가 산책로 */}
//       <Path
//         d="
//           M0 267
//           Q35 252 66 263
//           Q93 273 116 300
//           L0 300 Z
//         "
//         fill="#F0D6B2"
//       />
//       <Path
//         d="M0 267 Q35 252 66 263"
//         stroke="#FFF4D7"
//         strokeWidth="3"
//         fill="none"
//       />

//       {/* 산책로 옆 잔디 */}
//       <Path d="M0 260 Q25 247 47 255 L34 269 Q15 268 0 276 Z" fill="#48B85C" />

//       {/* 산책로의 작은 꽃 */}
//       <G>
//         <Circle cx="18" cy="260" r="3" fill="#F5FAF8" />
//         <Circle cx="14" cy="260" r="2" fill="#ECC94B" />
//         <Circle cx="36" cy="253" r="3" fill="#E987A0" />
//         <Circle cx="36" cy="253" r="1.5" fill="#ECC94B" />
//       </G>

//       {/* 여행자 커플 - 왼쪽 */}
//       <G>
//         {/* 왼쪽 여행자 다리 */}
//         <Path
//           d="M28 260 L27 273 M36 260 L39 273"
//           stroke="#5C4033"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />

//         {/* 바지 */}
//         <Path d="M25 249 L39 249 L38 262 L26 262 Z" fill="#4F83B8" />

//         {/* 몸통 */}
//         <Path d="M23 232 Q32 226 41 233 L41 251 L24 251 Z" fill="#E987A0" />

//         {/* 배낭 */}
//         <Path
//           d="M20 235 Q17 235 18 242 L20 249 L25 247 L25 236 Z"
//           fill="#A87B4F"
//         />

//         {/* 머리 */}
//         <Circle cx="32" cy="222" r="7" fill="#F2C6A0" />
//         <Path
//           d="M25 222 Q24 213 32 214 Q40 214 39 222 Q35 217 25 222 Z"
//           fill="#5C4033"
//         />

//         {/* 오른쪽 여행자 다리 */}
//         <Path
//           d="M54 260 L52 273 M63 260 L65 273"
//           stroke="#5C4033"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />

//         {/* 바지 */}
//         <Path d="M51 249 L65 249 L64 262 L52 262 Z" fill="#547B9D" />

//         {/* 몸통 */}
//         <Path d="M49 232 Q58 226 67 233 L67 251 L50 251 Z" fill="#F5FAF8" />

//         {/* 배낭 */}
//         <Path
//           d="M66 235 Q70 235 71 242 L69 249 L65 247 L64 237 Z"
//           fill="#48B85C"
//         />

//         {/* 머리 */}
//         <Circle cx="58" cy="222" r="7" fill="#E9B88F" />
//         <Path
//           d="M51 221 Q51 213 58 214 Q65 214 65 221 Q60 217 51 221 Z"
//           fill="#6B4936"
//         />

//         {/* 셀카봉 */}
//         <Path
//           d="M42 235 L49 218"
//           stroke="#5C4033"
//           strokeWidth="2"
//           strokeLinecap="round"
//         />
//         <Rect
//           x="46"
//           y="212"
//           width="7"
//           height="11"
//           rx="2"
//           fill="#34495E"
//           transform="rotate(18 49.5 217.5)"
//         />
//         <Rect
//           x="47.5"
//           y="214"
//           width="4"
//           height="6"
//           rx="1"
//           fill="#82C2E5"
//           transform="rotate(18 49.5 217.5)"
//         />
//       </G>

//       {/* 작은 나룻배 */}
//       <G>
//         <Path
//           d="M142 270 Q169 278 198 269 L190 283 Q166 291 148 281 Z"
//           fill="#A87B4F"
//         />
//         <Path
//           d="M145 271 Q169 277 196 270"
//           stroke="#F0D6B2"
//           strokeWidth="2"
//           fill="none"
//         />
//         <Path
//           d="M150 280 Q169 286 190 279"
//           stroke="#805A3A"
//           strokeWidth="1.5"
//           fill="none"
//         />

//         {/* 배 안 첫 번째 여행자 */}
//         <Circle cx="162" cy="255" r="6" fill="#F2C6A0" />
//         <Path
//           d="M156 255 Q156 248 162 249 Q168 249 168 255 Q163 252 156 255 Z"
//           fill="#5C4033"
//         />
//         <Path
//           d="M155 262 Q162 258 168 262 L171 273 L153 273 Z"
//           fill="#E987A0"
//         />

//         {/* 배 안 두 번째 여행자 */}
//         <Circle cx="181" cy="254" r="6" fill="#E9B88F" />
//         <Path
//           d="M175 254 Q175 247 181 248 Q187 248 187 254 Q181 251 175 254 Z"
//           fill="#6B4936"
//         />
//         <Path
//           d="M174 261 Q181 257 188 261 L191 273 L172 273 Z"
//           fill="#4F83B8"
//         />

//         {/* 배의 작은 노 */}
//         <Path
//           d="M171 263 L181 245"
//           stroke="#805A3A"
//           strokeWidth="2"
//           strokeLinecap="round"
//         />
//         <Ellipse
//           cx="183"
//           cy="243"
//           rx="3"
//           ry="6"
//           fill="#F0D6B2"
//           transform="rotate(30 183 243)"
//         />
//       </G>

//       {/* 배 주변 물결 */}
//       <G stroke="#D9F7F5" strokeWidth="1.5" strokeLinecap="round" fill="none">
//         <Path d="M135 289 Q145 286 155 289" />
//         <Path d="M191 292 Q203 288 215 292" />
//         <Path d="M199 266 Q209 263 219 266" />
//       </G>
//     </Svg>
//   );
// }

import React from "react";
import { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function SagradaFamiliaPuzzleScene() {
  return (
    <>
      {/* 하늘 */}
      <Rect x="0" y="0" width="240" height="300" fill="#4DBCEB" />

      {/* 상단 구름 */}
      <G fill="#F5FAF8">
        <Ellipse cx="30" cy="39" rx="20" ry="7" />
        <Circle cx="20" cy="34" r="7" />
        <Circle cx="32" cy="32" r="9" />
        <Circle cx="44" cy="37" r="7" />

        <Ellipse cx="202" cy="49" rx="22" ry="7" />
        <Circle cx="190" cy="43" r="7" />
        <Circle cx="203" cy="41" r="9" />
        <Circle cx="216" cy="46" r="7" />
      </G>

      {/* 먼 배경 구름 */}
      <Path
        d="
          M0 142
          C15 128 24 132 34 140
          C44 122 62 124 73 140
          C86 124 102 127 112 141
          C127 124 144 127 154 140
          C168 125 184 128 194 141
          C209 125 229 130 240 143
          L240 205 L0 205 Z
        "
        fill="#B9E8E8"
      />

      {/* 먼 언덕 */}
      <Path
        d="
          M0 169
          C35 148 57 151 83 166
          C113 145 145 151 169 166
          C198 147 220 155 240 169
          L240 220 L0 220 Z
        "
        fill="#72C7BE"
      />

      {/* 먼 숲 */}
      <G fill="#48B85C">
        <Circle cx="12" cy="174" r="12" />
        <Circle cx="27" cy="169" r="13" />
        <Circle cx="45" cy="177" r="11" />
        <Circle cx="196" cy="174" r="13" />
        <Circle cx="214" cy="168" r="14" />
        <Circle cx="232" cy="177" r="12" />
      </G>

      {/* 성당 본당 지붕 뒤쪽 */}
      <Path d="M35 151 L52 112 L69 151 Z" fill="#E5DEC9" />
      <Path d="M55 151 L76 105 L97 151 Z" fill="#FAF8ED" />
      <Path d="M82 151 L102 113 L122 151 Z" fill="#E5DEC9" />

      {/* 성당 본당 */}
      <Path
        d="
          M27 151
          L42 135
          L55 151
          L72 126
          L88 151
          L104 132
          L121 151
          L145 151
          L145 190
          L27 190 Z
        "
        fill="#F0D6B2"
      />
      <Path
        d="
          M27 151
          L42 135
          L55 151
          L72 126
          L88 151
          L104 132
          L121 151
          L145 151
          L145 160
          L27 160 Z
        "
        fill="#FFF4D7"
      />
      <Path
        d="M27 160 L145 160 L145 190 L27 190 Z"
        fill="#C99E6E"
        opacity="0.45"
      />

      {/* 본당 벽면 장식 */}
      <G>
        <Circle cx="47" cy="168" r="7" fill="#6B9BD2" />
        <Circle cx="47" cy="168" r="4" fill="#E987A0" />
        <Circle cx="47" cy="168" r="2" fill="#FFF4D7" />

        <Circle cx="81" cy="168" r="7" fill="#6B9BD2" />
        <Circle cx="81" cy="168" r="4" fill="#E987A0" />
        <Circle cx="81" cy="168" r="2" fill="#FFF4D7" />

        <Circle cx="115" cy="168" r="7" fill="#6B9BD2" />
        <Circle cx="115" cy="168" r="4" fill="#E987A0" />
        <Circle cx="115" cy="168" r="2" fill="#FFF4D7" />
      </G>

      {/* 본당 아치형 창문 */}
      <G fill="#5C4033">
        <Path d="M34 190 L34 179 Q39 169 44 179 L44 190 Z" />
        <Path d="M64 190 L64 179 Q69 169 74 179 L74 190 Z" />
        <Path d="M96 190 L96 179 Q101 169 106 179 L106 190 Z" />
        <Path d="M126 190 L126 179 Q131 169 136 179 L136 190 Z" />
      </G>
      <G fill="#82C2E5">
        <Path d="M36 188 L36 180 Q39 174 42 180 L42 188 Z" />
        <Path d="M66 188 L66 180 Q69 174 72 180 L72 188 Z" />
        <Path d="M98 188 L98 180 Q101 174 104 180 L104 188 Z" />
        <Path d="M128 188 L128 180 Q131 174 134 180 L134 188 Z" />
      </G>

      {/* 왼쪽 낮은 첨탑 */}
      <G>
        <Path
          d="M57 145 C57 125 60 105 66 84 C72 105 76 125 76 145 Z"
          fill="#C99E6E"
        />
        <Path
          d="M57 145 C58 119 62 98 66 84 C68 109 68 129 67 145 Z"
          fill="#FFF4D7"
        />
        <Path d="M62 91 L66 78 L70 91 Z" fill="#A87B4F" />
        <Path
          d="M62 145 L62 132 M68 145 L68 132"
          stroke="#A87B4F"
          strokeWidth="2"
        />
        <G fill="#5C4033">
          <Circle cx="66" cy="105" r="2" />
          <Circle cx="66" cy="114" r="2" />
          <Circle cx="66" cy="123" r="2" />
        </G>
      </G>

      {/* 왼쪽 중앙 첨탑 */}
      <G>
        <Path
          d="M82 145 C82 115 87 84 94 57 C101 84 106 115 106 145 Z"
          fill="#C99E6E"
        />
        <Path
          d="M82 145 C84 109 89 77 94 57 C97 91 97 120 96 145 Z"
          fill="#FFF4D7"
        />
        <Path d="M89 65 L94 49 L99 65 Z" fill="#A87B4F" />
        <G fill="#5C4033">
          <Circle cx="94" cy="79" r="2" />
          <Circle cx="94" cy="89" r="2" />
          <Circle cx="94" cy="99" r="2" />
          <Circle cx="94" cy="109" r="2" />
          <Circle cx="94" cy="119" r="2" />
          <Circle cx="94" cy="129" r="2" />
        </G>
      </G>

      {/* 오른쪽 중앙 첨탑 */}
      <G>
        <Path
          d="M132 145 C132 112 137 79 145 51 C153 79 158 112 158 145 Z"
          fill="#C99E6E"
        />
        <Path
          d="M132 145 C134 109 140 74 145 51 C148 87 149 118 147 145 Z"
          fill="#FFF4D7"
        />
        <Path d="M139 60 L145 43 L151 60 Z" fill="#A87B4F" />
        <G fill="#5C4033">
          <Circle cx="145" cy="73" r="2" />
          <Circle cx="145" cy="84" r="2" />
          <Circle cx="145" cy="95" r="2" />
          <Circle cx="145" cy="106" r="2" />
          <Circle cx="145" cy="117" r="2" />
          <Circle cx="145" cy="128" r="2" />
        </G>
      </G>

      {/* 오른쪽 바깥 첨탑 */}
      <G>
        <Path
          d="M163 148 C163 123 167 98 173 77 C180 98 184 123 184 148 Z"
          fill="#C99E6E"
        />
        <Path
          d="M163 148 C165 120 169 91 173 77 C176 106 176 128 175 148 Z"
          fill="#FFF4D7"
        />
        <Path d="M168 84 L173 70 L178 84 Z" fill="#A87B4F" />
        <G fill="#5C4033">
          <Circle cx="173" cy="98" r="2" />
          <Circle cx="173" cy="108" r="2" />
          <Circle cx="173" cy="118" r="2" />
          <Circle cx="173" cy="128" r="2" />
        </G>
      </G>

      {/* 중앙 가장 높은 첨탑 */}
      <G>
        <Path
          d="M105 146 C105 101 112 54 120 20 C128 54 135 101 135 146 Z"
          fill="#C99E6E"
        />
        <Path
          d="M105 146 C108 96 115 44 120 20 C124 65 125 108 123 146 Z"
          fill="#FFF4D7"
        />
        <Path d="M113 29 L120 11 L127 29 Z" fill="#A87B4F" />

        {/* 첨탑 상단 황금 장식 */}
        <Path
          d="M120 4 L120 19"
          stroke="#D69E2E"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Path
          d="M113 10 L127 10"
          stroke="#ECC94B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Circle cx="120" cy="4" r="3" fill="#ECC94B" />

        {/* 첨탑 격자 창문 */}
        <G fill="#5C4033">
          <Circle cx="120" cy="39" r="2" />
          <Circle cx="120" cy="49" r="2" />
          <Circle cx="120" cy="59" r="2" />
          <Circle cx="120" cy="69" r="2" />
          <Circle cx="120" cy="79" r="2" />
          <Circle cx="120" cy="89" r="2" />
          <Circle cx="120" cy="99" r="2" />
          <Circle cx="120" cy="109" r="2" />
          <Circle cx="120" cy="119" r="2" />
        </G>
      </G>

      {/* 첨탑 사이 생명수 사이프러스 장식 */}
      <G>
        <Path
          d="
            M120 148
            C113 139 111 130 115 124
            C109 119 111 111 117 108
            C113 100 117 94 120 91
            C123 94 127 100 123 108
            C129 111 131 119 125 124
            C129 130 127 139 120 148 Z
          "
          fill="#48B85C"
        />
        <Path
          d="M120 145 L120 112"
          stroke="#2E8B57"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </G>

      {/* 성당 하단 공원 숲 */}
      <G>
        <Circle cx="14" cy="185" r="19" fill="#2E8B57" />
        <Circle cx="34" cy="179" r="17" fill="#48B85C" />
        <Circle cx="54" cy="187" r="17" fill="#76C91B" />
        <Circle cx="75" cy="184" r="19" fill="#2E8B57" />
        <Circle cx="95" cy="188" r="17" fill="#48B85C" />
        <Circle cx="116" cy="185" r="18" fill="#76C91B" />
        <Circle cx="139" cy="185" r="18" fill="#2E8B57" />
        <Circle cx="160" cy="181" r="18" fill="#48B85C" />
        <Circle cx="181" cy="186" r="18" fill="#76C91B" />
        <Circle cx="204" cy="180" r="19" fill="#2E8B57" />
        <Circle cx="227" cy="187" r="18" fill="#48B85C" />
      </G>

      {/* 나무 하이라이트 */}
      <G fill="#76C91B">
        <Circle cx="23" cy="174" r="7" />
        <Circle cx="61" cy="178" r="7" />
        <Circle cx="103" cy="179" r="7" />
        <Circle cx="151" cy="174" r="7" />
        <Circle cx="191" cy="176" r="7" />
        <Circle cx="219" cy="179" r="7" />
      </G>

      {/* 공원 잔디 */}
      <Path
        d="M0 192 Q55 181 105 193 Q164 181 240 193 L240 300 L0 300 Z"
        fill="#76C91B"
      />

      {/* 연못 */}
      <Path
        d="
          M0 207
          C45 194 82 204 119 205
          C163 206 200 192 240 204
          L240 300 L0 300 Z
        "
        fill="#3398DC"
      />

      {/* 연못 안쪽 수면 */}
      <Path
        d="
          M0 224
          C48 213 83 222 121 221
          C166 221 202 211 240 220
          L240 300 L0 300 Z
        "
        fill="#48BDB5"
        opacity="0.48"
      />

      {/* 성당 수면 반사 */}
      <G opacity="0.35" fill="#82C2E5">
        <Path d="M111 213 L115 228 L125 228 L129 213 Z" />
        <Path d="M87 215 L91 235 L98 235 L101 215 Z" />
        <Path d="M139 215 L143 234 L150 234 L154 215 Z" />
        <Path d="M61 219 L65 232 L70 232 L74 219 Z" />
        <Path d="M164 218 L168 231 L174 231 L178 218 Z" />
      </G>

      {/* 잔잔한 물결 */}
      <G
        stroke="#D9F7F5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      >
        <Path d="M13 235 Q23 231 33 235" />
        <Path d="M48 249 Q60 245 72 249" />
        <Path d="M174 239 Q185 235 196 239" />
        <Path d="M205 258 Q217 254 229 258" />
        <Path d="M22 278 Q34 274 46 278" />
        <Path d="M113 267 Q126 263 139 267" />
        <Path d="M158 286 Q169 282 180 286" />
      </G>

      {/* 연못가 산책로 */}
      <Path
        d="
          M0 267
          Q35 252 66 263
          Q93 273 116 300
          L0 300 Z
        "
        fill="#F0D6B2"
      />
      <Path
        d="M0 267 Q35 252 66 263"
        stroke="#FFF4D7"
        strokeWidth="3"
        fill="none"
      />

      {/* 산책로 옆 잔디 */}
      <Path d="M0 260 Q25 247 47 255 L34 269 Q15 268 0 276 Z" fill="#48B85C" />

      {/* 산책로의 작은 꽃 */}
      <G>
        <Circle cx="18" cy="260" r="3" fill="#F5FAF8" />
        <Circle cx="14" cy="260" r="2" fill="#ECC94B" />
        <Circle cx="36" cy="253" r="3" fill="#E987A0" />
        <Circle cx="36" cy="253" r="1.5" fill="#ECC94B" />
      </G>

      {/* 여행자 커플 - 왼쪽 */}
      <G>
        {/* 왼쪽 여행자 다리 */}
        <Path
          d="M28 260 L27 273 M36 260 L39 273"
          stroke="#5C4033"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* 바지 */}
        <Path d="M25 249 L39 249 L38 262 L26 262 Z" fill="#4F83B8" />

        {/* 몸통 */}
        <Path d="M23 232 Q32 226 41 233 L41 251 L24 251 Z" fill="#E987A0" />

        {/* 배낭 */}
        <Path
          d="M20 235 Q17 235 18 242 L20 249 L25 247 L25 236 Z"
          fill="#A87B4F"
        />

        {/* 머리 */}
        <Circle cx="32" cy="222" r="7" fill="#F2C6A0" />
        <Path
          d="M25 222 Q24 213 32 214 Q40 214 39 222 Q35 217 25 222 Z"
          fill="#5C4033"
        />

        {/* 오른쪽 여행자 다리 */}
        <Path
          d="M54 260 L52 273 M63 260 L65 273"
          stroke="#5C4033"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* 바지 */}
        <Path d="M51 249 L65 249 L64 262 L52 262 Z" fill="#547B9D" />

        {/* 몸통 */}
        <Path d="M49 232 Q58 226 67 233 L67 251 L50 251 Z" fill="#F5FAF8" />

        {/* 배낭 */}
        <Path
          d="M66 235 Q70 235 71 242 L69 249 L65 247 L64 237 Z"
          fill="#48B85C"
        />

        {/* 머리 */}
        <Circle cx="58" cy="222" r="7" fill="#E9B88F" />
        <Path
          d="M51 221 Q51 213 58 214 Q65 214 65 221 Q60 217 51 221 Z"
          fill="#6B4936"
        />

        {/* 셀카봉 */}
        <Path
          d="M42 235 L49 218"
          stroke="#5C4033"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Rect
          x="46"
          y="212"
          width="7"
          height="11"
          rx="2"
          fill="#34495E"
          transform="rotate(18 49.5 217.5)"
        />
        <Rect
          x="47.5"
          y="214"
          width="4"
          height="6"
          rx="1"
          fill="#82C2E5"
          transform="rotate(18 49.5 217.5)"
        />
      </G>

      {/* 작은 나룻배 */}
      <G>
        <Path
          d="M142 270 Q169 278 198 269 L190 283 Q166 291 148 281 Z"
          fill="#A87B4F"
        />
        <Path
          d="M145 271 Q169 277 196 270"
          stroke="#F0D6B2"
          strokeWidth="2"
          fill="none"
        />
        <Path
          d="M150 280 Q169 286 190 279"
          stroke="#805A3A"
          strokeWidth="1.5"
          fill="none"
        />

        {/* 배 안 첫 번째 여행자 */}
        <Circle cx="162" cy="255" r="6" fill="#F2C6A0" />
        <Path
          d="M156 255 Q156 248 162 249 Q168 249 168 255 Q163 252 156 255 Z"
          fill="#5C4033"
        />
        <Path
          d="M155 262 Q162 258 168 262 L171 273 L153 273 Z"
          fill="#E987A0"
        />

        {/* 배 안 두 번째 여행자 */}
        <Circle cx="181" cy="254" r="6" fill="#E9B88F" />
        <Path
          d="M175 254 Q175 247 181 248 Q187 248 187 254 Q181 251 175 254 Z"
          fill="#6B4936"
        />
        <Path
          d="M174 261 Q181 257 188 261 L191 273 L172 273 Z"
          fill="#4F83B8"
        />

        {/* 배의 작은 노 */}
        <Path
          d="M171 263 L181 245"
          stroke="#805A3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Ellipse
          cx="183"
          cy="243"
          rx="3"
          ry="6"
          fill="#F0D6B2"
          transform="rotate(30 183 243)"
        />
      </G>

      {/* 배 주변 물결 */}
      <G stroke="#D9F7F5" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <Path d="M135 289 Q145 286 155 289" />
        <Path d="M191 292 Q203 288 215 292" />
        <Path d="M199 266 Q209 263 219 266" />
      </G>
    </>
  );
}
