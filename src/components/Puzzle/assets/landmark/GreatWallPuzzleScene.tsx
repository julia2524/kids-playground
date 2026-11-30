import React from "react";

import { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function GreatWallPuzzleScene() {
  return (
    <>
      {/* Sky */}
      <Rect width="240" height="300" fill="#4DBCEB" />

      {/* Soft clouds */}
      <G fill="#F5FAF8">
        <Ellipse cx="34" cy="35" rx="23" ry="7" />
        <Circle cx="23" cy="32" r="8" />
        <Circle cx="36" cy="28" r="10" />
        <Circle cx="48" cy="34" r="7" />

        <Ellipse cx="198" cy="49" rx="25" ry="7" />
        <Circle cx="187" cy="45" r="8" />
        <Circle cx="201" cy="41" r="10" />
        <Circle cx="214" cy="47" r="7" />
      </G>

      {/* Cloudy horizon */}
      <G fill="#B9E8E8">
        <Circle cx="12" cy="119" r="20" />
        <Circle cx="37" cy="108" r="28" />
        <Circle cx="66" cy="119" r="22" />

        <Circle cx="174" cy="116" r="23" />
        <Circle cx="202" cy="105" r="29" />
        <Circle cx="231" cy="119" r="23" />
        <Rect x="0" y="119" width="240" height="26" />
      </G>

      {/* Distant mountain range */}
      <Path
        d="
          M0 147
          Q22 124 43 140
          Q64 111 91 137
          Q114 116 137 139
          Q162 113 184 137
          Q212 116 240 143
          L240 203 L0 203 Z
        "
        fill="#72C7BE"
      />

      <Path
        d="
          M0 159
          Q28 136 52 154
          Q78 129 103 151
          Q130 128 153 151
          Q179 128 203 150
          Q224 137 240 151
          L240 210 L0 210 Z
        "
        fill="#48B85C"
      />

      {/* Distant mountain highlights */}
      <Path
        d="
          M0 163
          Q26 143 49 160
          Q74 139 99 159
          Q124 139 148 159
          Q173 139 198 158
          Q220 144 240 160
        "
        stroke="#91D69A"
        strokeWidth="3"
        fill="none"
      />

      {/* Rolling green hills */}
      <Path
        d="
          M0 183
          Q32 157 65 180
          Q97 157 129 180
          Q166 151 198 179
          Q220 164 240 181
          L240 300 L0 300 Z
        "
        fill="#76C91B"
      />

      <Path
        d="
          M0 211
          Q35 184 68 207
          Q104 183 139 207
          Q177 182 208 205
          Q225 194 240 204
          L240 300 L0 300 Z
        "
        fill="#8BD83F"
      />

      <Path
        d="
          M0 258
          Q47 228 87 252
          Q130 227 166 251
          Q207 226 240 247
          L240 300 L0 300 Z
        "
        fill="#5FA812"
      />

      {/* Distant pine trees */}
      <G>
        <Path d="M7 176 L13 151 L19 176 Z" fill="#278E3B" />
        <Path d="M10 165 L13 154 L16 165 Z" fill="#69C94B" />
        <Rect x="12" y="175" width="2" height="7" fill="#95633F" />

        <Path d="M42 168 L49 139 L56 168 Z" fill="#2E8B57" />
        <Path d="M46 156 L49 143 L52 156 Z" fill="#69C94B" />

        <Path d="M87 173 L93 148 L99 173 Z" fill="#278E3B" />
        <Path d="M90 162 L93 151 L96 162 Z" fill="#69C94B" />

        <Path d="M181 169 L188 138 L195 169 Z" fill="#278E3B" />
        <Path d="M185 155 L188 143 L191 155 Z" fill="#69C94B" />

        <Path d="M222 177 L229 148 L236 177 Z" fill="#2E8B57" />
        <Path d="M226 164 L229 152 L232 164 Z" fill="#69C94B" />
      </G>

      {/* Additional hill trees */}
      <G>
        <Path d="M5 225 L13 193 L21 225 Z" fill="#278E3B" />
        <Path d="M9 211 L13 197 L17 211 Z" fill="#69C94B" />
        <Rect x="11.5" y="224" width="3" height="8" fill="#95633F" />

        <Path d="M67 216 L74 188 L81 216 Z" fill="#2E8B57" />
        <Path d="M71 203 L74 192 L77 203 Z" fill="#69C94B" />

        <Path d="M159 211 L167 180 L175 211 Z" fill="#278E3B" />
        <Path d="M163 197 L167 184 L171 197 Z" fill="#69C94B" />

        <Path d="M218 235 L226 203 L234 235 Z" fill="#278E3B" />
        <Path d="M222 220 L226 207 L230 220 Z" fill="#69C94B" />
      </G>

      {/* Far wall shadow - winding S curve */}
      <Path
        d="
          M-8 119
          Q28 103 57 123
          Q86 145 115 133
          Q145 120 166 144
          Q185 164 168 183
          Q150 201 119 202
          Q81 204 61 230
          Q44 250 13 257
          L5 246
          Q35 237 50 218
          Q74 190 116 188
          Q145 186 155 171
          Q167 155 150 143
          Q129 126 113 144
          Q79 161 48 139
          Q20 120 -8 134 Z
        "
        fill="#A87B4F"
      />

      {/* Great Wall lower stone side */}
      <Path
        d="
          M-8 111
          Q28 95 57 115
          Q86 137 115 125
          Q145 112 166 136
          Q185 156 168 175
          Q150 193 119 194
          Q81 196 61 222
          Q44 242 13 249
          L5 238
          Q35 229 50 210
          Q74 182 116 180
          Q145 178 155 163
          Q167 147 150 135
          Q129 118 113 136
          Q79 153 48 131
          Q20 112 -8 126 Z
        "
        fill="#C99E6E"
      />

      {/* Wall upper walkway */}
      <Path
        d="
          M-8 104
          Q28 88 57 108
          Q86 130 115 118
          Q145 105 166 129
          Q185 149 168 168
          Q150 186 119 187
          Q81 189 61 215
          Q44 235 13 242
          L5 231
          Q35 222 50 203
          Q74 175 116 173
          Q145 171 155 156
          Q167 140 150 128
          Q129 111 113 129
          Q79 146 48 124
          Q20 105 -8 119 Z
        "
        fill="#F0D6B2"
      />

      {/* Walkway bright center */}
      <Path
        d="
          M-8 104
          Q28 88 57 108
          Q86 130 115 118
          Q145 105 166 129
          Q185 149 168 168
          Q150 186 119 187
          Q81 189 61 215
          Q44 235 13 242
          L10 235
          Q39 226 55 207
          Q78 181 117 180
          Q148 178 161 161
          Q174 146 158 133
          Q138 115 114 126
          Q80 140 51 119
          Q21 99 -8 112 Z
        "
        fill="#FFF4D7"
      />

      {/* Wall outer shadow edge */}
      <Path
        d="
          M-8 104
          Q28 88 57 108
          Q86 130 115 118
          Q145 105 166 129
          Q185 149 168 168
          Q150 186 119 187
          Q81 189 61 215
          Q44 235 13 242
        "
        stroke="#A87B4F"
        strokeWidth="2"
        fill="none"
      />

      {/* Stone walkway seams */}
      <G stroke="#D6B78E" strokeWidth="1" opacity={0.8} fill="none">
        <Path d="M10 103 Q31 96 51 106" />
        <Path d="M66 112 Q86 128 105 124" />
        <Path d="M120 116 Q142 109 158 127" />
        <Path d="M173 141 Q179 155 165 168" />
        <Path d="M145 179 Q125 185 104 188" />
        <Path d="M91 195 Q70 203 58 219" />
        <Path d="M47 231 Q29 241 13 245" />
      </G>

      {/* Battlements along the wall */}
      <G fill="#F0D6B2">
        <Rect x="3" y="99" width="7" height="8" />
        <Rect x="17" y="95" width="7" height="8" />
        <Rect x="31" y="97" width="7" height="8" />
        <Rect x="45" y="103" width="7" height="8" />

        <Rect x="62" y="112" width="7" height="8" />
        <Rect x="76" y="120" width="7" height="8" />
        <Rect x="90" y="124" width="7" height="8" />

        <Rect x="108" y="117" width="7" height="8" />
        <Rect x="123" y="111" width="7" height="8" />
        <Rect x="138" y="114" width="7" height="8" />

        <Rect x="156" y="128" width="7" height="8" />
        <Rect x="169" y="140" width="7" height="8" />

        <Rect x="163" y="162" width="7" height="8" />
        <Rect x="149" y="174" width="7" height="8" />

        <Rect x="130" y="180" width="7" height="8" />
        <Rect x="113" y="182" width="7" height="8" />

        <Rect x="91" y="190" width="7" height="8" />
        <Rect x="75" y="202" width="7" height="8" />
        <Rect x="59" y="216" width="7" height="8" />

        <Rect x="43" y="231" width="7" height="8" />
        <Rect x="26" y="239" width="7" height="8" />
        <Rect x="10" y="243" width="7" height="8" />
      </G>

      {/* Battlement top highlights */}
      <G fill="#FFF9E8">
        <Rect x="3" y="99" width="7" height="2" />
        <Rect x="17" y="95" width="7" height="2" />
        <Rect x="31" y="97" width="7" height="2" />
        <Rect x="45" y="103" width="7" height="2" />

        <Rect x="62" y="112" width="7" height="2" />
        <Rect x="76" y="120" width="7" height="2" />
        <Rect x="90" y="124" width="7" height="2" />

        <Rect x="108" y="117" width="7" height="2" />
        <Rect x="123" y="111" width="7" height="2" />
        <Rect x="138" y="114" width="7" height="2" />

        <Rect x="156" y="128" width="7" height="2" />
        <Rect x="169" y="140" width="7" height="2" />

        <Rect x="163" y="162" width="7" height="2" />
        <Rect x="149" y="174" width="7" height="2" />
      </G>

      {/* Far left watchtower */}
      <G>
        <Path d="M19 91 L19 74 L38 74 L38 91 Z" fill="#A87B4F" />
        <Path d="M17 75 L28 67 L40 75 Z" fill="#8C6040" />
        <Path d="M19 74 L38 74 L38 78 L19 78 Z" fill="#F0D6B2" />
        <Rect x="22" y="79" width="3" height="7" fill="#5C4033" />
        <Rect x="31" y="79" width="3" height="7" fill="#5C4033" />
        <Path d="M16 90 L41 90 L41 94 L16 94 Z" fill="#C99E6E" />
      </G>

      {/* Right distant watchtower */}
      <G>
        <Path d="M127 103 L127 84 L148 84 L148 103 Z" fill="#A87B4F" />
        <Path d="M124 85 L137 75 L151 85 Z" fill="#8C6040" />
        <Path d="M127 84 L148 84 L148 88 L127 88 Z" fill="#F0D6B2" />
        <Rect x="131" y="90" width="4" height="8" fill="#5C4033" />
        <Rect x="140" y="90" width="4" height="8" fill="#5C4033" />
        <Path d="M124 102 L151 102 L151 106 L124 106 Z" fill="#C99E6E" />
      </G>

      {/* Middle watchtower - shadow */}
      <G>
        <Path d="M145 147 L145 117 L180 117 L180 147 Z" fill="#A87B4F" />
        <Path d="M141 119 L162 104 L184 119 Z" fill="#8C6040" />
        <Path d="M145 117 L180 117 L180 122 L145 122 Z" fill="#FFF4D7" />

        <Path
          d="M152 147 L152 132 Q152 125 162 125 Q172 125 172 132 L172 147 Z"
          fill="#5C4033"
        />
        <Path
          d="M156 147 L156 133 Q156 129 162 129 Q168 129 168 133 L168 147 Z"
          fill="#2D3748"
        />

        <Rect x="148" y="125" width="4" height="9" fill="#5C4033" />
        <Rect x="174" y="125" width="4" height="9" fill="#5C4033" />

        <Path d="M140 145 L184 145 L184 151 L140 151 Z" fill="#C99E6E" />
        <Path d="M144 119 L180 119" stroke="#F9E6C5" strokeWidth="1.5" />
      </G>

      {/* Main foreground watchtower */}
      <G>
        {/* Tower shadow */}
        <Path d="M18 235 L18 193 L66 193 L66 235 Z" fill="#A87B4F" />

        {/* Main tower body */}
        <Path d="M14 230 L14 190 L62 190 L62 230 Z" fill="#C99E6E" />

        {/* Side wall */}
        <Path d="M53 190 L62 190 L62 230 L53 230 Z" fill="#A87B4F" />

        {/* Roof */}
        <Path
          d="M8 192 L38 171 L69 192 L64 197 L38 180 L13 197 Z"
          fill="#8C6040"
        />
        <Path
          d="M11 191 L38 173 L65 191 L62 193 L38 178 L14 193 Z"
          fill="#A87B4F"
        />

        {/* Roof edge */}
        <Path d="M8 192 L69 192 L66 198 L11 198 Z" fill="#F0D6B2" />

        {/* Upper floor */}
        <Rect x="17" y="198" width="42" height="13" fill="#F0D6B2" />
        <Rect x="17" y="198" width="42" height="3" fill="#FFF4D7" />

        {/* Upper windows */}
        <G fill="#5C4033">
          <Rect x="23" y="202" width="5" height="7" rx="1" />
          <Rect x="34" y="202" width="5" height="7" rx="1" />
          <Rect x="45" y="202" width="5" height="7" rx="1" />
        </G>

        {/* Lower wall */}
        <Path d="M17 211 L59 211 L59 231 L17 231 Z" fill="#D6B58A" />

        {/* Main arched entrance */}
        <Path
          d="M29 231 L29 220 Q29 210 38 210 Q47 210 47 220 L47 231 Z"
          fill="#5C4033"
        />
        <Path
          d="M33 231 L33 220 Q33 215 38 215 Q43 215 43 220 L43 231 Z"
          fill="#2D3748"
        />

        {/* Side windows */}
        <Rect x="20" y="216" width="4" height="8" fill="#5C4033" />
        <Rect x="52" y="216" width="4" height="8" fill="#5C4033" />

        {/* Stone details */}
        <G stroke="#B58C60" strokeWidth="1" fill="none">
          <Line x1="17" y1="212" x2="59" y2="212" />
          <Line x1="17" y1="225" x2="29" y2="225" />
          <Line x1="47" y1="225" x2="59" y2="225" />
          <Line x1="25" y1="198" x2="25" y2="211" />
          <Line x1="50" y1="198" x2="50" y2="211" />
        </G>

        {/* Tower battlements */}
        <G fill="#F0D6B2">
          <Rect x="15" y="186" width="8" height="7" />
          <Rect x="29" y="186" width="8" height="7" />
          <Rect x="43" y="186" width="8" height="7" />
          <Rect x="57" y="186" width="8" height="7" />
        </G>
      </G>

      {/* Main tower connecting stone path */}
      <Path
        d="M62 218 Q78 218 89 231 Q99 243 111 245 L106 255 Q91 251 81 238 Q72 228 62 229 Z"
        fill="#C99E6E"
      />
      <Path
        d="M62 215 Q78 215 89 228 Q99 240 111 242 L108 249 Q92 246 83 234 Q73 223 62 225 Z"
        fill="#FFF4D7"
      />

      {/* Main tower connecting path stones */}
      <G stroke="#D6B78E" strokeWidth="1" fill="none">
        <Path d="M70 220 L67 228" />
        <Path d="M81 227 L76 235" />
        <Path d="M91 237 L86 243" />
        <Path d="M102 244 L98 251" />
      </G>

      {/* Small travelers walking on the wall */}
      <G>
        {/* Traveler 1 shadow */}
        <Ellipse
          cx="117"
          cy="151"
          rx="5"
          ry="1.5"
          fill="#8C6040"
          opacity={0.3}
        />

        {/* Legs */}
        <Path d="M115 143 L114 149 L116 149 L118 143 Z" fill="#F3C7A0" />
        <Path d="M119 143 L120 149 L122 149 L121 143 Z" fill="#F3C7A0" />
        <Path d="M113 148 L117 148 L117 150 L113 150 Z" fill="#344B6A" />
        <Path d="M119 148 L123 148 L123 150 L119 150 Z" fill="#344B6A" />

        {/* Body */}
        <Path
          d="M114 135 Q118 133 122 136 L122 144 L114 144 Z"
          fill="#F2A65A"
        />
        <Circle cx="118" cy="131" r="3.5" fill="#F3C7A0" />
        <Path
          d="M115 131 Q115 127 118 127 Q122 127 122 132 L120 130 L116 130 Z"
          fill="#65452F"
        />

        {/* Backpack */}
        <Rect x="122" y="136" width="3" height="6" rx="1" fill="#4D7C9D" />
      </G>

      {/* Second tiny traveler */}
      <G>
        <Ellipse
          cx="132"
          cy="155"
          rx="4"
          ry="1.2"
          fill="#8C6040"
          opacity={0.3}
        />
        <Path d="M130 147 L129 153 L131 153 L132 147 Z" fill="#E8B58D" />
        <Path d="M134 147 L135 153 L137 153 L136 147 Z" fill="#E8B58D" />
        <Path d="M129 152 L132 152 L132 154 L128 154 Z" fill="#D66B79" />
        <Path d="M134 152 L137 152 L137 154 L134 154 Z" fill="#D66B79" />
        <Path
          d="M129 140 Q133 138 136 141 L136 148 L129 148 Z"
          fill="#6B9BD2"
        />
        <Circle cx="133" cy="136" r="3" fill="#E8B58D" />
        <Path
          d="M130 136 Q130 132 133 133 Q136 133 136 137 L134 135 L131 135 Z"
          fill="#4B3528"
        />
      </G>

      {/* Foreground selfie couple near the main tower */}
      <G>
        {/* Ground shadows */}
        <Ellipse cx="81" cy="284" rx="17" ry="3" fill="#398B3D" opacity={0.3} />
        <Ellipse
          cx="110"
          cy="286"
          rx="15"
          ry="3"
          fill="#398B3D"
          opacity={0.3}
        />

        {/* Person 1 legs */}
        <Path d="M75 265 L73 279 L77 279 L80 266 Z" fill="#F3C7A0" />
        <Path d="M83 265 L85 279 L89 279 L87 264 Z" fill="#F3C7A0" />
        <Path d="M72 278 L78 278 L78 282 L71 282 Z" fill="#344B6A" />
        <Path d="M84 278 L90 278 L91 282 L84 282 Z" fill="#344B6A" />

        {/* Person 1 backpack */}
        <Path d="M68 245 Q65 247 67 260 L72 260 L74 247 Z" fill="#4D7C9D" />

        {/* Person 1 body */}
        <Path
          d="M73 245 Q81 240 88 246 L89 265 Q81 269 73 264 Z"
          fill="#6B9BD2"
        />

        {/* Person 1 head */}
        <Circle cx="81" cy="237" r="7" fill="#F3C7A0" />
        <Path
          d="M74 237 Q74 229 81 230 Q88 230 88 238 L85 235 L76 235 Z"
          fill="#65452F"
        />

        {/* Raised selfie arm */}
        <Path
          d="M87 249 Q94 242 97 232"
          stroke="#F3C7A0"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Phone */}
        <Rect
          x="94"
          y="226"
          width="6"
          height="10"
          rx="1.5"
          fill="#344B6A"
          transform="rotate(12 97 231)"
        />
        <Circle cx="97" cy="228" r="1" fill="#A8D7E5" />

        {/* Person 2 legs */}
        <Path d="M105 266 L103 280 L107 280 L110 266 Z" fill="#E8B58D" />
        <Path d="M113 266 L115 280 L119 280 L117 265 Z" fill="#E8B58D" />
        <Path d="M102 279 L108 279 L108 283 L101 283 Z" fill="#D66B79" />
        <Path d="M114 279 L120 279 L120 283 L114 283 Z" fill="#D66B79" />

        {/* Person 2 body */}
        <Path
          d="M103 247 Q111 242 118 248 L119 266 Q111 270 103 265 Z"
          fill="#F2A65A"
        />

        {/* Person 2 head */}
        <Circle cx="111" cy="239" r="7" fill="#E8B58D" />
        <Path
          d="M104 239 Q104 231 111 232 Q118 232 118 240 L115 237 L106 237 Z"
          fill="#4B3528"
        />

        {/* Person 2 arm */}
        <Path
          d="M104 250 L96 239"
          stroke="#E8B58D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Small shoulder bag */}
        <Path d="M116 250 L123 252 L122 264 L115 262 Z" fill="#D69E2E" />
        <Path
          d="M116 250 Q117 245 121 250"
          stroke="#B77B24"
          strokeWidth="1.2"
          fill="none"
        />
      </G>

      {/* Small grass and flowers */}
      <G>
        <Circle cx="14" cy="265" r="2" fill="#FFE7A3" />
        <Circle cx="19" cy="269" r="1.5" fill="#F7C0B7" />

        <Circle cx="145" cy="258" r="2" fill="#FFFFFF" />
        <Circle cx="150" cy="262" r="1.5" fill="#FFE7A3" />

        <Circle cx="207" cy="241" r="2" fill="#F7C0B7" />
        <Circle cx="212" cy="245" r="1.5" fill="#FFFFFF" />

        <Circle cx="190" cy="278" r="2" fill="#FFE7A3" />
        <Circle cx="195" cy="281" r="1.5" fill="#F7C0B7" />
      </G>

      {/* Grass blades */}
      <G stroke="#4EAD35" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <Path d="M30 273 L27 267" />
        <Path d="M30 273 L33 267" />
        <Path d="M173 269 L170 263" />
        <Path d="M173 269 L177 263" />
        <Path d="M228 266 L225 260" />
        <Path d="M228 266 L231 260" />
      </G>

      {/* Sparkles */}
      <G fill="#FFF3B0">
        <Path d="M87 57 L89 63 L95 65 L89 67 L87 73 L85 67 L79 65 L85 63 Z" />
        <Path d="M205 88 L207 93 L212 95 L207 97 L205 102 L203 97 L198 95 L203 93 Z" />
      </G>
    </>
  );
}
