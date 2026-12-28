"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Coordinates relative to (1000,175) in the 1774 × 887 source.
// Each outline has matching cubic segments for continuous interpolation.
const left = [
  "M50 118 C82 100 164 82 185 100 C200 115 185 176 165 188 C145 200 98 211 86 199 C71 185 64 145 52 140 Z",
  "M29 87 C85 96 158 67 187 94 C209 115 188 183 165 196 C140 211 100 216 78 201 C59 188 58 137 38 121 Z",
  "M42 110 C76 91 166 76 185 89 C203 99 190 177 177 193 C165 207 88 221 78 208 C63 191 57 151 46 143 Z"
];
const right = [
  "M225 95 C235 70 322 51 367 52 C383 53 367 136 354 146 C339 158 275 174 256 157 C240 143 220 111 225 95 Z",
  "M221 92 C239 58 322 51 401 16 C407 45 375 135 358 151 C335 173 280 184 250 161 C228 144 213 111 221 92 Z",
  "M219 85 C228 64 351 35 375 40 C390 45 373 143 365 152 C351 167 270 185 250 171 C233 159 213 99 219 85 Z"
];
// Keep the clear aperture inside the photographed rim as the outer edge expands.
const apertures = [
  "M70 126 C78 106 159 91 176 102 C191 113 181 167 161 181 C145 192 103 202 92 196 C81 190 65 140 70 126 Z",
  "M236 97 C245 76 335 55 349 67 C362 78 362 131 349 142 C333 154 278 170 260 153 C245 139 231 111 236 97 Z"
];
const timing = {
  dur: "8s", repeatCount: "indefinite", keyTimes: "0;.23;.32;.55;.64;.91;1",
  calcMode: "spline" as const,
  keySplines: Array(6).fill(".4 0 .2 1").join(";"),
};
function cycle([a,b,c]: string[]) {
  return [a,a,b,b,c,c,a].join(";");
}

export default function FrameMorph() {
  const svg = useRef<SVGSVGElement>(null);
  const [paused, setPaused] = useState(false);
  return (
    <>
      <span className="frame-window" aria-hidden="true">
        <svg ref={svg} viewBox="0 0 1774 887">
          <defs>
            <linearGradient id="acetate" x2="15%" y2="100%">
              {["#08090e","#38333a","#100f16","#06070b","#292431"].map((color,i) => (
                <stop key={color} offset={i/4} stopColor={color}>
                  <animate {...timing} attributeName="stop-color" values={cycle([color,color,["#102a27","#507365","#163831","#081f20","#315447"][i]])} />
                </stop>
              ))}
            </linearGradient>
            <linearGradient id="shade" x2="15%" y2="100%">
              <stop stopColor="#061d21"/><stop offset="1" stopColor="#506957" stopOpacity=".55"/>
            </linearGradient>
          </defs>
          <g transform="translate(1000 175)" opacity="0" strokeLinejoin="round">
            <animate {...timing} attributeName="opacity" values={cycle(["0","1","1"])} />
            <path fill="url(#acetate)" d="M360 45 Q384 38 455 122 L468 152 Q445 130 429 130 L362 77Z M175 88 Q201 97 237 76 L238 124 Q213 98 191 132Z"/>
            { [left,right].map((paths,i) => (
              <g key={i}>
                <path d={paths[0]} stroke="#120e10" strokeWidth="18" fill="url(#shade)">
                  <animate {...timing} attributeName="d" values={cycle(paths)}/>
                  <animate {...timing} attributeName="fill-opacity" values={cycle(["0",".07",".96"])}/>
                </path>
                <path d={paths[0] + apertures[i]} fillRule="evenodd" fill="url(#acetate)" stroke="url(#acetate)" strokeWidth="2">
                  <animate {...timing} attributeName="d" values={cycle(paths.map(path => path + apertures[i]))}/>
                </path>
                <path d={paths[0]} stroke="url(#acetate)" strokeWidth="16" fill="none">
                  <animate {...timing} attributeName="d" values={cycle(paths)}/>
                </path>
                <path d={paths[0]} transform="translate(0 -6)" stroke="#fff1ce" strokeOpacity=".24" strokeWidth="1.4" fill="none">
                  <animate {...timing} attributeName="d" values={cycle(paths)}/>
                </path>
              </g>
            ))}
            <path d="M49 117l6 -2 M367 56l7 -2" stroke="#ffde98" strokeWidth="3" strokeLinecap="round"/>
          </g>
        </svg>
      </span>
      {/* <button type="button" className="frame-toggle" aria-label={paused ? "Play glasses animation" : "Pause glasses animation"}
        onClick={() => {
          if (paused) svg.current?.unpauseAnimations();
          else svg.current?.pauseAnimations();
          setPaused(!paused);
        }}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button> */}
    </>
  );
}
