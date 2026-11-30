// import React from "react";
// import Svg, { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

// export function TokyoTowerPuzzleScene() {
//   return (
//     <Svg
//       width="100%"
//       height="100%"
//       viewBox="0 0 240 300"
//       preserveAspectRatio="xMidYMid meet"
//     >
//       {/* Sky */}
//       <Rect width="240" height="300" fill="#4DBCEB" />

//       {/* Soft clouds */}
//       <G fill="#F5FAF8">
//         <Ellipse cx="35" cy="45" rx="25" ry="7" />
//         <Circle cx="24" cy="42" r="7" />
//         <Circle cx="37" cy="39" r="9" />
//         <Circle cx="49" cy="44" r="7" />

//         <Ellipse cx="190" cy="26" rx="24" ry="6" />
//         <Circle cx="180" cy="23" r="6" />
//         <Circle cx="193" cy="20" r="8" />
//         <Circle cx="205" cy="25" r="6" />
//       </G>

//       {/* Diagonal soft cloud band */}
//       <Path
//         d="M0 82 Q65 65 118 83 Q177 105 240 75 L240 120 Q174 142 112 112 Q53 88 0 111 Z"
//         fill="#D8F3FA"
//         opacity={0.75}
//       />
//       <Path
//         d="M0 104 Q65 87 119 104 Q178 124 240 96 L240 130 Q175 150 112 130 Q50 111 0 132 Z"
//         fill="#B9E8E8"
//         opacity={0.55}
//       />

//       {/* Distant Tokyo skyline */}
//       <G>
//         <Rect x="0" y="137" width="18" height="35" fill="#B8C7E8" />
//         <Rect x="19" y="127" width="13" height="45" fill="#F2E5A8" />
//         <Rect x="34" y="143" width="21" height="29" fill="#95C9C3" />
//         <Rect x="57" y="132" width="14" height="40" fill="#B8C7E8" />
//         <Rect x="73" y="145" width="19" height="27" fill="#F2E5A8" />
//         <Rect x="95" y="134" width="15" height="38" fill="#95C9C3" />
//         <Rect x="112" y="143" width="18" height="29" fill="#B8C7E8" />
//         <Rect x="133" y="130" width="13" height="42" fill="#F2E5A8" />
//         <Rect x="148" y="142" width="17" height="30" fill="#95C9C3" />
//         <Rect x="168" y="134" width="14" height="38" fill="#B8C7E8" />
//         <Rect x="185" y="144" width="20" height="28" fill="#F2E5A8" />
//         <Rect x="208" y="132" width="15" height="40" fill="#95C9C3" />
//         <Rect x="225" y="142" width="15" height="30" fill="#B8C7E8" />

//         <G fill="#EAF4F2" opacity={0.7}>
//           <Rect x="4" y="143" width="3" height="5" />
//           <Rect x="23" y="134" width="3" height="5" />
//           <Rect x="61" y="139" width="3" height="5" />
//           <Rect x="99" y="141" width="3" height="5" />
//           <Rect x="137" y="137" width="3" height="5" />
//           <Rect x="172" y="141" width="3" height="5" />
//           <Rect x="212" y="139" width="3" height="5" />
//         </G>
//       </G>

//       {/* Distant green tree line */}
//       <Path
//         d="M0 164 Q20 151 39 163 Q58 148 76 162 Q98 151 117 164 Q141 150 159 163 Q181 149 200 162 Q222 150 240 163 L240 190 L0 190 Z"
//         fill="#48B85C"
//       />
//       <Path
//         d="M0 174 Q28 159 50 174 Q78 157 101 174 Q125 159 148 173 Q174 157 197 173 Q222 160 240 172 L240 194 L0 194 Z"
//         fill="#2E8B57"
//       />

//       {/* Tokyo Tower - rear antenna */}
//       <G>
//         <Path d="M160 13 L162 13 L162 35 L160 35 Z" fill="#E94E3D" />
//         <Path d="M160 13 L161 3 L162 13 Z" fill="#FFFFFF" />
//         <Circle cx="161" cy="3" r="1.5" fill="#E94E3D" />
//       </G>

//       {/* Main tower silhouette */}
//       <Path
//         d="M160 29
//            L155 68
//            L146 104
//            L132 158
//            L121 180
//            L199 180
//            L188 158
//            L176 104
//            L167 68
//            Z"
//         fill="#C93829"
//       />

//       {/* Main orange body */}
//       <Path
//         d="M160 29
//            L156 68
//            L148 104
//            L135 158
//            L126 177
//            L160 177
//            Z"
//         fill="#E94E3D"
//       />

//       {/* White tower bands */}
//       <Path d="M155 68 L167 68 L169 78 L154 78 Z" fill="#FFFFFF" />
//       <Path d="M148 104 L176 104 L179 115 L145 115 Z" fill="#FFFFFF" />
//       <Path d="M135 153 L188 153 L192 164 L130 164 Z" fill="#FFFFFF" />

//       {/* Orange shadow strips */}
//       <Path d="M162 29 L167 68 L164 68 Z" fill="#C93829" />
//       <Path d="M168 78 L176 104 L171 104 Z" fill="#C93829" />
//       <Path d="M179 115 L188 153 L182 153 Z" fill="#C93829" />

//       {/* Special observatory deck */}
//       <Path d="M151 78 L171 78 L178 88 L144 88 Z" fill="#E94E3D" />
//       <Rect x="148" y="82" width="26" height="7" rx="1" fill="#FFFFFF" />
//       <Rect x="150" y="83" width="22" height="4" fill="#2C3E50" />
//       <G stroke="#8DA9B8" strokeWidth="1">
//         <Line x1="155" y1="83" x2="155" y2="87" />
//         <Line x1="161" y1="83" x2="161" y2="87" />
//         <Line x1="167" y1="83" x2="167" y2="87" />
//       </G>

//       {/* Main observatory deck */}
//       <Path d="M139 115 L183 115 L193 129 L129 129 Z" fill="#E94E3D" />
//       <Path d="M133 120 L190 120 L193 128 L130 128 Z" fill="#FFFFFF" />
//       <Rect x="138" y="121" width="46" height="5" rx="1" fill="#2C3E50" />
//       <G stroke="#9AAEBA" strokeWidth="1">
//         <Line x1="145" y1="121" x2="145" y2="126" />
//         <Line x1="153" y1="121" x2="153" y2="126" />
//         <Line x1="161" y1="121" x2="161" y2="126" />
//         <Line x1="169" y1="121" x2="169" y2="126" />
//         <Line x1="177" y1="121" x2="177" y2="126" />
//       </G>

//       {/* Tower outer white side highlights */}
//       <Path
//         d="M160 30 L155 68 L146 104 L132 158 L126 177 L134 177 L149 104 L158 68 Z"
//         fill="#FFFFFF"
//         opacity={0.85}
//       />
//       <Path
//         d="M162 30 L167 68 L176 104 L188 158 L199 180 L192 180 L181 158 L169 104 L163 68 Z"
//         fill="#C93829"
//         opacity={0.75}
//       />

//       {/* Steel lattice - diagonal cross braces */}
//       <G stroke="#B82E20" strokeWidth="1.5" fill="none" strokeLinecap="round">
//         <Line x1="156" y1="69" x2="166" y2="78" />
//         <Line x1="166" y1="69" x2="155" y2="78" />

//         <Line x1="153" y1="89" x2="173" y2="103" />
//         <Line x1="172" y1="89" x2="151" y2="103" />

//         <Line x1="147" y1="106" x2="178" y2="115" />
//         <Line x1="177" y1="106" x2="146" y2="115" />

//         <Line x1="142" y1="130" x2="184" y2="153" />
//         <Line x1="181" y1="130" x2="138" y2="153" />

//         <Line x1="136" y1="154" x2="191" y2="177" />
//         <Line x1="188" y1="154" x2="131" y2="177" />
//       </G>

//       {/* White lattice highlights */}
//       <G stroke="#FFFFFF" strokeWidth="1" opacity={0.75} fill="none">
//         <Line x1="157" y1="89" x2="168" y2="103" />
//         <Line x1="169" y1="89" x2="154" y2="103" />
//         <Line x1="148" y1="130" x2="176" y2="153" />
//         <Line x1="176" y1="130" x2="145" y2="153" />
//       </G>

//       {/* Tower vertical supports */}
//       <G stroke="#C93829" strokeWidth="2.2" fill="none">
//         <Path d="M160 29 L160 177" />
//         <Path d="M162 29 L197 179" />
//         <Path d="M160 29 L123 179" />
//       </G>

//       {/* Base arch */}
//       <Path
//         d="M124 177
//            Q160 139 197 177
//            L197 184
//            L124 184 Z"
//         fill="#E94E3D"
//       />
//       <Path
//         d="M137 181
//            Q160 154 184 181
//            L184 185
//            L137 185 Z"
//         fill="#2E8B57"
//       />
//       <Path
//         d="M137 181 Q160 154 184 181"
//         stroke="#FFFFFF"
//         strokeWidth="2"
//         fill="none"
//       />

//       {/* Tower base legs */}
//       <Path d="M124 177 L136 177 L131 193 L116 193 Z" fill="#E94E3D" />
//       <Path d="M184 177 L197 177 L207 193 L190 193 Z" fill="#C93829" />
//       <Path d="M124 181 L132 181 L128 190 L120 190 Z" fill="#FFFFFF" />
//       <Path d="M191 181 L197 181 L202 190 L195 190 Z" fill="#FFFFFF" />

//       {/* Park lawn */}
//       <Path
//         d="M0 190 Q38 178 78 190 Q119 179 155 191 Q201 178 240 190 L240 300 L0 300 Z"
//         fill="#76C91B"
//       />
//       <Path
//         d="M0 207 Q42 191 82 205 Q126 192 164 207 Q205 193 240 207 L240 300 L0 300 Z"
//         fill="#8BD83F"
//       />

//       {/* Deep green bushes */}
//       <G fill="#2E8B57">
//         <Circle cx="8" cy="196" r="13" />
//         <Circle cx="25" cy="191" r="11" />
//         <Circle cx="43" cy="198" r="12" />
//         <Circle cx="216" cy="197" r="12" />
//         <Circle cx="232" cy="191" r="13" />
//       </G>

//       {/* Rounded park trees */}
//       <G>
//         <Path d="M14 203 L20 173 L26 203 Z" fill="#278E3B" />
//         <Path d="M17 190 L20 178 L23 190 Z" fill="#69C94B" />
//         <Rect x="18.5" y="202" width="3" height="8" fill="#95633F" />

//         <Path d="M215 204 L223 169 L231 204 Z" fill="#278E3B" />
//         <Path d="M219 189 L223 176 L227 189 Z" fill="#69C94B" />
//         <Rect x="221.5" y="203" width="3" height="8" fill="#95633F" />
//       </G>

//       {/* Picnic couple - left foreground */}
//       <G>
//         <Ellipse cx="40" cy="278" rx="25" ry="5" fill="#398B3D" opacity={0.2} />

//         {/* Picnic blanket */}
//         <Path d="M12 268 Q38 260 65 270 L62 285 L15 285 Z" fill="#F7C0B7" />
//         <Path
//           d="M12 275 Q38 268 64 277"
//           stroke="#FFFFFF"
//           strokeWidth="1.5"
//           fill="none"
//         />

//         {/* Person 1 legs */}
//         <Path d="M29 260 L23 271 L28 273 L37 263 Z" fill="#344B6A" />
//         <Path d="M39 261 L44 271 L49 270 L44 258 Z" fill="#344B6A" />

//         {/* Person 1 body */}
//         <Path
//           d="M29 247 Q39 241 47 248 L48 263 Q37 267 28 260 Z"
//           fill="#6B9BD2"
//         />
//         <Circle cx="38" cy="238" r="7" fill="#F3C7A0" />
//         <Path
//           d="M31 238 Q31 230 38 231 Q45 231 45 239 L42 236 L33 236 Z"
//           fill="#65452F"
//         />
//         <Path
//           d="M44 250 L53 244 L55 247 L47 256 Z"
//           stroke="#F3C7A0"
//           strokeWidth="3"
//           fill="none"
//         />

//         {/* Person 2 legs */}
//         <Path d="M53 260 L50 272 L55 273 L59 261 Z" fill="#42536B" />
//         <Path d="M61 260 L65 271 L70 270 L67 258 Z" fill="#42536B" />

//         {/* Person 2 body */}
//         <Path
//           d="M51 247 Q60 243 67 249 L68 262 Q60 267 51 261 Z"
//           fill="#F2A65A"
//         />
//         <Circle cx="59" cy="239" r="7" fill="#E8B58D" />
//         <Path
//           d="M52 239 Q52 231 59 232 Q66 232 66 240 L63 237 L54 237 Z"
//           fill="#4B3528"
//         />
//         <Path
//           d="M67 251 L73 244"
//           stroke="#E8B58D"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//         <Rect x="72" y="239" width="5" height="7" rx="1" fill="#344B6A" />
//       </G>

//       {/* Middle walking couple */}
//       <G>
//         <Ellipse
//           cx="116"
//           cy="271"
//           rx="19"
//           ry="4"
//           fill="#398B3D"
//           opacity={0.2}
//         />

//         {/* Person 1 */}
//         <Path d="M107 246 L105 263 L109 263 L112 248 Z" fill="#F3C7A0" />
//         <Path d="M114 246 L117 262 L121 262 L118 246 Z" fill="#F3C7A0" />
//         <Path d="M104 261 L110 261 L110 265 L103 265 Z" fill="#344B6A" />
//         <Path d="M116 260 L122 260 L123 264 L117 264 Z" fill="#344B6A" />
//         <Path
//           d="M105 231 Q113 227 120 232 L120 248 Q112 251 105 247 Z"
//           fill="#6B9BD2"
//         />
//         <Circle cx="112" cy="224" r="6" fill="#F3C7A0" />
//         <Path
//           d="M106 224 Q106 217 112 218 Q118 218 118 225 L115 222 L108 222 Z"
//           fill="#65452F"
//         />

//         {/* Person 2 */}
//         <Path d="M129 247 L128 263 L132 263 L134 248 Z" fill="#E8B58D" />
//         <Path d="M136 247 L139 263 L143 263 L140 247 Z" fill="#E8B58D" />
//         <Path d="M127 261 L133 261 L133 265 L126 265 Z" fill="#D66B79" />
//         <Path d="M138 261 L144 261 L145 265 L139 265 Z" fill="#D66B79" />
//         <Path
//           d="M127 232 Q135 228 142 233 L142 248 Q134 251 127 247 Z"
//           fill="#E987A0"
//         />
//         <Circle cx="134" cy="225" r="6" fill="#E8B58D" />
//         <Path
//           d="M128 225 Q128 218 134 219 Q140 219 140 226 L137 223 L130 223 Z"
//           fill="#4B3528"
//         />

//         {/* Holding hands */}
//         <Path
//           d="M119 235 L126 237"
//           stroke="#F3C7A0"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//       </G>

//       {/* Right foreground photography couple */}
//       <G>
//         <Ellipse
//           cx="194"
//           cy="284"
//           rx="25"
//           ry="5"
//           fill="#398B3D"
//           opacity={0.2}
//         />

//         {/* Photographer legs */}
//         <Path d="M183 264 L181 279 L186 279 L189 265 Z" fill="#F3C7A0" />
//         <Path d="M192 264 L195 279 L200 279 L197 263 Z" fill="#F3C7A0" />
//         <Path d="M180 277 L187 277 L187 281 L179 281 Z" fill="#344B6A" />
//         <Path d="M194 277 L201 277 L202 281 L195 281 Z" fill="#344B6A" />

//         {/* Yellow shirt */}
//         <Path
//           d="M181 246 Q192 239 201 247 L203 265 Q192 269 181 264 Z"
//           fill="#F2C94C"
//         />
//         <Circle cx="192" cy="238" r="7" fill="#F3C7A0" />
//         <Path
//           d="M185 238 Q185 230 192 231 Q199 231 199 239 L196 236 L187 236 Z"
//           fill="#65452F"
//         />

//         {/* Raised arms and camera */}
//         <Path
//           d="M183 249 L174 237"
//           stroke="#F3C7A0"
//           strokeWidth="4"
//           strokeLinecap="round"
//         />
//         <Path
//           d="M199 249 L207 236"
//           stroke="#F3C7A0"
//           strokeWidth="4"
//           strokeLinecap="round"
//         />
//         <Rect x="185" y="227" width="14" height="9" rx="2" fill="#344B6A" />
//         <Circle cx="192" cy="231.5" r="3" fill="#A8D7E5" />
//         <Rect x="189" y="225" width="6" height="2" rx="1" fill="#E5E9E9" />

//         {/* Companion */}
//         <Path d="M214 263 L212 278 L216 278 L219 264 Z" fill="#E8B58D" />
//         <Path d="M221 263 L224 278 L228 278 L225 263 Z" fill="#E8B58D" />
//         <Path d="M211 277 L217 277 L217 281 L210 281 Z" fill="#42536B" />
//         <Path d="M223 277 L229 277 L230 281 L224 281 Z" fill="#42536B" />
//         <Path
//           d="M211 247 Q220 242 227 248 L228 264 Q220 268 211 264 Z"
//           fill="#E987A0"
//         />
//         <Circle cx="219" cy="240" r="6.5" fill="#E8B58D" />
//         <Path
//           d="M213 240 Q213 233 219 234 Q226 234 226 241 L223 238 L215 238 Z"
//           fill="#4B3528"
//         />

//         {/* Shoulder bag */}
//         <Path d="M226 251 L233 253 L232 265 L224 263 Z" fill="#D69E2E" />
//         <Path
//           d="M225 251 Q225 245 230 249"
//           stroke="#B77B24"
//           strokeWidth="1.5"
//           fill="none"
//         />
//       </G>

//       {/* Tiny flowers and park details */}
//       <G>
//         <Circle cx="9" cy="229" r="2" fill="#FFE7A3" />
//         <Circle cx="15" cy="234" r="1.5" fill="#F7C0B7" />
//         <Circle cx="78" cy="218" r="2" fill="#FFFFFF" />
//         <Circle cx="154" cy="225" r="1.8" fill="#FFE7A3" />
//         <Circle cx="231" cy="222" r="2" fill="#FFFFFF" />
//       </G>

//       {/* Sparkles */}
//       <G fill="#FFF3B0">
//         <Path d="M91 54 L93 60 L99 62 L93 64 L91 70 L89 64 L83 62 L89 60 Z" />
//         <Path d="M209 91 L211 96 L216 98 L211 100 L209 105 L207 100 L202 98 L207 96 Z" />
//       </G>
//     </Svg>
//   );
// }

import React from "react";

import Svg, { Rect, Path, Circle, Ellipse, G, Line } from "react-native-svg";

export function TokyoTowerPuzzleScene() {
  return (
    <>
      {/* Sky */}
      <Rect width="240" height="300" fill="#4DBCEB" />

      {/* Soft clouds */}
      <G fill="#F5FAF8">
        <Ellipse cx="35" cy="45" rx="25" ry="7" />
        <Circle cx="24" cy="42" r="7" />
        <Circle cx="37" cy="39" r="9" />
        <Circle cx="49" cy="44" r="7" />
        <Ellipse cx="190" cy="26" rx="24" ry="6" />
        <Circle cx="180" cy="23" r="6" />
        <Circle cx="193" cy="20" r="8" />
        <Circle cx="205" cy="25" r="6" />
      </G>

      {/* Diagonal soft cloud band */}
      <Path
        d="M0 82 Q65 65 118 83 Q177 105 240 75 L240 120 Q174 142 112 112 Q53 88 0 111 Z"
        fill="#D8F3FA"
        opacity={0.75}
      />
      <Path
        d="M0 104 Q65 87 119 104 Q178 124 240 96 L240 130 Q175 150 112 130 Q50 111 0 132 Z"
        fill="#B9E8E8"
        opacity={0.55}
      />

      {/* Distant Tokyo skyline */}
      <G>
        <Rect x="0" y="137" width="18" height="35" fill="#B8C7E8" />
        <Rect x="19" y="127" width="13" height="45" fill="#F2E5A8" />
        <Rect x="34" y="143" width="21" height="29" fill="#95C9C3" />
        <Rect x="57" y="132" width="14" height="40" fill="#B8C7E8" />
        <Rect x="73" y="145" width="19" height="27" fill="#F2E5A8" />
        <Rect x="95" y="134" width="15" height="38" fill="#95C9C3" />
        <Rect x="112" y="143" width="18" height="29" fill="#B8C7E8" />
        <Rect x="133" y="130" width="13" height="42" fill="#F2E5A8" />
        <Rect x="148" y="142" width="17" height="30" fill="#95C9C3" />
        <Rect x="168" y="134" width="14" height="38" fill="#B8C7E8" />
        <Rect x="185" y="144" width="20" height="28" fill="#F2E5A8" />
        <Rect x="208" y="132" width="15" height="40" fill="#95C9C3" />
        <Rect x="225" y="142" width="15" height="30" fill="#B8C7E8" />

        <G fill="#EAF4F2" opacity={0.7}>
          <Rect x="4" y="143" width="3" height="5" />
          <Rect x="23" y="134" width="3" height="5" />
          <Rect x="61" y="139" width="3" height="5" />
          <Rect x="99" y="141" width="3" height="5" />
          <Rect x="137" y="137" width="3" height="5" />
          <Rect x="172" y="141" width="3" height="5" />
          <Rect x="212" y="139" width="3" height="5" />
        </G>
      </G>

      {/* Distant green tree line */}
      <Path
        d="M0 164 Q20 151 39 163 Q58 148 76 162 Q98 151 117 164 Q141 150 159 163 Q181 149 200 162 Q222 150 240 163 L240 190 L0 190 Z"
        fill="#48B85C"
      />
      <Path
        d="M0 174 Q28 159 50 174 Q78 157 101 174 Q125 159 148 173 Q174 157 197 173 Q222 160 240 172 L240 194 L0 194 Z"
        fill="#2E8B57"
      />

      {/* Tokyo Tower - rear antenna */}
      <G>
        <Path d="M160 13 L162 13 L162 35 L160 35 Z" fill="#E94E3D" />
        <Path d="M160 13 L161 3 L162 13 Z" fill="#FFFFFF" />
        <Circle cx="161" cy="3" r="1.5" fill="#E94E3D" />
      </G>

      {/* Main tower silhouette */}
      <Path
        d="M160 29
           L155 68
           L146 104
           L132 158
           L121 180
           L199 180
           L188 158
           L176 104
           L167 68
           Z"
        fill="#C93829"
      />

      {/* Main orange body */}
      <Path
        d="M160 29
           L156 68
           L148 104
           L135 158
           L126 177
           L160 177
           Z"
        fill="#E94E3D"
      />

      {/* White tower bands */}
      <Path d="M155 68 L167 68 L169 78 L154 78 Z" fill="#FFFFFF" />
      <Path d="M148 104 L176 104 L179 115 L145 115 Z" fill="#FFFFFF" />
      <Path d="M135 153 L188 153 L192 164 L130 164 Z" fill="#FFFFFF" />

      {/* Orange shadow strips */}
      <Path d="M162 29 L167 68 L164 68 Z" fill="#C93829" />
      <Path d="M168 78 L176 104 L171 104 Z" fill="#C93829" />
      <Path d="M179 115 L188 153 L182 153 Z" fill="#C93829" />

      {/* Special observatory deck */}
      <Path d="M151 78 L171 78 L178 88 L144 88 Z" fill="#E94E3D" />
      <Rect x="148" y="82" width="26" height="7" rx="1" fill="#FFFFFF" />
      <Rect x="150" y="83" width="22" height="4" fill="#2C3E50" />
      <G stroke="#8DA9B8" strokeWidth="1">
        <Line x1="155" y1="83" x2="155" y2="87" />
        <Line x1="161" y1="83" x2="161" y2="87" />
        <Line x1="167" y1="83" x2="167" y2="87" />
      </G>

      {/* Main observatory deck */}
      <Path d="M139 115 L183 115 L193 129 L129 129 Z" fill="#E94E3D" />
      <Path d="M133 120 L190 120 L193 128 L130 128 Z" fill="#FFFFFF" />
      <Rect x="138" y="121" width="46" height="5" rx="1" fill="#2C3E50" />
      <G stroke="#9AAEBA" strokeWidth="1">
        <Line x1="145" y1="121" x2="145" y2="126" />
        <Line x1="153" y1="121" x2="153" y2="126" />
        <Line x1="161" y1="121" x2="161" y2="126" />
        <Line x1="169" y1="121" x2="169" y2="126" />
        <Line x1="177" y1="121" x2="177" y2="126" />
      </G>

      {/* Tower outer white side highlights */}
      <Path
        d="M160 30 L155 68 L146 104 L132 158 L126 177 L134 177 L149 104 L158 68 Z"
        fill="#FFFFFF"
        opacity={0.85}
      />
      <Path
        d="M162 30 L167 68 L176 104 L188 158 L199 180 L192 180 L181 158 L169 104 L163 68 Z"
        fill="#C93829"
        opacity={0.75}
      />

      {/* Steel lattice - diagonal cross braces */}
      <G stroke="#B82E20" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <Line x1="156" y1="69" x2="166" y2="78" />
        <Line x1="166" y1="69" x2="155" y2="78" />
        <Line x1="153" y1="89" x2="173" y2="103" />
        <Line x1="172" y1="89" x2="151" y2="103" />
        <Line x1="147" y1="106" x2="178" y2="115" />
        <Line x1="177" y1="106" x2="146" y2="115" />
        <Line x1="142" y1="130" x2="184" y2="153" />
        <Line x1="181" y1="130" x2="138" y2="153" />
        <Line x1="136" y1="154" x2="191" y2="177" />
        <Line x1="188" y1="154" x2="131" y2="177" />
      </G>

      {/* White lattice highlights */}
      <G stroke="#FFFFFF" strokeWidth="1" opacity={0.75} fill="none">
        <Line x1="157" y1="89" x2="168" y2="103" />
        <Line x1="169" y1="89" x2="154" y2="103" />
        <Line x1="148" y1="130" x2="176" y2="153" />
        <Line x1="176" y1="130" x2="145" y2="153" />
      </G>

      {/* Tower vertical supports */}
      <G stroke="#C93829" strokeWidth="2.2" fill="none">
        <Path d="M160 29 L160 177" />
        <Path d="M162 29 L197 179" />
        <Path d="M160 29 L123 179" />
      </G>

      {/* Base arch */}
      <Path
        d="M124 177
           Q160 139 197 177
           L197 184
           L124 184 Z"
        fill="#E94E3D"
      />
      <Path
        d="M137 181
           Q160 154 184 181
           L184 185
           L137 185 Z"
        fill="#2E8B57"
      />
      <Path
        d="M137 181 Q160 154 184 181"
        stroke="#FFFFFF"
        strokeWidth="2"
        fill="none"
      />

      {/* Tower base legs */}
      <Path d="M124 177 L136 177 L131 193 L116 193 Z" fill="#E94E3D" />
      <Path d="M184 177 L197 177 L207 193 L190 193 Z" fill="#C93829" />
      <Path d="M124 181 L132 181 L128 190 L120 190 Z" fill="#FFFFFF" />
      <Path d="M191 181 L197 181 L202 190 L195 190 Z" fill="#FFFFFF" />

      {/* Park lawn */}
      <Path
        d="M0 190 Q38 178 78 190 Q119 179 155 191 Q201 178 240 190 L240 300 L0 300 Z"
        fill="#76C91B"
      />
      <Path
        d="M0 207 Q42 191 82 205 Q126 192 164 207 Q205 193 240 207 L240 300 L0 300 Z"
        fill="#8BD83F"
      />

      {/* Deep green bushes */}
      <G fill="#2E8B57">
        <Circle cx="8" cy="196" r="13" />
        <Circle cx="25" cy="191" r="11" />
        <Circle cx="43" cy="198" r="12" />
        <Circle cx="216" cy="197" r="12" />
        <Circle cx="232" cy="191" r="13" />
      </G>

      {/* Rounded park trees */}
      <G>
        <Path d="M14 203 L20 173 L26 203 Z" fill="#278E3B" />
        <Path d="M17 190 L20 178 L23 190 Z" fill="#69C94B" />
        <Rect x="18.5" y="202" width="3" height="8" fill="#95633F" />
        <Path d="M215 204 L223 169 L231 204 Z" fill="#278E3B" />
        <Path d="M219 189 L223 176 L227 189 Z" fill="#69C94B" />
        <Rect x="221.5" y="203" width="3" height="8" fill="#95633F" />
      </G>

      {/* Picnic couple - left foreground */}
      <G>
        <Ellipse cx="40" cy="278" rx="25" ry="5" fill="#398B3D" opacity={0.2} />

        {/* Picnic blanket */}
        <Path d="M12 268 Q38 260 65 270 L62 285 L15 285 Z" fill="#F7C0B7" />
        <Path
          d="M12 275 Q38 268 64 277"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Person 1 legs */}
        <Path d="M29 260 L23 271 L28 273 L37 263 Z" fill="#344B6A" />
        <Path d="M39 261 L44 271 L49 270 L44 258 Z" fill="#344B6A" />

        {/* Person 1 body */}
        <Path
          d="M29 247 Q39 241 47 248 L48 263 Q37 267 28 260 Z"
          fill="#6B9BD2"
        />
        <Circle cx="38" cy="238" r="7" fill="#F3C7A0" />
        <Path
          d="M31 238 Q31 230 38 231 Q45 231 45 239 L42 236 L33 236 Z"
          fill="#65452F"
        />
        <Path
          d="M44 250 L53 244 L55 247 L47 256 Z"
          stroke="#F3C7A0"
          strokeWidth="3"
          fill="none"
        />

        {/* Person 2 legs */}
        <Path d="M53 260 L50 272 L55 273 L59 261 Z" fill="#42536B" />
        <Path d="M61 260 L65 271 L70 270 L67 258 Z" fill="#42536B" />

        {/* Person 2 body */}
        <Path
          d="M51 247 Q60 243 67 249 L68 262 Q60 267 51 261 Z"
          fill="#F2A65A"
        />
        <Circle cx="59" cy="239" r="7" fill="#E8B58D" />
        <Path
          d="M52 239 Q52 231 59 232 Q66 232 66 240 L63 237 L54 237 Z"
          fill="#4B3528"
        />
        <Path
          d="M67 251 L73 244"
          stroke="#E8B58D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Rect x="72" y="239" width="5" height="7" rx="1" fill="#344B6A" />
      </G>

      {/* Middle walking couple */}
      <G>
        <Ellipse
          cx="116"
          cy="271"
          rx="19"
          ry="4"
          fill="#398B3D"
          opacity={0.2}
        />

        {/* Person 1 */}
        <Path d="M107 246 L105 263 L109 263 L112 248 Z" fill="#F3C7A0" />
        <Path d="M114 246 L117 262 L121 262 L118 246 Z" fill="#F3C7A0" />
        <Path d="M104 261 L110 261 L110 265 L103 265 Z" fill="#344B6A" />
        <Path d="M116 260 L122 260 L123 264 L117 264 Z" fill="#344B6A" />
        <Path
          d="M105 231 Q113 227 120 232 L120 248 Q112 251 105 247 Z"
          fill="#6B9BD2"
        />
        <Circle cx="112" cy="224" r="6" fill="#F3C7A0" />
        <Path
          d="M106 224 Q106 217 112 218 Q118 218 118 225 L115 222 L108 222 Z"
          fill="#65452F"
        />

        {/* Person 2 */}
        <Path d="M129 247 L128 263 L132 263 L134 248 Z" fill="#E8B58D" />
        <Path d="M136 247 L139 263 L143 263 L140 247 Z" fill="#E8B58D" />
        <Path d="M127 261 L133 261 L133 265 L126 265 Z" fill="#D66B79" />
        <Path d="M138 261 L144 261 L145 265 L139 265 Z" fill="#D66B79" />
        <Path
          d="M127 232 Q135 228 142 233 L142 248 Q134 251 127 247 Z"
          fill="#E987A0"
        />
        <Circle cx="134" cy="225" r="6" fill="#E8B58D" />
        <Path
          d="M128 225 Q128 218 134 219 Q140 219 140 226 L137 223 L130 223 Z"
          fill="#4B3528"
        />

        {/* Holding hands */}
        <Path
          d="M119 235 L126 237"
          stroke="#F3C7A0"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </G>

      {/* Right foreground photography couple */}
      <G>
        <Ellipse
          cx="194"
          cy="284"
          rx="25"
          ry="5"
          fill="#398B3D"
          opacity={0.2}
        />

        {/* Photographer legs */}
        <Path d="M183 264 L181 279 L186 279 L189 265 Z" fill="#F3C7A0" />
        <Path d="M192 264 L195 279 L200 279 L197 263 Z" fill="#F3C7A0" />
        <Path d="M180 277 L187 277 L187 281 L179 281 Z" fill="#344B6A" />
        <Path d="M194 277 L201 277 L201 281 L195 281 Z" fill="#344B6A" />

        {/* Yellow shirt */}
        <Path
          d="M181 246 Q192 239 201 247 L203 265 Q192 269 181 264 Z"
          fill="#F2C94C"
        />
        <Circle cx="192" cy="238" r="7" fill="#F3C7A0" />
        <Path
          d="M185 238 Q185 230 192 231 Q199 231 199 239 L196 236 L187 236 Z"
          fill="#65452F"
        />

        {/* Raised arms and camera */}
        <Path
          d="M183 249 L174 237"
          stroke="#F3C7A0"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <Path
          d="M199 249 L207 236"
          stroke="#F3C7A0"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <Rect x="185" y="227" width="14" height="9" rx="2" fill="#344B6A" />
        <Circle cx="192" cy="231.5" r="3" fill="#A8D7E5" />
        <Rect x="189" y="225" width="6" height="2" rx="1" fill="#E5E9E9" />

        {/* Companion */}
        <Path d="M214 263 L212 278 L216 278 L219 264 Z" fill="#E8B58D" />
        <Path d="M221 263 L224 278 L228 278 L225 263 Z" fill="#E8B58D" />
        <Path d="M211 277 L217 277 L217 281 L210 281 Z" fill="#42536B" />
        <Path d="M223 277 L229 277 L230 281 L224 281 Z" fill="#42536B" />
        <Path
          d="M211 247 Q220 242 227 248 L228 264 Q220 268 211 264 Z"
          fill="#E987A0"
        />
        <Circle cx="219" cy="240" r="6.5" fill="#E8B58D" />
        <Path
          d="M213 240 Q213 233 219 234 Q226 234 226 241 L223 238 L215 238 Z"
          fill="#4B3528"
        />

        {/* Shoulder bag */}
        <Path d="M226 251 L233 253 L232 265 L224 263 Z" fill="#D69E2E" />
        <Path
          d="M225 251 Q225 245 230 249"
          stroke="#B77B24"
          strokeWidth="1.5"
          fill="none"
        />
      </G>

      {/* Tiny flowers and park details */}
      <G>
        <Circle cx="9" cy="229" r="2" fill="#FFE7A3" />
        <Circle cx="15" cy="234" r="1.5" fill="#F7C0B7" />
        <Circle cx="78" cy="218" r="2" fill="#FFFFFF" />
        <Circle cx="154" cy="225" r="1.8" fill="#FFE7A3" />
        <Circle cx="231" cy="222" r="2" fill="#FFFFFF" />
      </G>

      {/* Sparkles */}
      <G fill="#FFF3B0">
        <Path d="M91 54 L93 60 L99 62 L93 64 L91 70 L89 64 L83 62 L89 60 Z" />
        <Path d="M209 91 L211 96 L216 98 L211 100 L209 105 L207 100 L202 98 L207 96 Z" />
      </G>
    </>
  );
}
