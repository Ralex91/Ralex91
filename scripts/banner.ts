/**
 * Generate assets/banner.svg. Edit the config below, then run `bun run banner`
 * (it also re-runs `fonts` so the embedded font has the new glyphs).
 */
import { join } from "path"

const NAME = "Ralex"
const SUBTITLE = "Welcome to my profile"
const PROMPT = "~/github/Ralex91"

// Syntax colors used by the scrolling code
const C = {
  kw: "#c792ea",
  fn: "#82aaff",
  str: "#c3e88d",
  type: "#ffcb6b",
  prop: "#f07178",
  num: "#f78c6c",
  punc: "#89ddff",
} as const

type Token = [keyof typeof C, string]
// Each line: indent level + tokens. An empty array is a blank line.
const CODE: ([number, ...Token[]] | [])[] = [
  [0, ["kw", "import "], ["fn", "{ useState }"], ["kw", " from "], ["str", "'react'"]],
  [],
  [0, ["kw", "interface "], ["type", "Props "], ["punc", "{"]],
  [1, ["prop", "name"], ["punc", ": "], ["type", "string"]],
  [1, ["prop", "role"], ["punc", ": "], ["type", "string"]],
  [1, ["prop", "avatar"], ["punc", "?: "], ["type", "string"]],
  [0, ["punc", "}"]],
  [],
  [0, ["kw", "export function "], ["fn", "ProfileCard"], ["punc", "("], ["num", "{ name, role, avatar }"], ["punc", ": "], ["type", "Props"], ["punc", ") {"]],
  [1, ["kw", "const "], ["punc", "["], ["fn", "liked"], ["punc", ", "], ["fn", "setLiked"], ["punc", "] = "], ["fn", "useState"], ["punc", "("], ["num", "false"], ["punc", ")"]],
  [],
  [1, ["kw", "return "], ["punc", "("]],
  [2, ["punc", "<"], ["prop", "div "], ["fn", "className"], ["punc", "="], ["str", '"card"'], ["punc", ">"]],
  [3, ["punc", "<"], ["prop", "img "], ["fn", "src"], ["punc", "={"], ["fn", "avatar"], ["punc", "} "], ["fn", "alt"], ["punc", "={"], ["fn", "name"], ["punc", "} />"]],
  [3, ["punc", "<"], ["prop", "h2"], ["punc", ">{"], ["fn", "name"], ["punc", "}</"], ["prop", "h2"], ["punc", ">"]],
  [3, ["punc", "<"], ["prop", "p"], ["punc", ">{"], ["fn", "role"], ["punc", "}</"], ["prop", "p"], ["punc", ">"]],
  [3, ["punc", "<"], ["prop", "button "], ["fn", "onClick"], ["punc", "={() => "], ["fn", "setLiked"], ["punc", "(!"], ["fn", "liked"], ["punc", ")}>"]],
  [4, ["punc", "{"], ["fn", "liked "], ["punc", "? "], ["str", "'❤️ Liked'"], ["punc", " : "], ["str", "'🤍 Like'"], ["punc", "}"]],
  [3, ["punc", "</"], ["prop", "button"], ["punc", ">"]],
  [2, ["punc", "</"], ["prop", "div"], ["punc", ">"]],
  [1, ["punc", ")"]],
]

const LINE_H = 20
const INDENT = 18
const SECONDS_PER_PX = 14 / 440
const CHAR_W = 8.4 // Caskaydia at 14px

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

const codeLines = CODE.map((line, i) => {
  if (!line.length) return ""
  const [indent, ...tokens] = line
  // punc is the group's default fill, so it needs no <tspan>
  const spans = tokens
    .map(([c, t]) => (c === "punc" ? esc(t) : `<tspan class="${c}">${esc(t)}</tspan>`))
    .join("")
  return `            <text x="${10 + indent * INDENT}" y="${38 + i * LINE_H}">${spans}</text>`
})
  .filter(Boolean)
  .join("\n")

// One block height: the two copies scroll back to back for a seamless loop
const scroll = (CODE.length + 1) * LINE_H
const dur = `${+(scroll * SECONDS_PER_PX).toFixed(2)}s`

const arrowX = Math.round(44 + PROMPT.length * CHAR_W + 6)

const svg = `<svg width="100%" viewBox="0 0 800 200" xmlns="http://www.w3.org/2000/svg" font-family="Caskaydia, 'Courier New', monospace">
  <defs>
    <style>
${Object.entries(C).filter(([k]) => k !== "punc").map(([k, v]) => `      .${k} { fill: ${v}; }`).join("\n")}
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0; }
      }
      .name     { font-size: 64px; font-weight: 700; fill: #F09177; }
      .prompt   { font-size: 14px; fill: #c8b0ab; }
      .subtitle { font-size: 14px; }
      .cursor   { animation: blink 0.8s step-end infinite; }
    </style>
    <linearGradient id="codeVertFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="white" stop-opacity="0"/>
      <stop offset="15%"  stop-color="white" stop-opacity="1"/>
      <stop offset="85%"  stop-color="white" stop-opacity="1"/>
      <stop offset="100%" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="codeVertMask">
      <rect width="800" height="200" fill="url(#codeVertFade)"/>
    </mask>
    <clipPath id="clip-bg">
      <rect width="800" height="200" rx="6"/>
    </clipPath>
  </defs>

  <rect width="800" height="200" rx="6" fill="#292423"/>

  <g clip-path="url(#clip-bg)">
    <g transform="translate(385, 0) skewX(-12)">
      <rect x="-2" y="-200" width="480" height="800" fill="#231f1e"/>
      <line x1="-1.5" y1="-200" x2="-1.5" y2="600" stroke="#3a3534" stroke-width="1.5"/>
    </g>

    <g mask="url(#codeVertMask)">
      <g transform="translate(415, 0) skewX(-12)" font-size="10" fill="${C.punc}">
        <g>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="0 -${scroll}" dur="${dur}" repeatCount="indefinite"/>
          <g id="code">
${codeLines}
          </g>
          <use href="#code" y="${scroll}"/>
        </g>
      </g>
    </g>
  </g>

  <text class="subtitle" x="44" y="59">
    <tspan fill="#c8b0ab">${esc(SUBTITLE)}</tspan>
  </text>
  <text class="name" x="41" y="119">${esc(NAME)}</text>
  <text class="prompt" x="44" y="149">${esc(PROMPT)}</text>
  <text class="prompt" x="${arrowX}" y="149"> ❯</text>
  <rect class="cursor" x="${arrowX + 15}" y="138" width="8" height="13" fill="#c8b0ab" opacity="0"/>

  <rect x="0.5" y="0.5" width="799" height="199" rx="6" fill="none" stroke="#51403b" stroke-width="1"/>
</svg>
`

await Bun.write(join(import.meta.dir, "../assets/banner.svg"), svg)
console.log("assets/banner.svg written")
