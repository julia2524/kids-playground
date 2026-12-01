import React from "react";
import { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function NiagaraFallsPuzzleScene() {
  return (
    <G transform="translate(0,-20)">
      {/* 하늘 */}
      <Rect x="0" y="0" width="240" height="300" fill="#4DBCEB" />

      {/* 상단 구름 */}
      <G fill="#F5FAF8">
        <Ellipse cx="30" cy="39" rx="20" ry="7" />
        <Circle cx="20" cy="34" r="7" />
        <Circle cx="32" cy="32" r="9" />
        <Circle cx="44" cy="37" r="7" />

        <Ellipse cx="205" cy="47" rx="23" ry="7" />
        <Circle cx="192" cy="41" r="7" />
        <Circle cx="205" cy="39" r="9" />
        <Circle cx="219" cy="44" r="7" />
      </G>

      {/* 배경 뭉게구름 */}
      <Path
        d="
          M0 126
          C13 112 26 114 37 125
          C49 108 67 110 78 125
          C91 108 108 112 119 126
          C133 108 151 112 162 126
          C177 108 195 111 205 125
          C220 111 233 116 240 127
          L240 190 L0 190 Z
        "
        fill="#B9E8E8"
      />

      {/* 무지개 */}
      <G fill="none" opacity="0.45">
        <Path
          d="M38 139 C75 57 165 57 202 139"
          stroke="#E987A0"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <Path
          d="M47 139 C81 69 159 69 193 139"
          stroke="#ECC94B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <Path
          d="M57 139 C87 80 153 80 183 139"
          stroke="#76C91B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <Path
          d="M67 139 C93 91 147 91 173 139"
          stroke="#82C2E5"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </G>

      {/* 먼 숲 언덕 */}
      <Path
        d="
          M0 139
          C28 125 48 133 68 140
          C96 124 126 131 145 141
          C175 123 210 130 240 141
          L240 202 L0 202 Z
        "
        fill="#72C7BE"
      />

      {/* 왼쪽 숲 - 침엽수 */}
      <G>
        <Path d="M0 144 L12 91 L24 144 Z" fill="#2E8B57" />
        <Path d="M7 144 L18 105 L29 144 Z" fill="#48B85C" />
        <Path d="M20 144 L35 88 L50 144 Z" fill="#2E8B57" />
        <Path d="M37 145 L50 101 L63 145 Z" fill="#76C91B" />
        <Path d="M52 145 L66 92 L80 145 Z" fill="#2E8B57" />
        <Path d="M69 146 L81 108 L93 146 Z" fill="#48B85C" />
      </G>

      {/* 오른쪽 숲 - 침엽수 */}
      <G>
        <Path d="M157 144 L170 93 L183 144 Z" fill="#2E8B57" />
        <Path d="M173 145 L188 84 L203 145 Z" fill="#48B85C" />
        <Path d="M191 145 L205 100 L219 145 Z" fill="#2E8B57" />
        <Path d="M207 145 L222 87 L237 145 Z" fill="#76C91B" />
      </G>

      {/* 숲의 나무 그림자 */}
      <G fill="#2E8B57">
        <Circle cx="8" cy="137" r="9" />
        <Circle cx="30" cy="137" r="10" />
        <Circle cx="54" cy="137" r="9" />
        <Circle cx="185" cy="138" r="10" />
        <Circle cx="210" cy="137" r="10" />
        <Circle cx="235" cy="138" r="9" />
      </G>

      {/* 왼쪽 절벽 */}
      <Path
        d="
          M0 139
          L73 139
          L78 154
          L73 174
          L82 190
          L65 213
          L0 228 Z
        "
        fill="#5C6B73"
      />
      <Path
        d="
          M0 145
          L68 145
          L72 158
          L62 177
          L69 194
          L52 211
          L0 222 Z
        "
        fill="#7D8E97"
      />
      <Path d="M0 139 L73 139 L78 151 L0 151 Z" fill="#76C91B" />

      {/* 왼쪽 절벽 바위 음영 */}
      <Path
        d="M0 173 L48 162 L65 180 L43 197 L0 208 Z"
        fill="#3E4C54"
        opacity="0.55"
      />
      <Path d="M0 196 L45 185 L59 201 L36 219 L0 226 Z" fill="#5C6B73" />

      {/* 오른쪽 절벽 */}
      <Path
        d="
          M166 139
          L240 139
          L240 228
          L181 214
          L165 194
          L174 176
          Z
        "
        fill="#5C6B73"
      />
      <Path
        d="
          M174 145
          L240 145
          L240 219
          L192 208
          L177 190
          L183 169
          Z
        "
        fill="#7D8E97"
      />
      <Path d="M166 139 L240 139 L240 151 L171 151 Z" fill="#76C91B" />

      {/* 오른쪽 절벽 바위 음영 */}
      <Path
        d="M181 171 L220 159 L240 170 L240 205 L197 199 L177 188 Z"
        fill="#3E4C54"
        opacity="0.55"
      />
      <Path d="M194 199 L240 188 L240 226 L202 216 L184 208 Z" fill="#5C6B73" />

      {/* 폭포 상단 물길 */}
      <Path
        d="
          M68 133
          C85 127 103 130 120 132
          C140 130 157 127 174 135
          L172 151
          C154 146 140 150 120 149
          C100 150 85 146 68 151 Z
        "
        fill="#64D2DB"
      />

      {/* 폭포 떨어지는 본체 */}
      <Path
        d="
          M70 143
          C82 149 91 151 102 148
          C116 145 126 145 138 149
          C150 152 161 149 173 143
          L166 201
          C154 211 145 207 132 211
          C117 215 104 207 91 211
          L77 204 Z
        "
        fill="#64D2DB"
      />

      {/* 폭포 밝은 면 */}
      <Path
        d="
          M70 143
          C83 149 91 151 102 148
          C111 146 116 147 122 148
          L114 207
          C103 209 94 207 80 204
          L77 180 Z
        "
        fill="#7CE8E6"
      />

      {/* 폭포 오른쪽 그림자 */}
      <Path
        d="
          M138 149
          C151 152 161 149 173 143
          L166 201
          C154 211 145 207 132 211
          L136 177 Z
        "
        fill="#4DBCEB"
        opacity="0.75"
      />

      {/* 폭포 상단 흰 물살 */}
      <Path
        d="
          M69 141
          C86 147 98 146 111 143
          C128 140 145 147 174 141
        "
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      {/* 폭포 세로 물줄기 */}
      <G stroke="#FFFFFF" strokeLinecap="round" fill="none" opacity="0.75">
        <Path d="M83 151 Q86 170 82 193" strokeWidth="3" />
        <Path d="M94 153 Q98 176 95 201" strokeWidth="2.5" />
        <Path d="M105 151 Q108 177 105 205" strokeWidth="3" />
        <Path d="M117 151 Q119 178 117 204" strokeWidth="2" />
        <Path d="M129 152 Q132 176 129 205" strokeWidth="3" />
        <Path d="M141 153 Q145 176 141 202" strokeWidth="2.5" />
        <Path d="M153 151 Q156 173 153 199" strokeWidth="3" />
        <Path d="M164 148 Q166 169 162 193" strokeWidth="2" />
      </G>

      {/* 폭포의 작은 물줄기 */}
      <G fill="#FFFFFF" opacity="0.7">
        <Ellipse cx="88" cy="171" rx="2" ry="7" />
        <Ellipse cx="101" cy="184" rx="2" ry="9" />
        <Ellipse cx="121" cy="170" rx="2" ry="8" />
        <Ellipse cx="135" cy="187" rx="2" ry="7" />
        <Ellipse cx="150" cy="173" rx="2" ry="8" />
      </G>

      {/* 절벽 가장자리 잔디 */}
      <G fill="#76C91B">
        <Path d="M0 139 Q14 132 28 139 L27 146 L0 147 Z" />
        <Path d="M28 139 Q42 132 58 139 L59 146 L28 146 Z" />
        <Path d="M180 139 Q196 132 210 139 L210 146 L180 146 Z" />
        <Path d="M207 139 Q224 132 240 140 L240 147 L207 146 Z" />
      </G>

      {/* 폭포 아래 물보라 */}
      <G fill="#FFFFFF" opacity="0.95">
        <Circle cx="76" cy="201" r="9" />
        <Circle cx="87" cy="207" r="11" />
        <Circle cx="99" cy="204" r="8" />
        <Circle cx="111" cy="211" r="12" />
        <Circle cx="124" cy="205" r="10" />
        <Circle cx="137" cy="210" r="12" />
        <Circle cx="150" cy="203" r="10" />
        <Circle cx="162" cy="207" r="11" />
        <Circle cx="174" cy="199" r="8" />
      </G>

      {/* 물보라 연청색 그림자 */}
      <G fill="#D9F7F5" opacity="0.9">
        <Circle cx="81" cy="213" r="7" />
        <Circle cx="96" cy="214" r="6" />
        <Circle cx="117" cy="218" r="7" />
        <Circle cx="141" cy="216" r="7" />
        <Circle cx="159" cy="215" r="6" />
      </G>

      {/* 폭포 주변 작은 물방울 */}
      <G fill="#FFFFFF">
        <Circle cx="64" cy="193" r="3" />
        <Circle cx="69" cy="185" r="2" />
        <Circle cx="176" cy="186" r="3" />
        <Circle cx="183" cy="195" r="2.5" />
        <Circle cx="91" cy="194" r="2" />
        <Circle cx="151" cy="193" r="2" />
      </G>

      {/* 강물 */}
      <Path
        d="
          M0 216
          C40 210 67 217 94 218
          C128 219 160 211 190 215
          C210 217 227 213 240 216
          L240 300 L0 300 Z
        "
        fill="#3398DC"
      />

      {/* 강물 안쪽 색상 */}
      <Path
        d="
          M0 237
          C38 228 71 236 105 237
          C145 238 179 229 240 237
          L240 300 L0 300 Z
        "
        fill="#48BDB5"
        opacity="0.55"
      />

      {/* 강물 물결 */}
      <G
        stroke="#B9F0E9"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      >
        <Path d="M14 229 Q25 225 36 229" />
        <Path d="M53 245 Q66 241 79 245" />
        <Path d="M98 232 Q110 228 122 232" />
        <Path d="M182 232 Q194 228 206 232" />
        <Path d="M213 251 Q224 247 235 251" />
        <Path d="M18 279 Q31 275 44 279" />
        <Path d="M83 267 Q96 263 109 267" />
        <Path d="M143 286 Q155 282 167 286" />
        <Path d="M192 273 Q204 269 216 273" />
      </G>

      {/* 왼쪽 전경 바위 언덕 */}
      <Path
        d="
          M0 231
          L29 225
          L48 235
          L66 250
          L79 300
          L0 300 Z
        "
        fill="#5C6B73"
      />

      {/* 바위 밝은 면 */}
      <Path d="M0 239 L27 229 L47 239 L59 257 L0 269 Z" fill="#7D8E97" />

      {/* 바위 어두운 면 */}
      <Path
        d="M0 268 L46 250 L66 273 L79 300 L0 300 Z"
        fill="#3E4C54"
        opacity="0.65"
      />

      {/* 언덕 위 잔디 */}
      <Path
        d="M0 230 Q19 219 36 228 Q49 232 60 248 L47 252 Q25 240 0 246 Z"
        fill="#76C91B"
      />

      {/* 잔디 작은 덤불 */}
      <G fill="#48B85C">
        <Circle cx="9" cy="231" r="7" />
        <Circle cx="22" cy="226" r="8" />
        <Circle cx="36" cy="232" r="7" />
      </G>

      {/* 전경 관광 유람선 - 흰색 선체 */}
      <G>
        <Path
          d="
            M117 256
            Q166 263 220 253
            L211 274
            Q169 285 128 273 Z
          "
          fill="#F5FAF8"
        />

        {/* 선체 하단 그림자 */}
        <Path
          d="M128 270 Q169 280 214 265 L211 274 Q169 285 128 273 Z"
          fill="#B9D8E2"
        />

        {/* 선체 앞쪽 */}
        <Path d="M211 260 L224 253 L220 265 L211 274 Z" fill="#E5F0F2" />

        {/* 갑판 */}
        <Path d="M128 255 L137 238 L198 238 L216 255 Z" fill="#FFFFFF" />

        {/* 아래층 창문 */}
        <G fill="#6B9BD2">
          <Rect x="137" y="251" width="10" height="8" rx="2" />
          <Rect x="151" y="252" width="10" height="8" rx="2" />
          <Rect x="165" y="252" width="10" height="8" rx="2" />
          <Rect x="179" y="251" width="10" height="8" rx="2" />
          <Rect x="193" y="250" width="10" height="8" rx="2" />
        </G>

        {/* 갑판 상부 */}
        <Path d="M145 238 L150 226 L191 226 L201 238 Z" fill="#F5FAF8" />

        {/* 파란 난간 */}
        <Path
          d="M128 255 L137 238 L198 238 L216 255"
          stroke="#4F83B8"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        <Path
          d="M139 238 L139 231 M151 238 L151 231 M164 238 L164 231 M177 238 L177 231 M190 238 L190 231 M202 242 L202 248"
          stroke="#4F83B8"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <Path
          d="M139 231 L190 231 L198 238"
          stroke="#4F83B8"
          strokeWidth="2"
          fill="none"
        />

        {/* 선박 지붕 */}
        <Path d="M149 226 Q171 217 192 226 Z" fill="#4F83B8" />

        {/* 선박 굴뚝 */}
        <Rect x="179" y="216" width="7" height="11" rx="2" fill="#5C6B73" />
        <Path d="M177 216 L188 216" stroke="#3E4C54" strokeWidth="2" />
      </G>

      {/* 유람선 여행자 1 - 노란 우비 */}
      <G>
        <Circle cx="148" cy="218" r="5.5" fill="#F2C6A0" />
        <Path
          d="M142 218 Q142 211 148 212 Q154 212 154 218 Q148 215 142 218 Z"
          fill="#5C4033"
        />
        <Path
          d="M140 226 Q148 222 156 226 L158 239 L138 239 Z"
          fill="#ECC94B"
        />
        <Path
          d="M143 228 L143 236 M153 228 L153 236"
          stroke="#D69E2E"
          strokeWidth="1.5"
        />
      </G>

      {/* 유람선 여행자 2 - 파란 우비 */}
      <G>
        <Circle cx="166" cy="216" r="5.5" fill="#E9B88F" />
        <Path
          d="M160 216 Q160 209 166 210 Q172 210 172 216 Q166 213 160 216 Z"
          fill="#6B4936"
        />
        <Path
          d="M158 224 Q166 220 174 224 L176 238 L156 238 Z"
          fill="#4F83B8"
        />
        <Path d="M166 225 L166 237" stroke="#D9F7F5" strokeWidth="1.5" />
      </G>

      {/* 유람선 여행자 3 - 노란 우비 */}
      <G>
        <Circle cx="185" cy="218" r="5.5" fill="#F2C6A0" />
        <Path
          d="M179 218 Q179 211 185 212 Q191 212 191 218 Q185 215 179 218 Z"
          fill="#5C4033"
        />
        <Path
          d="M177 226 Q185 222 193 226 L195 239 L175 239 Z"
          fill="#ECC94B"
        />
      </G>

      {/* 여행자 스마트폰 */}
      <G>
        <Path
          d="M190 227 L198 217"
          stroke="#5C4033"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Rect
          x="195"
          y="210"
          width="6"
          height="10"
          rx="1.5"
          fill="#34495E"
          transform="rotate(28 198 215)"
        />
        <Rect
          x="196.5"
          y="212"
          width="3"
          height="5"
          rx="0.5"
          fill="#82C2E5"
          transform="rotate(28 198 215)"
        />
      </G>

      {/* 유람선 주변 물보라 */}
      <G fill="#FFFFFF" opacity="0.8">
        <Circle cx="116" cy="270" r="3" />
        <Circle cx="122" cy="277" r="2" />
        <Circle cx="220" cy="271" r="3" />
        <Circle cx="226" cy="278" r="2" />
      </G>

      {/* 유람선 주변 물결 */}
      <G stroke="#D9F7F5" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <Path d="M112 284 Q123 280 134 284" />
        <Path d="M211 286 Q222 282 233 286" />
        <Path d="M145 293 Q157 289 169 293" />
      </G>
    </G>
  );
}
