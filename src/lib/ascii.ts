import { hexToRgb } from "@/lib/color";

export type AsciiLayout =
  | "bloques"
  | "hash"
  | "puntos"
  | "sombra"
  | "caja"
  | "doble"
  | "gato"
  | "comentario"
  | "apilado"
  | "onda";

export type AsciiColorMode = "solido" | "linea" | "caracter";

export const ASCII_LAYOUTS: { id: AsciiLayout; label: string }[] = [
  { id: "bloques", label: "BLOQUES" },
  { id: "hash", label: "HASH" },
  { id: "puntos", label: "PUNTOS" },
  { id: "sombra", label: "SOMBRA" },
  { id: "caja", label: "CAJA" },
  { id: "doble", label: "DOBLE" },
  { id: "gato", label: "GATO" },
  { id: "comentario", label: "COMENTARIO" },
  { id: "apilado", label: "APILADO" },
  { id: "onda", label: "ONDA" },
];

const FONT: Record<string, string> = {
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
  ",": "0000000000001000010001000",
};

function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}

function glyphRows(ch: string): string[] {
  const bits = FONT[ch] ?? FONT["?"];
  return [0, 1, 2, 3, 4].map((i) => bits.slice(i * 5, i * 5 + 5));
}

function inkFor(layout: AsciiLayout): string {
  if (layout === "hash" || layout === "comentario") return "#";
  if (layout === "puntos") return "*";
  return "#";
}

function blockInk(layout: AsciiLayout): string {
  if (layout === "hash" || layout === "comentario") return "#";
  if (layout === "puntos") return "*";
  return "█";
}

function banner(text: string, ink: string): string[] {
  const rows = ["", "", "", "", ""];
  for (const ch of text) {
    const g = glyphRows(ch);
    for (let r = 0; r < 5; r++) {
      rows[r] += g[r].replace(/1/g, ink).replace(/0/g, " ") + " ";
    }
  }
  return rows.map((line) => line.replace(/\s+$/, ""));
}

function wrapWords(text: string, max = 14): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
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

function stackBanners(text: string, ink: string, gap: boolean): string[] {
  const parts = wrapWords(text);
  const out: string[] = [];
  parts.forEach((part, i) => {
    if (i > 0 && gap) out.push("");
    out.push(...banner(part, ink));
  });
  return out;
}

function visualWidth(line: string): number {
  return [...line].length;
}

function padLine(line: string, width: number): string {
  const gap = width - visualWidth(line);
  return gap > 0 ? line + " ".repeat(gap) : line;
}

function frame(lines: string[], double: boolean): string[] {
  const w = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0);
  const h = double ? "═" : "─";
  const v = double ? "║" : "│";
  const tl = double ? "╔" : "┌";
  const tr = double ? "╗" : "┐";
  const bl = double ? "╚" : "└";
  const br = double ? "╝" : "┘";
  const bar = h.repeat(w + 2);
  return [tl + bar + tr, ...lines.map((line) => `${v} ${padLine(line, w)} ${v}`), bl + bar + br];
}

function addShadow(lines: string[], ink: string): string[] {
  const width = lines.reduce((m, line) => Math.max(m, visualWidth(line)), 0) + 1;
  const src = lines.map((line) => [...padLine(line, width)]);
  const out = src.map((row) => [...row]);
  out.push(Array.from({ length: width }, () => " "));
  for (let y = 0; y < src.length; y++) {
    for (let x = 0; x < src[y].length; x++) {
      if (src[y][x] === ink && out[y + 1][x + 1] === " ") out[y + 1][x + 1] = "░";
    }
  }
  return out.map((row) => row.join("").replace(/\s+$/, ""));
}

function commentWrap(lines: string[]): string[] {
  const body = lines.map((line) => ` * ${line}`);
  return ["/**", ...body, " */"];
}

function cat(): string[] {
  return ["  /\\_/\\", " ( o.o )  meow", "  > ^ <"];
}

export function renderAscii(raw: string, layout: AsciiLayout): string[] {
  const text = fold(raw);
  if (!text.trim()) return [];
  const ink = blockInk(layout);
  let lines: string[];
  if (layout === "apilado") lines = stackBanners(text, "█", true);
  else if (layout === "onda") {
    lines = stackBanners(text, "█", false).map((line, i) =>
      line.trim() === "" ? "" : `${" ".repeat((Math.sin(i * 0.85) + 1) * 2)}` + line,
    );
  } else if (layout === "hash" || layout === "puntos" || layout === "comentario") {
    lines = stackBanners(text, inkFor(layout) === "*" ? "*" : "#", false);
  } else lines = stackBanners(text, ink, false);

  if (layout === "sombra") lines = addShadow(lines, "█");
  if (layout === "caja" || layout === "gato") lines = frame(lines, false);
  if (layout === "doble") lines = frame(lines, true);
  if (layout === "gato") lines = [...cat(), ...lines];
  if (layout === "comentario") lines = commentWrap(lines);
  return lines;
}

export type Run = { text: string; color: string | null };

export function paintLine(line: string, colorAt: (index: number, ch: string) => string | null): Run[] {
  const runs: Run[] = [];
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const color = ch === " " ? null : colorAt(i, ch);
    const last = runs[runs.length - 1];
    if (last && last.color === color) last.text += ch;
    else runs.push({ text: ch, color });
  }
  return runs;
}

export function colorAtFactory(
  mode: AsciiColorMode,
  colors: string[],
  solid: number,
  lineIndex: number,
): (index: number) => string | null {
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

function ansi(hex: string, text: string): string {
  const { r, g, b } = hexToRgb(hex);
  return `\u001b[38;2;${r};${g};${b}m${text}\u001b[0m`;
}

export function toAnsi(lines: string[], mode: AsciiColorMode, colors: string[], solid: number): string {
  return lines
    .map((line, lineIndex) => {
      const colorAt = colorAtFactory(mode, colors, solid, lineIndex);
      return paintLine(line, (i) => colorAt(i))
        .map((run) => (run.color ? ansi(run.color, run.text) : run.text))
        .join("");
    })
    .join("\n");
}
