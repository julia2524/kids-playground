import React from "react";
import { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function SaintBasilPuzzleScene() {
  return (
    <>
      {/* =====================================================
          1. SKY & CLOUDS
      ===================================================== */}

      <Rect x="0" y="0" width="240" height="300" fill="#4DBCEB" />

      {/* Background cloudy horizon */}
      <Path
        d="
          M0 145
          C12 132 24 137 32 126
          C43 111 60 119 67 132
          C78 119 94 123 102 137
          C116 121 132 126 140 139
          C153 121 169 124 178 138
          C190 122 208 127 216 140
          C226 132 235 136 240 143
          L240 195 L0 195 Z
        "
        fill="#B9E8E8"
      />

      {/* White clouds */}
      <G fill="#F5FAF8">
        <Ellipse cx="32" cy="37" rx="19" ry="8" />
        <Circle cx="22" cy="32" r="8" />
        <Circle cx="34" cy="29" r="11" />
        <Circle cx="45" cy="34" r="7" />

        <Ellipse cx="194" cy="47" rx="22" ry="8" />
        <Circle cx="183" cy="42" r="8" />
        <Circle cx="197" cy="38" r="11" />
        <Circle cx="209" cy="44" r="7" />
      </G>

      {/* =====================================================
          2. DISTANT LANDSCAPE
      ===================================================== */}

      <Path
        d="
          M0 158
          C24 147 38 153 57 148
          C78 143 94 153 111 148
          C133 141 151 150 168 146
          C191 140 215 151 240 145
          L240 205 L0 205 Z
        "
        fill="#9BD9D3"
      />

      {/* =====================================================
          3. RED SQUARE GROUND
      ===================================================== */}

      <Path d="M0 190 L240 190 L240 300 L0 300 Z" fill="#E5A99C" />

      {/* Plaza center walkway */}
      <Path d="M87 190 L153 190 L224 300 L16 300 Z" fill="#F2CFC7" />

      {/* Perspective paving lines */}
      <G stroke="#C98679" strokeWidth="1.3" opacity={0.45} fill="none">
        <Path d="M120 190 L0 300" />
        <Path d="M120 190 L60 300" />
        <Path d="M120 190 L120 300" />
        <Path d="M120 190 L180 300" />
        <Path d="M120 190 L240 300" />

        <Line x1="0" y1="220" x2="240" y2="220" />
        <Line x1="0" y1="248" x2="240" y2="248" />
        <Line x1="0" y1="276" x2="240" y2="276" />
      </G>

      {/* =====================================================
          4. CATHEDRAL MAIN BODY
      ===================================================== */}

      {/* Main lower cathedral structure */}
      <Path
        d="
          M48 119
          L192 119
          L198 188
          L42 188 Z
        "
        fill="#D9534F"
      />

      {/* Side wall shadows */}
      <Path d="M42 132 L55 125 L55 188 L42 188 Z" fill="#B53B38" />
      <Path d="M185 125 L198 132 L198 188 L185 188 Z" fill="#B53B38" />

      {/* Main wall decorative horizontal bands */}
      <Path d="M48 139 L192 139 L192 144 L48 144 Z" fill="#E98563" />
      <Path d="M44 177 L196 177 L196 183 L44 183 Z" fill="#B53B38" />

      {/* Main building arched windows */}
      <G>
        {[60, 83, 106, 129, 152, 175].map((x, index) => (
          <G key={`window-${index}`}>
            <Path
              d={`
                M${x} 164
                L${x} 151
                C${x} 143 ${x + 12} 143 ${x + 12} 151
                L${x + 12} 164 Z
              `}
              fill="#FAF8ED"
            />
            <Path
              d={`
                M${x + 2} 162
                L${x + 2} 151
                C${x + 2} 147 ${x + 10} 147 ${x + 10} 151
                L${x + 10} 162 Z
              `}
              fill="#4A3528"
            />
            <Line
              x1={x + 6}
              y1="149"
              x2={x + 6}
              y2="162"
              stroke="#D7C8AA"
              strokeWidth="1"
            />
          </G>
        ))}
      </G>

      {/* Decorative white arches */}
      <G fill="none" stroke="#FAF8ED" strokeWidth="2.5">
        <Path d="M54 135 Q60 124 66 135" />
        <Path d="M77 135 Q83 124 89 135" />
        <Path d="M100 135 Q106 124 112 135" />
        <Path d="M123 135 Q129 124 135 135" />
        <Path d="M146 135 Q152 124 158 135" />
        <Path d="M169 135 Q175 124 181 135" />
      </G>

      {/* Main entrance */}
      <Path
        d="
          M105 188
          L105 169
          C105 151 135 151 135 169
          L135 188 Z
        "
        fill="#F7E7C5"
      />
      <Path
        d="
          M110 188
          L110 170
          C110 157 130 157 130 170
          L130 188 Z
        "
        fill="#573B32"
      />
      <Circle cx="126" cy="176" r="1.5" fill="#ECC94B" />

      {/* =====================================================
          5. LEFT LARGE GREEN & YELLOW DOME
      ===================================================== */}

      {/* Dome tower */}
      <Path d="M49 122 L49 91 L81 91 L81 122 Z" fill="#D9534F" />

      <Path d="M52 103 L78 103 L78 108 L52 108 Z" fill="#FAF8ED" />

      {/* Green onion dome */}
      <Path
        d="
          M47 91
          C42 83 48 75 53 68
          C56 63 58 55 65 51
          C72 55 74 63 77 68
          C82 75 88 83 83 91
          C76 97 54 97 47 91 Z
        "
        fill="#48B85C"
      />

      {/* Yellow diagonal bands */}
      <G stroke="#F4CF72" strokeWidth="5" strokeLinecap="round">
        <Path d="M51 83 L71 60" />
        <Path d="M57 91 L80 66" />
        <Path d="M48 75 L65 56" />
      </G>

      <Path
        d="M47 91 Q65 99 83 91"
        fill="none"
        stroke="#329B50"
        strokeWidth="2"
      />

      {/* Golden finial */}
      <Path d="M65 52 L65 44" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="65" cy="43" r="2.5" fill="#ECC94B" />

      {/* =====================================================
          6. LEFT FRONT BLUE & WHITE DOME
      ===================================================== */}

      <Path d="M70 133 L70 112 L99 112 L99 133 Z" fill="#D9534F" />

      <Path
        d="
          M68 112
          C63 105 68 97 73 91
          C77 85 80 78 85 76
          C91 80 93 87 97 93
          C102 100 105 106 100 112
          C93 118 76 118 68 112 Z
        "
        fill="#4DBCEB"
      />

      {/* White vertical stripes */}
      <G stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round">
        <Path d="M76 108 Q73 100 80 91" />
        <Path d="M85 112 Q81 99 86 82" />
        <Path d="M94 108 Q99 99 91 89" />
      </G>

      <Path
        d="M68 112 Q84 121 100 112"
        fill="none"
        stroke="#328FBC"
        strokeWidth="2"
      />

      <Path d="M85 77 L85 70" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="85" cy="69" r="2" fill="#ECC94B" />

      {/* =====================================================
          7. CENTRAL TALL TENT TOWER
      ===================================================== */}

      {/* Tower base */}
      <Path
        d="
          M101 121
          L101 70
          L139 70
          L139 121 Z
        "
        fill="#E94E3D"
      />

      {/* Tower side shadow */}
      <Path d="M132 70 L139 70 L139 121 L132 121 Z" fill="#C93829" />

      {/* White decorative kokoshnik arches */}
      <G fill="none" stroke="#FFFFFF" strokeWidth="3">
        <Path d="M104 91 Q110 80 116 91" />
        <Path d="M114 91 Q120 80 126 91" />
        <Path d="M124 91 Q130 80 136 91" />
      </G>

      {/* Tower white band */}
      <Path d="M101 96 L139 96 L139 102 L101 102 Z" fill="#FFFFFF" />

      {/* Red tent roof */}
      <Path
        d="
          M98 71
          L120 28
          L142 71 Z
        "
        fill="#E94E3D"
      />

      {/* Roof side shade */}
      <Path d="M120 28 L142 71 L120 71 Z" fill="#C93829" opacity={0.65} />

      {/* Roof decorative white zigzag */}
      <Path
        d="
          M106 61
          L111 55
          L116 61
          L120 55
          L125 61
          L130 55
          L135 61
        "
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Golden top dome */}
      <Path
        d="
          M113 28
          C113 20 116 17 120 15
          C124 17 127 20 127 28
          Z
        "
        fill="#ECC94B"
      />
      <Path d="M120 15 L120 7" stroke="#ECC94B" strokeWidth="2.5" />
      <Path d="M116 10 L124 10" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="120" cy="6" r="2" fill="#ECC94B" />

      {/* =====================================================
          8. RIGHT LARGE RED & GREEN DOME
      ===================================================== */}

      <Path d="M143 122 L143 91 L175 91 L175 122 Z" fill="#D9534F" />

      <Path
        d="
          M140 91
          C136 83 141 75 147 68
          C151 62 153 54 159 51
          C166 54 168 62 172 68
          C178 76 183 84 178 91
          C169 98 149 98 140 91 Z
        "
        fill="#E94E3D"
      />

      {/* Emerald geometric panels */}
      <Path
        d="
          M159 51
          C166 54 168 62 172 68
          L159 76 Z
        "
        fill="#3CAEA3"
      />
      <Path
        d="
          M140 91
          C136 83 141 75 147 68
          L159 76 L159 96
          C151 96 144 94 140 91 Z
        "
        fill="#3CAEA3"
      />
      <Path
        d="M159 76 L172 68 C178 76 183 84 178 91 L159 96 Z"
        fill="#48B85C"
      />

      <Path d="M159 51 L159 96" stroke="#F4CF72" strokeWidth="2" />
      <Path
        d="M140 91 Q159 100 178 91"
        fill="none"
        stroke="#F4CF72"
        strokeWidth="2"
      />

      <Path d="M159 51 L159 44" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="159" cy="42" r="2" fill="#ECC94B" />

      {/* =====================================================
          9. RIGHT FRONT SMALL YELLOW & MINT DOME
      ===================================================== */}

      <Path d="M169 135 L169 115 L194 115 L194 135 Z" fill="#D9534F" />

      <Path
        d="
          M166 115
          C162 108 167 101 172 96
          C176 91 178 84 182 82
          C188 85 190 92 193 98
          C198 105 201 110 196 115
          C188 121 174 121 166 115 Z
        "
        fill="#ECC94B"
      />

      {/* Mint grid decoration */}
      <G stroke="#72C7BE" strokeWidth="3" strokeLinecap="round">
        <Path d="M173 111 L181 89" />
        <Path d="M182 116 L183 85" />
        <Path d="M191 111 L187 91" />
        <Path d="M169 105 Q183 110 196 105" />
      </G>

      <Path d="M182 82 L182 76" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="182" cy="74" r="2" fill="#ECC94B" />

      {/* =====================================================
          10. LOWER LEFT PINK & BLUE DOME
      ===================================================== */}

      <Path d="M31 148 L31 130 L55 130 L55 148 Z" fill="#D9534F" />

      <Path
        d="
          M28 130
          C24 124 28 118 33 113
          C37 108 39 102 43 100
          C49 103 51 109 54 115
          C59 122 61 126 56 130
          C48 136 36 136 28 130 Z
        "
        fill="#E987A0"
      />

      <Path
        d="
          M43 100
          C49 103 51 109 54 115
          C59 122 61 126 56 130
          L43 133 Z
        "
        fill="#4DBCEB"
      />

      <Path d="M43 100 L43 95" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="43" cy="93" r="2" fill="#ECC94B" />

      {/* =====================================================
          11. TINY DECORATIVE DOMES & TOWER DETAILS
      ===================================================== */}

      {/* Small side tower */}
      <Path d="M187 153 L187 135 L207 135 L207 153 Z" fill="#E98563" />
      <Path
        d="
          M185 135
          C182 129 187 123 192 119
          C195 115 197 111 197 111
          C202 116 207 124 209 130
          C210 134 206 138 200 139
          Z
        "
        fill="#48B85C"
      />
      <Path d="M197 111 L197 106" stroke="#ECC94B" strokeWidth="2" />
      <Circle cx="197" cy="104" r="2" fill="#ECC94B" />

      {/* =====================================================
          12. CATHEDRAL BASE / STEPS
      ===================================================== */}

      <Path d="M38 186 L202 186 L207 193 L33 193 Z" fill="#B53B38" />
      <Path d="M32 193 L208 193 L212 198 L28 198 Z" fill="#F2CFC7" />
      <Path d="M28 198 L212 198 L216 202 L24 202 Z" fill="#D9534F" />

      {/* =====================================================
          13. TREES ON PLAZA SIDES
      ===================================================== */}

      {/* Left tree */}
      <G>
        <Ellipse
          cx="15"
          cy="213"
          rx="13"
          ry="4"
          fill="#B87970"
          opacity={0.25}
        />
        <Path d="M13 210 L13 193 L18 193 L18 210 Z" fill="#9C6845" />
        <Circle cx="15" cy="188" r="12" fill="#48B85C" />
        <Circle cx="8" cy="193" r="7" fill="#76C91B" />
        <Circle cx="21" cy="194" r="7" fill="#5FA812" />
      </G>

      {/* Right tree */}
      <G>
        <Ellipse
          cx="226"
          cy="214"
          rx="13"
          ry="4"
          fill="#B87970"
          opacity={0.25}
        />
        <Path d="M224 211 L224 194 L229 194 L229 211 Z" fill="#9C6845" />
        <Circle cx="226" cy="188" r="12" fill="#48B85C" />
        <Circle cx="218" cy="194" r="7" fill="#76C91B" />
        <Circle cx="233" cy="194" r="7" fill="#5FA812" />
      </G>

      {/* =====================================================
          14. TOURIST COUPLE - LEFT
      ===================================================== */}

      {/* Ground shadows */}
      <Ellipse cx="65" cy="282" rx="18" ry="4" fill="#A66E67" opacity={0.2} />
      <Ellipse cx="96" cy="282" rx="17" ry="4" fill="#A66E67" opacity={0.2} />

      {/* Tourist 1 backpack */}
      <Rect x="48" y="238" width="11" height="22" rx="4" fill="#48B85C" />

      {/* Tourist 1 body */}
      <Path d="M54 246 Q65 239 75 246 L78 270 L51 270 Z" fill="#72C7BE" />

      {/* Tourist 1 neck */}
      <Rect x="61" y="231" width="7" height="9" rx="2" fill="#F1BE91" />

      {/* Tourist 1 head */}
      <Circle cx="64" cy="226" r="10" fill="#F1BE91" />

      {/* Hair */}
      <Path
        d="
          M54 226
          C53 216 61 212 68 216
          C74 218 76 225 72 230
          L70 223
          C65 226 59 224 55 231 Z
        "
        fill="#70452F"
      />

      {/* Tourist 1 legs */}
      <Path d="M55 269 L54 280 L61 280 L64 270 Z" fill="#4D718D" />
      <Path d="M67 270 L70 280 L77 280 L74 269 Z" fill="#4D718D" />
      <Path d="M52 280 L62 280 L62 284 L51 284 Z" fill="#F5FAF8" />
      <Path d="M69 280 L79 280 L80 284 L69 284 Z" fill="#F5FAF8" />

      {/* Raised arm holding phone */}
      <Path
        d="M73 248 Q81 237 82 222"
        fill="none"
        stroke="#F1BE91"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Rect
        x="78"
        y="213"
        width="8"
        height="13"
        rx="2"
        fill="#374B5A"
        transform="rotate(8 82 219)"
      />
      <Rect
        x="80"
        y="215"
        width="4"
        height="8"
        rx="1"
        fill="#8DD8EA"
        transform="rotate(8 82 219)"
      />

      {/* =====================================================
          15. TOURIST 2 - RIGHT OF COUPLE
      ===================================================== */}

      {/* Backpack */}
      <Rect x="91" y="241" width="11" height="21" rx="4" fill="#E987A0" />

      {/* Body */}
      <Path d="M94 247 Q105 240 114 247 L116 270 L91 270 Z" fill="#F4CF72" />

      {/* Neck */}
      <Rect x="99" y="232" width="7" height="9" rx="2" fill="#E9B184" />

      {/* Head */}
      <Circle cx="102" cy="226" r="10" fill="#E9B184" />

      {/* Hair */}
      <Path
        d="
          M92 226
          C91 216 99 212 106 216
          C112 219 114 227 109 232
          L108 223
          C103 226 98 224 93 231 Z
        "
        fill="#49372E"
      />

      {/* Legs */}
      <Path d="M96 269 L95 280 L102 280 L105 270 Z" fill="#4D718D" />
      <Path d="M107 270 L110 280 L117 280 L114 269 Z" fill="#4D718D" />
      <Path d="M93 280 L103 280 L103 284 L92 284 Z" fill="#F5FAF8" />
      <Path d="M109 280 L119 280 L120 284 L109 284 Z" fill="#F5FAF8" />

      {/* Pointing arm */}
      <Path
        d="M111 249 Q120 238 124 226"
        fill="none"
        stroke="#E9B184"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Path
        d="M124 226 L128 221"
        fill="none"
        stroke="#E9B184"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* =====================================================
          16. SMALL TOURIST ON RIGHT
      ===================================================== */}

      <Ellipse
        cx="181"
        cy="282"
        rx="15"
        ry="3.5"
        fill="#A66E67"
        opacity={0.2}
      />

      {/* Backpack */}
      <Rect x="166" y="246" width="10" height="19" rx="4" fill="#48B85C" />

      {/* Body */}
      <Path d="M170 250 Q180 243 190 250 L192 270 L168 270 Z" fill="#E987A0" />

      {/* Neck */}
      <Rect x="178" y="236" width="6" height="8" rx="2" fill="#F1BE91" />

      {/* Head */}
      <Circle cx="181" cy="230" r="9" fill="#F1BE91" />

      {/* Hair */}
      <Path
        d="
          M172 230
          C170 221 178 216 185 220
          C190 223 192 229 188 235
          L186 226
          C182 230 177 228 173 234 Z
        "
        fill="#70452F"
      />

      {/* Legs */}
      <Path d="M173 269 L172 280 L178 280 L181 270 Z" fill="#4D718D" />
      <Path d="M183 270 L186 280 L192 280 L190 269 Z" fill="#4D718D" />
      <Path d="M170 280 L180 280 L180 284 L169 284 Z" fill="#F5FAF8" />
      <Path d="M185 280 L195 280 L196 284 L185 284 Z" fill="#F5FAF8" />

      {/* =====================================================
          17. FINAL DECORATIVE DETAILS
      ===================================================== */}

      {/* Tiny plaza flowers */}
      <G>
        <Circle cx="29" cy="265" r="2" fill="#F4CF72" />
        <Circle cx="34" cy="268" r="1.5" fill="#FFFFFF" />
        <Circle cx="210" cy="261" r="2" fill="#E987A0" />
        <Circle cx="215" cy="265" r="1.5" fill="#FFFFFF" />
      </G>

      {/* Small paving highlights */}
      <G stroke="#F8E1D8" strokeWidth="1.5" strokeLinecap="round" opacity={0.8}>
        <Path d="M18 232 L35 232" />
        <Path d="M201 239 L218 239" />
        <Path d="M133 258 L148 258" />
      </G>
    </>
  );
}
