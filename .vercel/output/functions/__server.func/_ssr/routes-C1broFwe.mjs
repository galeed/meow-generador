import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Download, i as LockOpen, o as Dices, r as Lock, s as Copy, t as Undo2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C1broFwe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Panel({ title, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "min-w-0 border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2 sm:px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-sm font-bold tracking-wide text-bright",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-accent",
					children: "> "
				}), title]
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-dim",
				children: hint
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 p-3 sm:p-4",
			children
		})]
	});
}
function Btn({ children, onClick, pressed, flash, disabled, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title,
		disabled,
		"aria-pressed": pressed,
		onClick,
		className: "inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-xs font-bold tracking-wide transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 " + (pressed ? "border-border-active bg-card-hover text-accent " : "border-border bg-bg text-bright hover:border-border-active hover:bg-card-hover ") + (flash ? "meow-flash" : ""),
		children
	});
}
function Kbd({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
		className: "border border-border bg-status px-1.5 py-0.5 text-xs font-bold text-bright",
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block min-w-0 space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold tracking-wide text-dim",
			children: label
		}), children]
	});
}
var fieldClass = "w-full min-w-0 border border-border bg-bg px-3 py-2 text-sm text-bright outline-none focus:border-border-active";
var HARMONIES = [
	{
		id: "aleatoria",
		label: "ALEATORIA"
	},
	{
		id: "analoga",
		label: "ANÁLOGA"
	},
	{
		id: "complementaria",
		label: "COMPLEMENTO"
	},
	{
		id: "triadica",
		label: "TRÍADA"
	},
	{
		id: "monocroma",
		label: "MONO"
	},
	{
		id: "dividida",
		label: "DIVIDIDA"
	}
];
var INITIAL_SWATCHES = [
	{
		hex: "#14110E",
		locked: false
	},
	{
		hex: "#E8873A",
		locked: false
	},
	{
		hex: "#F4E7C8",
		locked: false
	},
	{
		hex: "#3DFF8A",
		locked: false
	},
	{
		hex: "#147A62",
		locked: false
	}
];
var BLACK = "#000000";
var WHITE = "#FFFFFF";
function parseHex(input) {
	let s = input.trim().replace(/^#/, "");
	if (/^[0-9a-fA-F]{3}$/.test(s)) s = s.split("").map((c) => c + c).join("");
	if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
	return `#${s.toUpperCase()}`;
}
function hexToRgb(hex) {
	const safe = parseHex(hex) ?? BLACK;
	const v = Number.parseInt(safe.slice(1), 16);
	return {
		r: v >> 16 & 255,
		g: v >> 8 & 255,
		b: v & 255
	};
}
function rgbToHex(r, g, b) {
	const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
	return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}
function hexToHsl(hex) {
	const { r, g, b } = hexToRgb(hex);
	const R = r / 255;
	const G = g / 255;
	const B = b / 255;
	const max = Math.max(R, G, B);
	const min = Math.min(R, G, B);
	const l = (max + min) / 2;
	if (max === min) return {
		h: 0,
		s: 0,
		l: l * 100
	};
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	let h = 0;
	if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
	else if (max === G) h = (B - R) / d + 2;
	else h = (R - G) / d + 4;
	return {
		h: h * 60,
		s: s * 100,
		l: l * 100
	};
}
function hslToHex(h, s, l) {
	const S = Math.max(0, Math.min(100, s)) / 100;
	const L = Math.max(0, Math.min(100, l)) / 100;
	const hue = (h % 360 + 360) % 360;
	const c = (1 - Math.abs(2 * L - 1)) * S;
	const hp = hue / 60;
	const x = c * (1 - Math.abs(hp % 2 - 1));
	let r = 0;
	let g = 0;
	let b = 0;
	if (hp < 1) [r, g, b] = [
		c,
		x,
		0
	];
	else if (hp < 2) [r, g, b] = [
		x,
		c,
		0
	];
	else if (hp < 3) [r, g, b] = [
		0,
		c,
		x
	];
	else if (hp < 4) [r, g, b] = [
		0,
		x,
		c
	];
	else if (hp < 5) [r, g, b] = [
		x,
		0,
		c
	];
	else [r, g, b] = [
		c,
		0,
		x
	];
	const m = L - c / 2;
	const ch = (n) => Math.round((n + m) * 255);
	return rgbToHex(ch(r), ch(g), ch(b));
}
function formatRgb(hex) {
	const { r, g, b } = hexToRgb(hex);
	return `rgb(${r}, ${g}, ${b})`;
}
function formatHsl(hex) {
	const { h, s, l } = hexToHsl(hex);
	return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}
function channel(c) {
	const s = c / 255;
	return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
}
function contrastRatio(a, b) {
	const A = hexToRgb(a);
	const B = hexToRgb(b);
	const L1 = .2126 * channel(A.r) + .7152 * channel(A.g) + .0722 * channel(A.b);
	const L2 = .2126 * channel(B.r) + .7152 * channel(B.g) + .0722 * channel(B.b);
	const hi = Math.max(L1, L2);
	const lo = Math.min(L1, L2);
	return (hi + .05) / (lo + .05);
}
function grade(ratio) {
	if (ratio >= 7) return "AAA";
	if (ratio >= 4.5) return "AA";
	if (ratio >= 3) return "AA G";
	return "NO";
}
function bestText(bg) {
	return contrastRatio(bg, BLACK) >= contrastRatio(bg, WHITE) ? BLACK : WHITE;
}
function paletteCss(hexes, prefix) {
	const name = prefix.replace(/[^a-zA-Z0-9-_]/g, "").replace(/^-+/, "") || "meow";
	return `:root {\n${hexes.map((hex, i) => {
		const safe = parseHex(hex) ?? BLACK;
		return `  --${name}-${i + 1}: ${safe}; /* ${formatRgb(safe)} · ${formatHsl(safe)} */`;
	}).join("\n")}\n}\n`;
}
function clamp$1(n, a, b) {
	return Math.min(b, Math.max(a, n));
}
function tone(h, s, l) {
	return {
		h: (h % 360 + 360) % 360,
		s: clamp$1(s, 8, 92),
		l: clamp$1(l, 18, 86)
	};
}
function targetsFor(mode, base) {
	const s = 58 + Math.random() * 24;
	const l = 46 + Math.random() * 12;
	const map = (offsets, sat, light) => offsets.map((d, i) => tone(base + d, sat - i * 2, light(i)));
	switch (mode) {
		case "analoga": return map([
			0,
			16,
			-18,
			34,
			-34
		], s, (i) => l + (i - 2) * 7);
		case "complementaria": return map([
			0,
			180,
			14,
			194,
			-16
		], s, (i) => l + (i % 2 === 0 ? -8 : 10));
		case "triadica": return map([
			0,
			120,
			240,
			16,
			136
		], s, (i) => 36 + i * 9);
		case "monocroma": return [
			22,
			36,
			50,
			66,
			80
		].map((L, i) => tone(base, 28 + i * 10, L));
		case "dividida": return map([
			0,
			150,
			210,
			18,
			-20
		], s, (i) => l + (i - 2) * 6);
		default: return Array.from({ length: 5 }, () => tone(Math.random() * 360, 48 + Math.random() * 40, 32 + Math.random() * 40));
	}
}
function remix(swatches, harmony) {
	const anchor = swatches.find((s) => s.locked);
	const targets = targetsFor(harmony, anchor ? hexToHsl(anchor.hex).h : Math.random() * 360);
	return swatches.map((s, i) => s.locked ? s : {
		...s,
		hex: hslToHex(targets[i].h, targets[i].s, targets[i].l)
	});
}
var TEXT_SAMPLES = [{
	id: "negro",
	label: "NEGRO",
	hex: BLACK
}, {
	id: "blanco",
	label: "BLANCO",
	hex: WHITE
}];
var ASCII_LAYOUTS = [
	{
		id: "bloques",
		label: "BLOQUES"
	},
	{
		id: "hash",
		label: "HASH"
	},
	{
		id: "puntos",
		label: "PUNTOS"
	},
	{
		id: "sombra",
		label: "SOMBRA"
	},
	{
		id: "caja",
		label: "CAJA"
	},
	{
		id: "doble",
		label: "DOBLE"
	},
	{
		id: "gato",
		label: "GATO"
	},
	{
		id: "comentario",
		label: "COMENTARIO"
	},
	{
		id: "apilado",
		label: "APILADO"
	},
	{
		id: "onda",
		label: "ONDA"
	}
];
var FONT = {
	A: "0111010001111111000110001",
	B: "1111010001111101000111110",
	C: "0111110000100001000001111",
	D: "1111010001100011000111110",
	E: "1111110000111101000011111",
	F: "1111110000111101000010000",
	G: "0111110000101111000101111",
	H: "1000110001111111000110001",
	I: "1111100100001000010011111",
	J: "0011100001000011000101110",
	K: "1000110010111001001010001",
	L: "1000010000100001000011111",
	M: "1000111011101011000110001",
	N: "1000111001101011001110001",
	O: "0111010001100011000101110",
	P: "1111010001111101000010000",
	Q: "0111010001100011001101111",
	R: "1111010001111101001010001",
	S: "0111110000011100000111110",
	T: "1111100100001000010000100",
	U: "1000110001100011000101110",
	V: "1000110001100010101000100",
	W: "1000110001101011101110001",
	X: "1000101010001000101010001",
	Y: "1000101010001000010000100",
	Z: "1111100010001000100011111",
	"0": "0111010011101011100101110",
	"1": "0010001100001000010001110",
	"2": "0111010001001100100011111",
	"3": "1111000001011100000111110",
	"4": "1001010010111110001000010",
	"5": "1111110000111100000111110",
	"6": "0111010000111101000101110",
	"7": "1111100010001000100001000",
	"8": "0111010001011101000101110",
	"9": "0111010001011110000101110",
	" ": "0000000000000000000000000",
	"!": "0010000100001000000000100",
	"?": "0111010001001100000000100",
	".": "0000000000000000000000100",
	"-": "0000000000111110000000000",
	_: "0000000000000000000011111",
	":": "0010000000001000000000100",
	"/": "0000100010001000100010000",
	"#": "0101011111010101111101010",
	"@": "0111010001101111000001110",
	"+": "0010000100111110010000100",
	"*": "1010101110111110111001010",
	"'": "0010000100000000000000000",
	",": "0000000000001000010001000"
};
function fold(text) {
	return text.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}
function glyphRows(ch) {
	const bits = FONT[ch] ?? FONT["?"];
	return [
		0,
		1,
		2,
		3,
		4
	].map((i) => bits.slice(i * 5, i * 5 + 5));
}
function inkFor(layout) {
	if (layout === "hash" || layout === "comentario") return "#";
	if (layout === "puntos") return "*";
	return "#";
}
function blockInk(layout) {
	if (layout === "hash" || layout === "comentario") return "#";
	if (layout === "puntos") return "*";
	return "█";
}
function banner(text, ink) {
	const rows = [
		"",
		"",
		"",
		"",
		""
	];
	for (const ch of text) {
		const g = glyphRows(ch);
		for (let r = 0; r < 5; r++) rows[r] += g[r].replace(/1/g, ink).replace(/0/g, " ") + " ";
	}
	return rows.map((line) => line.replace(/\s+$/, ""));
}
function wrapWords(text, max = 14) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	const lines = [];
	let cur = "";
	for (const word of words) {
		if (word.length > max) {
			if (cur) lines.push(cur);
			for (let i = 0; i < word.length; i += max) lines.push(word.slice(i, i + max));
			cur = "";
			continue;
		}
		const next = cur ? `${cur} ${word}` : word;
		if (next.length > max && cur) {
			lines.push(cur);
			cur = word;
		} else cur = next;
	}
	if (cur) lines.push(cur);
	return lines.length ? lines : [""];
}
function stackBanners(text, ink, gap) {
	const parts = wrapWords(text);
	const out = [];
	parts.forEach((part, i) => {
		if (i > 0 && gap) out.push("");
		out.push(...banner(part, ink));
	});
	return out;
}
function visualWidth(line) {
	return [...line].length;
}
function padLine(line, width) {
	const gap = width - visualWidth(line);
	return gap > 0 ? line + " ".repeat(gap) : line;
}
function frame(lines, double) {
	const w = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0);
	const h = double ? "═" : "─";
	const v = double ? "║" : "│";
	const tl = double ? "╔" : "┌";
	const tr = double ? "╗" : "┐";
	const bl = double ? "╚" : "└";
	const br = double ? "╝" : "┘";
	const bar = h.repeat(w + 2);
	return [
		tl + bar + tr,
		...lines.map((line) => `${v} ${padLine(line, w)} ${v}`),
		bl + bar + br
	];
}
function addShadow(lines, ink) {
	const width = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0) + 1;
	const src = lines.map((line) => [...padLine(line, width)]);
	const out = src.map((row) => [...row]);
	out.push(Array.from({ length: width }, () => " "));
	for (let y = 0; y < src.length; y++) for (let x = 0; x < src[y].length; x++) if (src[y][x] === ink && out[y + 1][x + 1] === " ") out[y + 1][x + 1] = "░";
	return out.map((row) => row.join("").replace(/\s+$/, ""));
}
function commentWrap(lines) {
	return [
		"/**",
		...lines.map((line) => ` * ${line}`),
		" */"
	];
}
function cat() {
	return [
		"  /\\_/\\",
		" ( o.o )  meow",
		"  > ^ <"
	];
}
function renderAscii(raw, layout) {
	const text = fold(raw);
	if (!text.trim()) return [];
	const ink = blockInk(layout);
	let lines;
	if (layout === "apilado") lines = stackBanners(text, "█", true);
	else if (layout === "onda") lines = stackBanners(text, "█", false).map((line, i) => line.trim() === "" ? "" : `${" ".repeat((Math.sin(i * .85) + 1) * 2)}` + line);
	else if (layout === "hash" || layout === "puntos" || layout === "comentario") lines = stackBanners(text, inkFor(layout) === "*" ? "*" : "#", false);
	else lines = stackBanners(text, ink, false);
	if (layout === "sombra") lines = addShadow(lines, "█");
	if (layout === "caja" || layout === "gato") lines = frame(lines, false);
	if (layout === "doble") lines = frame(lines, true);
	if (layout === "gato") lines = [...cat(), ...lines];
	if (layout === "comentario") lines = commentWrap(lines);
	return lines;
}
function paintLine(line, colorAt) {
	const runs = [];
	for (let i = 0; i < line.length; i++) {
		const ch = line[i];
		const color = ch === " " ? null : colorAt(i, ch);
		const last = runs[runs.length - 1];
		if (last && last.color === color) last.text += ch;
		else runs.push({
			text: ch,
			color
		});
	}
	return runs;
}
function colorAtFactory(mode, colors, solid, lineIndex) {
	const safe = colors.length ? colors : ["#00FF66"];
	if (mode === "solido") {
		const hex = safe[Math.min(solid, safe.length - 1)];
		return () => hex;
	}
	if (mode === "linea") return () => safe[lineIndex % safe.length];
	let n = 0;
	return () => {
		const hex = safe[n % safe.length];
		n += 1;
		return hex;
	};
}
function ansi(hex, text) {
	const { r, g, b } = hexToRgb(hex);
	return `\u001b[38;2;${r};${g};${b}m${text}\u001b[0m`;
}
function toAnsi(lines, mode, colors, solid) {
	return lines.map((line, lineIndex) => {
		const colorAt = colorAtFactory(mode, colors, solid, lineIndex);
		return paintLine(line, (i) => colorAt(i)).map((run) => run.color ? ansi(run.color, run.text) : run.text).join("");
	}).join("\n");
}
var CSS_KINDS = [
	{
		id: "boton",
		label: "BOTÓN"
	},
	{
		id: "tarjeta",
		label: "TARJETA"
	},
	{
		id: "alerta",
		label: "ALERTA"
	},
	{
		id: "insignia",
		label: "INSIGNIA"
	},
	{
		id: "campo",
		label: "CAMPO"
	},
	{
		id: "atajo",
		label: "ATAJO"
	}
];
var DEFAULT_CSS = {
	kind: "tarjeta",
	bg: 2,
	border: 0,
	accent: 1,
	fg: "auto",
	pad: 20,
	radius: 0,
	borderW: 2,
	shadow: "dura",
	uppercase: false,
	weight: 700,
	size: 14,
	tracking: 0,
	label: "EJECUTAR",
	kicker: "LAB/01",
	title: "Meow Generador",
	body: "Diseña la pieza. El HTML y el CSS salen solos."
};
var KIND_PRESET = {
	boton: {
		pad: 14,
		radius: 0,
		borderW: 2,
		uppercase: true,
		size: 13,
		tracking: 14,
		shadow: "glow"
	},
	tarjeta: {
		pad: 20,
		radius: 0,
		borderW: 2,
		uppercase: false,
		size: 14,
		tracking: 0,
		shadow: "dura"
	},
	alerta: {
		pad: 14,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 13,
		tracking: 0,
		shadow: "none"
	},
	insignia: {
		pad: 6,
		radius: 999,
		borderW: 1,
		uppercase: true,
		size: 11,
		tracking: 12,
		shadow: "none"
	},
	campo: {
		pad: 12,
		radius: 0,
		borderW: 1,
		uppercase: false,
		size: 13,
		tracking: 0,
		shadow: "none"
	},
	atajo: {
		pad: 8,
		radius: 2,
		borderW: 1,
		uppercase: true,
		size: 12,
		tracking: 8,
		shadow: "dura"
	}
};
function slot(hexes, index) {
	return parseHex(hexes[index] ?? "") ?? parseHex(hexes[0] ?? "") ?? "#000000";
}
function resolveColors(design, hexes) {
	const bg = slot(hexes, design.bg);
	const border = slot(hexes, design.border);
	const accent = slot(hexes, design.accent);
	const fg = design.fg === "negro" ? "#000000" : design.fg === "blanco" ? "#FFFFFF" : bestText(bg);
	const accentFg = bestText(accent);
	const ratio = contrastRatio(bg, fg);
	return {
		bg,
		fg,
		border,
		accent,
		accentFg,
		ratio,
		grade: grade(ratio)
	};
}
function esc(value) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
function shadowCss(kind, accent) {
	if (kind === "dura") return `4px 4px 0 ${accent}`;
	if (kind === "glow") return `0 0 18px ${accent}`;
	return "none";
}
function buildPiece(design, hexes) {
	const c = resolveColors(design, hexes);
	const track = (design.tracking / 100).toFixed(2);
	const transform = design.uppercase ? "uppercase" : "none";
	const shadow = shadowCss(design.shadow, c.accent);
	const radius = `${design.radius}px`;
	const left = design.kind === "alerta" ? Math.max(design.borderW, 4) : design.borderW;
	const shared = `.meow-ui {
  --p-bg: ${c.bg};
  --p-fg: ${c.fg};
  --p-border: ${c.border};
  --p-accent: ${c.accent};
  --p-accent-fg: ${c.accentFg};
  box-sizing: border-box;
  margin: 0;
  background: var(--p-bg);
  color: var(--p-fg);
  border-style: solid;
  border-color: var(--p-border);
  border-width: ${design.borderW}px;
  border-left-width: ${left}px;
  border-radius: ${radius};
  padding: ${design.pad}px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: ${design.size}px;
  font-weight: ${design.weight};
  letter-spacing: ${track}em;
  text-transform: ${transform};
  line-height: 1.45;
  box-shadow: ${shadow};
  transition: border-color 160ms ease, transform 160ms ease;
}
.meow-ui:hover {
  border-color: var(--p-accent);
}
.meow-ui:focus-visible {
  outline: 1px solid var(--p-accent);
  outline-offset: 3px;
}
.meow-kicker,
.meow-title,
.meow-body {
  margin: 0;
  letter-spacing: inherit;
  text-transform: inherit;
}
.meow-kicker {
  color: var(--p-accent);
  font-size: 0.78em;
  font-weight: 700;
}
.meow-title {
  font-size: 1.35em;
  font-weight: 700;
  line-height: 1.2;
}
.meow-body {
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  max-width: 38em;
}
.meow-action {
  margin-top: 0.4em;
  background: var(--p-accent);
  color: var(--p-accent-fg);
  border: ${Math.max(1, design.borderW)}px solid var(--p-border);
  border-radius: ${radius};
  padding: 0.55em 0.9em;
  font: inherit;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}
.meow-action:hover { transform: translateY(-1px); }
.meow-input {
  display: block;
  width: 100%;
  margin-top: 0.45em;
  box-sizing: border-box;
  background: transparent;
  color: inherit;
  border: 1px solid var(--p-border);
  border-radius: ${radius};
  padding: 0.55em 0.7em;
  font: inherit;
  text-transform: none;
  letter-spacing: 0;
}
.meow-input:focus { outline: 1px solid var(--p-accent); }`;
	const label = esc(design.label || "meow");
	const kicker = esc(design.kicker || "LAB");
	const title = esc(design.title || "Título");
	const body = esc(design.body || "");
	let html = "";
	if (design.kind === "boton") html = `<button class="meow-ui" type="button">${label}</button>`;
	else if (design.kind === "insignia") html = `<span class="meow-ui">${label}</span>`;
	else if (design.kind === "atajo") html = `<kbd class="meow-ui">${label}</kbd>`;
	else if (design.kind === "alerta") html = `<div class="meow-ui" role="status">
  <strong class="meow-title">${title}</strong>
  <p class="meow-body">${body}</p>
</div>`;
	else if (design.kind === "campo") html = `<label class="meow-ui">
  <span class="meow-kicker">${title}</span>
  <input class="meow-input" type="text" placeholder="${label}" />
</label>`;
	else html = `<article class="meow-ui">
  <p class="meow-kicker">${kicker}</p>
  <h2 class="meow-title">${title}</h2>
  <p class="meow-body">${body}</p>
  <button class="meow-action" type="button">${label}</button>
</article>`;
	const css = `/* Meow Generador App · ${design.kind} */\n${shared}\n`;
	return {
		html,
		css,
		grade: c.grade,
		ratio: c.ratio
	};
}
function fullDocument(html, css) {
	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Meow Generador App</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0a120b;
      padding: 24px;
    }
${css.split("\n").map((line) => line ? `    ${line}` : line).join("\n")}
  </style>
</head>
<body>
  ${html.split("\n").join("\n  ")}
</body>
</html>
`;
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		try {
			const area = document.createElement("textarea");
			area.value = text;
			area.setAttribute("readonly", "");
			area.style.position = "fixed";
			area.style.left = "-9999px";
			document.body.appendChild(area);
			area.select();
			const ok = document.execCommand("copy");
			area.remove();
			return ok;
		} catch {
			return false;
		}
	}
}
function downloadText(filename, text, type = "text/plain;charset=utf-8") {
	const blob = new Blob([text], { type });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var STORE_KEY = "meow-gen-state";
var THEME_KEY = "meow-gen-theme";
var INITIAL = {
	swatches: INITIAL_SWATCHES,
	harmony: "analoga",
	prefix: "meow",
	theme: "green",
	lab: "paleta",
	active: 1,
	asciiText: "MEOW",
	asciiLayout: "gato",
	asciiColor: true,
	asciiMode: "linea",
	asciiSolid: 3,
	css: DEFAULT_CSS
};
function isOneOf(value, options) {
	return typeof value === "string" && options.includes(value);
}
function clamp(n, min, max, fallback) {
	return Math.min(max, Math.max(min, Math.round(typeof n === "number" && Number.isFinite(n) ? n : fallback)));
}
function clip(value, fallback, max) {
	if (typeof value !== "string") return fallback;
	return value.slice(0, max);
}
function sanitizeCss(value) {
	const raw = value && typeof value === "object" ? value : {};
	return {
		kind: isOneOf(raw.kind, CSS_KINDS.map((k) => k.id)) ? raw.kind : DEFAULT_CSS.kind,
		bg: clamp(raw.bg, 0, 4, DEFAULT_CSS.bg),
		border: clamp(raw.border, 0, 4, DEFAULT_CSS.border),
		accent: clamp(raw.accent, 0, 4, DEFAULT_CSS.accent),
		fg: raw.fg === "negro" || raw.fg === "blanco" || raw.fg === "auto" ? raw.fg : "auto",
		pad: clamp(raw.pad, 4, 48, DEFAULT_CSS.pad),
		radius: clamp(raw.radius, 0, 999, DEFAULT_CSS.radius),
		borderW: clamp(raw.borderW, 0, 6, DEFAULT_CSS.borderW),
		shadow: raw.shadow === "none" || raw.shadow === "dura" || raw.shadow === "glow" ? raw.shadow : "dura",
		uppercase: Boolean(raw.uppercase),
		weight: raw.weight === 500 ? 500 : 700,
		size: clamp(raw.size, 11, 32, DEFAULT_CSS.size),
		tracking: clamp(raw.tracking, 0, 24, DEFAULT_CSS.tracking),
		label: clip(raw.label, DEFAULT_CSS.label, 42),
		kicker: clip(raw.kicker, DEFAULT_CSS.kicker, 32),
		title: clip(raw.title, DEFAULT_CSS.title, 48),
		body: clip(raw.body, DEFAULT_CSS.body, 160)
	};
}
function sanitize(raw) {
	const data = raw && typeof raw === "object" ? raw : {};
	const swatches = Array.isArray(data.swatches) ? data.swatches : [];
	return {
		swatches: INITIAL_SWATCHES.map((fallback, i) => {
			const item = swatches[i];
			const hex = item && typeof item === "object" ? parseHex(String(item.hex ?? "")) : null;
			const locked = Boolean(item && typeof item === "object" && item.locked);
			return {
				hex: hex ?? fallback.hex,
				locked
			};
		}),
		harmony: isOneOf(data.harmony, HARMONIES.map((h) => h.id)) ? data.harmony : INITIAL.harmony,
		prefix: clip(data.prefix, "meow", 24) || "meow",
		theme: isOneOf(data.theme, [
			"green",
			"amber",
			"cyan",
			"mono"
		]) ? data.theme : "green",
		lab: isOneOf(data.lab, [
			"paleta",
			"ascii",
			"css"
		]) ? data.lab : "paleta",
		active: clamp(data.active, 0, 4, 0),
		asciiText: clip(data.asciiText, "MEOW", 42),
		asciiLayout: isOneOf(data.asciiLayout, ASCII_LAYOUTS.map((l) => l.id)) ? data.asciiLayout : "gato",
		asciiColor: data.asciiColor !== false,
		asciiMode: isOneOf(data.asciiMode, [
			"solido",
			"linea",
			"caracter"
		]) ? data.asciiMode : "linea",
		asciiSolid: clamp(data.asciiSolid, 0, 4, 3),
		css: sanitizeCss(data.css)
	};
}
var LabContext = (0, import_react.createContext)(null);
function LabProvider({ children }) {
	const [state, setState] = (0, import_react.useState)({
		...INITIAL,
		help: false,
		notice: "LISTO",
		copiedId: null,
		ready: false
	});
	const stateRef = (0, import_react.useRef)(state);
	stateRef.current = state;
	const history = (0, import_react.useRef)([]);
	const copyTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let persisted = INITIAL;
		try {
			const raw = localStorage.getItem(STORE_KEY);
			if (raw) persisted = sanitize(JSON.parse(raw));
		} catch {
			persisted = INITIAL;
		}
		document.documentElement.setAttribute("data-theme", persisted.theme);
		setState((s) => ({
			...s,
			...persisted,
			ready: true
		}));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!state.ready) return;
		const { help: _help, notice: _notice, copiedId: _copied, ready: _ready, ...persisted } = state;
		localStorage.setItem(STORE_KEY, JSON.stringify(persisted));
		localStorage.setItem(THEME_KEY, persisted.theme);
		document.documentElement.setAttribute("data-theme", persisted.theme);
	}, [state]);
	const flash = (0, import_react.useCallback)((id, notice) => {
		if (copyTimer.current) window.clearTimeout(copyTimer.current);
		setState((s) => ({
			...s,
			copiedId: id,
			notice
		}));
		copyTimer.current = window.setTimeout(() => {
			setState((s) => s.copiedId === id ? {
				...s,
				copiedId: null
			} : s);
		}, 700);
	}, []);
	const copy = (0, import_react.useCallback)((id, text, notice) => {
		flash(id, notice);
		copyText(text).then((ok) => {
			if (!ok) flash(id, "NO SE PUDO COPIAR");
		});
	}, [flash]);
	const pushHistory = (swatches) => {
		history.current.push(swatches.map((s) => ({ ...s })));
		if (history.current.length > 30) history.current.shift();
	};
	const setLab = (lab) => setState((s) => ({
		...s,
		lab,
		notice: lab.toUpperCase()
	}));
	const setTheme = (theme) => setState((s) => ({
		...s,
		theme,
		notice: `TEMA ${theme.toUpperCase()}`
	}));
	const setHarmony = (harmony) => setState((s) => ({
		...s,
		harmony
	}));
	const cycleHarmony = (dir) => setState((s) => {
		const ids = HARMONIES.map((h) => h.id);
		const next = ids[(ids.indexOf(s.harmony) + dir + ids.length) % ids.length];
		return {
			...s,
			harmony: next,
			notice: `ARMONÍA ${next.toUpperCase()}`
		};
	});
	const setPrefix = (prefix) => setState((s) => ({
		...s,
		prefix: prefix.slice(0, 24)
	}));
	const setActive = (index) => setState((s) => ({
		...s,
		active: index
	}));
	const toggleLock = (index) => setState((s) => {
		const swatches = s.swatches.map((sw, i) => i === index ? {
			...sw,
			locked: !sw.locked
		} : sw);
		const locked = swatches[index].locked;
		return {
			...s,
			swatches,
			active: index,
			notice: locked ? `BLOQUEADA 0${index + 1}` : `LIBRE 0${index + 1}`
		};
	});
	const setLockAll = (locked) => setState((s) => ({
		...s,
		swatches: s.swatches.map((sw) => ({
			...sw,
			locked
		})),
		notice: locked ? "TODAS BLOQUEADAS" : "TODAS LIBRES"
	}));
	const setSwatchHex = (index, hex) => {
		const next = parseHex(hex);
		if (!next) return;
		setState((s) => {
			if (s.swatches[index].hex === next) return s;
			pushHistory(s.swatches);
			const swatches = s.swatches.map((sw, i) => i === index ? {
				hex: next,
				locked: true
			} : sw);
			return {
				...s,
				swatches,
				active: index,
				notice: `HEX 0${index + 1} · BLOQUEADA`
			};
		});
	};
	const randomize = () => setState((s) => {
		if (s.swatches.every((sw) => sw.locked)) return {
			...s,
			notice: "TODO BLOQUEADO"
		};
		pushHistory(s.swatches);
		return {
			...s,
			swatches: remix(s.swatches, s.harmony),
			notice: "PALETA NUEVA"
		};
	});
	const undo = () => {
		const prev = history.current.pop();
		if (!prev) {
			setState((s) => ({
				...s,
				notice: "NADA QUE DESHACER"
			}));
			return;
		}
		setState((s) => ({
			...s,
			swatches: prev,
			notice: "DESHECHO"
		}));
	};
	const resetPalette = () => setState((s) => {
		pushHistory(s.swatches);
		return {
			...s,
			swatches: INITIAL_SWATCHES.map((sw) => ({ ...sw })),
			harmony: "analoga",
			notice: "PALETA BASE"
		};
	});
	const setAsciiText = (asciiText) => setState((s) => ({
		...s,
		asciiText: asciiText.slice(0, 42)
	}));
	const setAsciiLayout = (asciiLayout) => setState((s) => ({
		...s,
		asciiLayout
	}));
	const setAsciiColor = (asciiColor) => setState((s) => ({
		...s,
		asciiColor,
		notice: asciiColor ? "COLOR ON" : "COLOR OFF"
	}));
	const setAsciiMode = (asciiMode) => setState((s) => ({
		...s,
		asciiMode
	}));
	const setAsciiSolid = (asciiSolid) => setState((s) => ({
		...s,
		asciiSolid
	}));
	const setKind = (kind) => setState((s) => ({
		...s,
		css: {
			...s.css,
			...KIND_PRESET[kind],
			kind
		},
		notice: `PIEZA ${kind.toUpperCase()}`
	}));
	const patchCss = (patch) => setState((s) => ({
		...s,
		css: sanitizeCss({
			...s.css,
			...patch
		})
	}));
	const toggleHelp = (open) => setState((s) => ({
		...s,
		help: open ?? !s.help
	}));
	const cssVars = () => paletteCss(stateRef.current.swatches.map((sw) => sw.hex), stateRef.current.prefix);
	const copyCssVars = () => copy("css-vars", cssVars(), "VARIABLES CSS COPIADAS");
	const copyActive = (format) => {
		const s = stateRef.current;
		const hex = s.swatches[s.active]?.hex ?? "#000000";
		const text = format === "rgb" ? formatRgb(hex) : format === "hsl" ? formatHsl(hex) : hex;
		copy(`active-${format}`, text, `COPIADO ${text}`);
	};
	const downloadPalette = () => {
		downloadText("meow-paleta.css", cssVars(), "text/css;charset=utf-8");
		setState((s) => ({
			...s,
			notice: "CSS DESCARGADO"
		}));
	};
	const asciiLines = () => renderAscii(stateRef.current.asciiText, stateRef.current.asciiLayout);
	const copyAscii = (colored) => {
		const s = stateRef.current;
		const lines = asciiLines();
		if (!lines.length) {
			setState((cur) => ({
				...cur,
				notice: "NADA QUE COPIAR"
			}));
			return;
		}
		const text = colored ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid) : lines.join("\n");
		copy(colored ? "ascii-ansi" : "ascii-plain", text, colored ? "ANSI COPIADO" : "ASCII COPIADO");
	};
	const downloadAscii = (colored) => {
		const s = stateRef.current;
		const lines = asciiLines();
		if (!lines.length) {
			setState((cur) => ({
				...cur,
				notice: "NADA QUE DESCARGAR"
			}));
			return;
		}
		const text = colored ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid) : lines.join("\n");
		downloadText(colored ? "meow-ascii-color.txt" : "meow-ascii.txt", `${text}\n`);
		setState((cur) => ({
			...cur,
			notice: colored ? "TXT ANSI" : "TXT PLANO"
		}));
	};
	const piece = () => buildPiece(stateRef.current.css, stateRef.current.swatches.map((sw) => sw.hex));
	const copyPiece = (part) => {
		const built = piece();
		const text = part === "html" ? built.html : part === "css" ? built.css : `${built.html}\n\n<style>\n${built.css}</style>\n`;
		const notice = part === "html" ? "HTML COPIADO" : part === "css" ? "CSS COPIADO" : "HTML+CSS COPIADO";
		copy(`piece-${part}`, text, notice);
	};
	const downloadPiece = () => {
		const built = piece();
		downloadText("meow-pieza.html", fullDocument(built.html, built.css), "text/html;charset=utf-8");
		setState((s) => ({
			...s,
			notice: "HTML DESCARGADO"
		}));
	};
	(0, import_react.useEffect)(() => {
		function typingTarget(target) {
			if (!(target instanceof HTMLElement)) return false;
			const tag = target.tagName;
			return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
		}
		function onKey(event) {
			const s = stateRef.current;
			if (event.key === "Escape" && s.help) {
				setState((cur) => ({
					...cur,
					help: false
				}));
				return;
			}
			if ((event.key === "?" || event.key === "F1") && !typingTarget(event.target)) {
				event.preventDefault();
				setState((cur) => ({
					...cur,
					help: !cur.help
				}));
				return;
			}
			if (event.altKey && /^[123]$/.test(event.key)) {
				event.preventDefault();
				const lab = event.key === "1" ? "paleta" : event.key === "2" ? "ascii" : "css";
				setState((cur) => ({
					...cur,
					lab,
					help: false,
					notice: lab.toUpperCase()
				}));
				return;
			}
			if (s.help || typingTarget(event.target)) return;
			if (event.metaKey || event.ctrlKey) return;
			if (s.lab === "paleta") {
				if (event.key === " " || event.key === "r" || event.key === "R") {
					event.preventDefault();
					randomize();
					return;
				}
				if (/^[1-5]$/.test(event.key)) {
					event.preventDefault();
					toggleLock(Number(event.key) - 1);
					return;
				}
				if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
					event.preventDefault();
					const dir = event.key === "ArrowRight" ? 1 : -1;
					setState((cur) => ({
						...cur,
						active: (cur.active + dir + 5) % 5
					}));
					return;
				}
				if (event.key === "Enter" || event.key === "h" || event.key === "H") {
					event.preventDefault();
					copyActive("hex");
					return;
				}
				if (event.key === "u" || event.key === "U") {
					event.preventDefault();
					copyActive("rgb");
					return;
				}
				if (event.key === "s" || event.key === "S") {
					event.preventDefault();
					copyActive("hsl");
					return;
				}
				if (event.key === "c" || event.key === "C") {
					event.preventDefault();
					copyCssVars();
					return;
				}
				if (event.key === "z" || event.key === "Z") {
					event.preventDefault();
					undo();
					return;
				}
				if (event.key === "m" || event.key === "M") {
					event.preventDefault();
					cycleHarmony(1);
				}
			} else if (s.lab === "ascii") {
				if (event.key === "c" || event.key === "C") {
					event.preventDefault();
					copyAscii(false);
				} else if (event.key === "a" || event.key === "A") {
					event.preventDefault();
					copyAscii(true);
				} else if (event.key === "d" || event.key === "D") {
					event.preventDefault();
					downloadAscii(false);
				}
			} else if (event.key === "c" || event.key === "C") {
				event.preventDefault();
				copyPiece("both");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [copy]);
	const value = {
		state,
		setLab,
		setTheme,
		setHarmony,
		cycleHarmony,
		setPrefix,
		setActive,
		toggleLock,
		setLockAll,
		setSwatchHex,
		randomize,
		undo,
		resetPalette,
		setAsciiText,
		setAsciiLayout,
		setAsciiColor,
		setAsciiMode,
		setAsciiSolid,
		setKind,
		patchCss,
		toggleHelp,
		copy,
		copyCssVars,
		copyActive,
		downloadPalette,
		copyAscii,
		downloadAscii,
		copyPiece,
		downloadPiece
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabContext.Provider, {
		value,
		children
	});
}
function useLab() {
	const ctx = (0, import_react.useContext)(LabContext);
	if (!ctx) throw new Error("useLab fuera de LabProvider");
	return ctx;
}
function AsciiPanel() {
	const lab = useLab();
	const { state } = lab;
	const lines = renderAscii(state.asciiText, state.asciiLayout);
	const colors = state.swatches.map((sw) => sw.hex);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "ASCII.SH // BANNER",
			hint: "Clic en el bloque para copiar plano",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "TEXTO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: state.asciiText,
								maxLength: 42,
								spellCheck: false,
								onChange: (event) => lab.setAsciiText(event.target.value),
								className: fieldClass,
								placeholder: "MEOW"
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pb-2 text-xs text-dim",
						children: [state.asciiText.length, "/42"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: ASCII_LAYOUTS.map((layout) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiLayout === layout.id,
						onClick: () => lab.setAsciiLayout(layout.id),
						children: layout.label
					}, layout.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiColor,
						onClick: () => lab.setAsciiColor(!state.asciiColor),
						children: state.asciiColor ? "CON COLOR" : "SIN COLOR"
					}), [
						"linea",
						"caracter",
						"solido"
					].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: state.asciiMode === mode,
						onClick: () => lab.setAsciiMode(mode),
						disabled: !state.asciiColor,
						children: mode === "linea" ? "POR LÍNEA" : mode === "caracter" ? "POR SIGNO" : "SÓLIDO"
					}, mode))]
				}),
				state.asciiColor && state.asciiMode === "solido" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: colors.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Color sólido ${index + 1}`,
						onClick: () => lab.setAsciiSolid(index),
						className: "size-11 border " + (state.asciiSolid === index ? "border-border-active" : "border-border"),
						style: { background: hex }
					}, hex + index))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
						" copiar plano",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "A" }),
						" copiar ANSI",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "D" }),
						" descargar txt"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "VISTA // COPIAR O DESCARGAR",
			hint: lines.length ? `${lines.length} líneas` : "Escribe un texto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => lab.copyAscii(false),
				className: "block w-full overflow-x-auto border border-border bg-bg p-3 text-left " + (state.copiedId === "ascii-plain" ? "meow-flash" : ""),
				children: lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-dim",
					children: "Nada que dibujar todavía."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "text-xs leading-none text-bright sm:text-sm",
					children: lines.map((line, lineIndex) => {
						if (!line) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\xA0" }, lineIndex);
						const colorAt = colorAtFactory(state.asciiMode, colors, state.asciiSolid, lineIndex);
						const runs = state.asciiColor ? paintLine(line, (i) => colorAt(i)) : [{
							text: line,
							color: null
						}];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: runs.map((run, runIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: run.color ? { color: run.color } : void 0,
							children: run.text
						}, runIndex)) }, lineIndex);
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						flash: state.copiedId === "ascii-plain",
						onClick: () => lab.copyAscii(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
							className: "size-4",
							"aria-hidden": true
						}), "COPIAR"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						flash: state.copiedId === "ascii-ansi",
						onClick: () => lab.copyAscii(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
							className: "size-4",
							"aria-hidden": true
						}), "COPIAR ANSI"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						onClick: () => lab.downloadAscii(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "size-4",
							"aria-hidden": true
						}), "TXT"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						onClick: () => lab.downloadAscii(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "size-4",
							"aria-hidden": true
						}), "TXT COLOR"]
					})
				]
			})]
		})]
	});
}
function Stage({ html, css }) {
	const host = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
		root.innerHTML = `<style>:host{display:grid;place-items:center;min-height:220px;padding:20px;box-sizing:border-box}${css}</style>${html}`;
	}, [html, css]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: "min-h-56"
	});
}
function SlotRow({ label, value, hexes, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold tracking-wide text-dim",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `${label} muestra ${index + 1}`,
				"aria-pressed": value === index,
				onClick: () => onPick(index),
				className: "size-11 border " + (value === index ? "border-border-active" : "border-border"),
				style: { background: hex }
			}, `${label}-${index}`))
		})]
	});
}
function CssPanel() {
	const lab = useLab();
	const { state, patchCss } = lab;
	const design = state.css;
	const hexes = state.swatches.map((sw) => sw.hex);
	const piece = (0, import_react.useMemo)(() => buildPiece(design, hexes), [design, hexes]);
	const colors = resolveColors(design, hexes);
	function set(key, value) {
		patchCss({ [key]: value });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "VISTA PREVIA // LA PIEZA",
				hint: `${piece.ratio.toFixed(1)}:1 ${piece.grade}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border border-border bg-bg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
						html: piece.html,
						css: piece.css
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-dim",
					children: [
						"El diseño manda. El código de abajo es exactamente esta pieza",
						piece.grade === "NO" ? " · el texto no llega a AA" : ` · contraste ${piece.grade}`,
						"."
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "CONTROLES",
				hint: "Se reescribe al vuelo",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: CSS_KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: design.kind === kind.id,
						onClick: () => lab.setKind(kind.id),
						children: kind.label
					}, kind.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
							label: "FONDO",
							value: design.bg,
							hexes,
							onPick: (bg) => set("bg", bg)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
							label: "BORDE",
							value: design.border,
							hexes,
							onPick: (border) => set("border", border)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
							label: "ACENTO",
							value: design.accent,
							hexes,
							onPick: (accent) => set("accent", accent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								["auto", "TEXTO AUTO"],
								["negro", "NEGRO"],
								["blanco", "BLANCO"]
							].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.fg === id,
								onClick: () => set("fg", id),
								children: label
							}, id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-dim",
							children: [
								"Texto resuelto ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-bright",
									children: colors.fg
								}),
								" · ",
								"acento ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-bright",
									children: colors.accentFg
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `RELLENO ${design.pad}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 4,
								max: 40,
								value: design.pad,
								onChange: (event) => set("pad", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `RADIO ${design.radius}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 32,
								value: Math.min(design.radius, 32),
								onChange: (event) => set("radius", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.radius === 999,
								onClick: () => set("radius", design.radius === 999 ? 0 : 999),
								children: "PÍLDORA"
							}), [
								["none", "SIN SOMBRA"],
								["dura", "SOMBRA DURA"],
								["glow", "GLOW"]
							].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.shadow === id,
								onClick: () => set("shadow", id),
								children: label
							}, id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `BORDE ${design.borderW}PX`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 6,
								value: design.borderW,
								onChange: (event) => set("borderW", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: `TAMAÑO ${design.size}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 11,
								max: 28,
								value: design.size,
								onChange: (event) => set("size", Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.uppercase,
								onClick: () => set("uppercase", !design.uppercase),
								children: "MAYÚSCULAS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: design.weight === 700,
								onClick: () => set("weight", design.weight === 700 ? 500 : 700),
								children: design.weight === 700 ? "NEGRITA" : "MEDIA"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: design.kind === "tarjeta" ? "BOTÓN" : "ETIQUETA",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.label,
								onChange: (event) => set("label", event.target.value),
								className: fieldClass
							})
						}),
						design.kind === "tarjeta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "KICKER",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.kicker,
								onChange: (event) => set("kicker", event.target.value),
								className: fieldClass
							})
						}) : null,
						design.kind === "tarjeta" || design.kind === "alerta" || design.kind === "campo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "TÍTULO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: design.title,
								onChange: (event) => set("title", event.target.value),
								className: fieldClass
							})
						}) : null,
						design.kind === "tarjeta" || design.kind === "alerta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "CUERPO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: design.body,
								rows: 3,
								onChange: (event) => set("body", event.target.value),
								className: fieldClass + " resize-y"
							})
						}) : null
					]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "CÓDIGO // HTML + CSS",
			hint: "Sale de la vista, no al revés",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-html",
							onClick: () => lab.copyPiece("html"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR HTML"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-css",
							onClick: () => lab.copyPiece("css"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR CSS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "piece-both",
							onClick: () => lab.copyPiece("both"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "AMBOS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: lab.downloadPiece,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "DESCARGAR HTML"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }), " copiar HTML+CSS cuando no estás escribiendo"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid min-w-0 gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright",
						children: piece.html
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "max-h-80 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-fg",
						children: piece.css
					})]
				})
			]
		})]
	});
}
function Ratio({ bg, fg, label }) {
	const ratio = contrastRatio(bg, fg);
	const mark = grade(ratio);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-center justify-between gap-2 text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-dim",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `font-bold ${mark === "NO" ? "text-dim" : mark === "AA G" ? "text-fg" : "text-bright"}`,
			children: [
				ratio.toFixed(1),
				" ",
				mark
			]
		})]
	});
}
function HexField({ index, hex }) {
	const { setSwatchHex } = useLab();
	const [draft, setDraft] = (0, import_react.useState)(hex);
	(0, import_react.useEffect)(() => setDraft(hex), [hex]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		"aria-label": `Editar hex de la muestra ${index + 1}`,
		spellCheck: false,
		value: draft,
		onChange: (event) => {
			const next = event.target.value.toUpperCase();
			setDraft(next);
			setSwatchHex(index, next);
		},
		onBlur: () => setDraft(hex),
		className: fieldClass + " font-bold tracking-wide"
	});
}
function PalettePanel() {
	const lab = useLab();
	const { state, copy } = lab;
	const hexes = state.swatches.map((sw) => sw.hex);
	const css = paletteCss(hexes, state.prefix);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "PALETA.SH // CINCO MUESTRAS",
				hint: "Clic en un valor para copiarlo",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: lab.randomize,
								title: "Aleatorizar (Espacio)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
									className: "size-4",
									"aria-hidden": true
								}), "ALEATORIZAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: lab.undo,
								title: "Deshacer (Z)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, {
									className: "size-4",
									"aria-hidden": true
								}), "DESHACER"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: () => lab.setLockAll(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "size-4",
									"aria-hidden": true
								}), "BLOQUEAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								onClick: () => lab.setLockAll(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
									className: "size-4",
									"aria-hidden": true
								}), "SOLTAR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: lab.resetPalette,
								children: "BASE"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: HARMONIES.map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: state.harmony === mode.id,
							onClick: () => lab.setHarmony(mode.id),
							children: mode.label
						}, mode.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap items-center gap-2 text-xs text-dim",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESPACIO" }),
							" aleatorizar",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1-5" }),
							" bloqueo",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ENTER" }),
							" hex",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "U" }),
							" rgb",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "S" }),
							" hsl",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
							" variables",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "Z" }),
							" deshacer",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "M" }),
							" armonía"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-5",
				children: state.swatches.map((sw, index) => {
					const ink = bestText(sw.hex);
					const active = state.active === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex min-w-0 flex-col border bg-card " + (active ? "border-border-active" : "border-border"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								lab.setActive(index);
								copy(`swatch-${index}`, sw.hex, `COPIADO ${sw.hex}`);
							},
							className: "flex h-24 items-end justify-between px-3 py-2 text-left sm:h-40",
							style: {
								background: sw.hex,
								color: ink
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-bold",
								children: ["0", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: sw.locked ? "LOCK" : "HEX"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col gap-2 p-2",
							children: [
								[
									["hex", sw.hex],
									["rgb", formatRgb(sw.hex)],
									["hsl", formatHsl(sw.hex)]
								].map(([fmt, value]) => {
									const id = `${fmt}-${index}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											lab.setActive(index);
											copy(id, value, `COPIADO ${value}`);
										},
										className: "w-full border border-transparent px-1 py-1 text-left hover:border-border " + (state.copiedId === id ? "meow-flash" : ""),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold text-dim",
											children: fmt.toUpperCase()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold break-all text-bright",
											children: value
										})]
									}, fmt);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 border-t border-border pt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ratio, {
											bg: sw.hex,
											fg: "#000000",
											label: "TEXTO NEGRO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ratio, {
											bg: sw.hex,
											fg: "#FFFFFF",
											label: "TEXTO BLANCO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-dim",
											children: [
												"IDEAL",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-bright",
													children: ink === "#000000" ? "NEGRO" : "BLANCO"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-auto flex items-center gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
										pressed: sw.locked,
										onClick: () => lab.toggleLock(index),
										title: `Bloquear muestra ${index + 1}`,
										children: [sw.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "size-4" }), sw.locked ? "FIJO" : "LIBRE"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexField, {
									index,
									hex: sw.hex
								})
							]
						})]
					}, index);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "CONTRASTE // FONDO × TEXTO",
				hint: "AA 4.5 · AAA 7 · AA G 3 texto grande",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-max border-collapse text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-dim",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 font-bold",
									children: "FONDO"
								}),
								TEXT_SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 font-bold",
									children: sample.label
								}, sample.id)),
								hexes.map((hex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
									className: "px-2 py-2 font-bold",
									children: ["0", index + 1]
								}, hex + index))
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: hexes.map((bg, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
								className: "px-2 py-2 text-left font-bold text-bright",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mr-2 inline-block size-3 border border-border align-middle",
										style: { background: bg }
									}),
									"0",
									row + 1
								]
							}), [...TEXT_SAMPLES.map((sample) => sample.hex), ...hexes].map((fg, col) => {
								const ratio = contrastRatio(bg, fg);
								const mark = grade(ratio);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-1 py-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => copy(`ratio-${row}-${col}`, `${bg} sobre ${fg} · ${ratio.toFixed(2)}:1 ${mark}`, `COPIADO ${ratio.toFixed(1)} ${mark}`),
										className: "flex w-full min-w-16 flex-col items-start px-1 py-1 hover:bg-card-hover",
										style: {
											background: bg,
											color: fg
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: mark
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ratio.toFixed(1) })]
									})
								}, `${row}-${col}`);
							})]
						}, bg + row)) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "EXPORTAR // VARIABLES CSS",
				hint: "Listas para :root",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:w-48",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "PREFIJO",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: state.prefix,
								spellCheck: false,
								onChange: (event) => lab.setPrefix(event.target.value),
								className: fieldClass
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							flash: state.copiedId === "css-vars",
							onClick: lab.copyCssVars,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), "COPIAR CSS"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: lab.downloadPalette,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "DESCARGAR .CSS"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-3 min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright",
					children: css
				})]
			})
		]
	});
}
var LABS = [
	{
		id: "paleta",
		label: "PALETA",
		key: "1"
	},
	{
		id: "ascii",
		label: "ASCII",
		key: "2"
	},
	{
		id: "css",
		label: "CSS",
		key: "3"
	}
];
var THEMES = [
	{
		id: "green",
		label: "VERDE"
	},
	{
		id: "amber",
		label: "ÁMBAR"
	},
	{
		id: "cyan",
		label: "CIAN"
	},
	{
		id: "mono",
		label: "MONO"
	}
];
function Clock() {
	const [now, setNow] = (0, import_react.useState)("--:--:--");
	(0, import_react.useEffect)(() => {
		const tick = () => setNow((/* @__PURE__ */ new Date()).toLocaleTimeString("es-MX", {
			hour12: false,
			timeZone: "America/Mexico_City"
		}));
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-bright",
		children: [now, " CDMX"]
	});
}
function Shell() {
	const lab = useLab();
	const { state } = lab;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scanlines",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "vignette",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-3 py-4 sm:px-4 sm:py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col border border-border bg-bg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex flex-wrap items-center gap-3 border-b border-border bg-status px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									"aria-hidden": true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-dim" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-fg" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-accent" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "min-w-0 text-xs font-bold text-bright sm:text-sm",
									children: ["meow@generador — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-accent",
										children: "MEOW GENERADOR APP"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "ml-auto hidden text-xs text-dim sm:block",
									children: "TUI_ENGINE · paleta / ascii / css"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border px-3 py-4 sm:px-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-accent",
											children: "root@meow-lab:~$ ./generador"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "mt-1 text-xl font-bold tracking-wide text-bright sm:text-2xl",
											children: "MEOW GENERADOR APP"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 max-w-xl text-sm text-fg",
											children: "Cinco muestras con candado, contraste y variables CSS. ASCII con o sin color. La pieza se diseña y el HTML aparece."
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "hidden text-xs leading-none text-fg md:block",
									"aria-hidden": true,
									children: `  /\\_/\\
 ( o.o )
  > ^ <`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "mt-4 flex flex-wrap gap-2",
								"aria-label": "Laboratorios",
								children: [LABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									pressed: state.lab === item.id,
									onClick: () => lab.setLab(item.id),
									children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-dim",
										children: ["ALT+", item.key]
									})]
								}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									onClick: () => lab.toggleHelp(true),
									children: ["ATAJOS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-dim",
										children: "?"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
							className: "min-w-0 flex-1 bg-card p-3 sm:p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sr-only",
									"aria-live": "polite",
									children: state.notice
								}),
								state.lab === "paleta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PalettePanel, {}) : null,
								state.lab === "ascii" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AsciiPanel, {}) : null,
								state.lab === "css" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssPanel, {}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-status px-3 py-2 text-xs text-dim",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-fg",
								children: ["STATUS 200 · ", state.notice]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex gap-1",
										children: THEMES.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => lab.setTheme(theme.id),
											className: "min-h-11 px-2 font-bold " + (state.theme === theme.id ? "text-accent" : "text-dim hover:text-bright"),
											children: theme.label
										}, theme.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-accent",
										children: "MEOW v1.0"
									})
								]
							})]
						})
					]
				})
			}),
			state.help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-3 sm:items-center",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "help-title",
				onClick: () => lab.toggleHelp(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-full w-full max-w-lg overflow-auto border border-border-active bg-card p-4",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "help-title",
							className: "text-sm font-bold text-bright",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "> "
							}), "ATAJOS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-sm text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ALT" }),
									" + ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "2" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "3" }),
									" cambiar laboratorio"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESPACIO" }),
									" / ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "R" }),
									" aleatorizar lo que no esté bloqueado"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "1-5" }),
									" bloqueo · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "←" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "→" }),
									" muestra activa"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ENTER" }),
									" hex · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "U" }),
									" rgb · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "S" }),
									" hsl · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" variables"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "Z" }),
									" deshacer · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "M" }),
									" siguiente armonía"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"ASCII: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" plano · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "A" }),
									" ANSI · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "D" }),
									" txt"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"CSS: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "C" }),
									" copia HTML y CSS juntos"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kbd, { children: "ESC" }), " cierra esto"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								onClick: () => lab.toggleHelp(false),
								children: "CERRAR"
							})
						})
					]
				})
			}) : null
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {}) });
}
//#endregion
export { Home as component };
