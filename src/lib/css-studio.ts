import { bestText, contrastRatio, grade, parseHex, type Grade } from "@/lib/color";

export type CssKind = "boton" | "tarjeta" | "alerta" | "insignia" | "campo" | "atajo";

export type CssDesign = {
  kind: CssKind;
  bg: number;
  border: number;
  accent: number;
  fg: "auto" | "negro" | "blanco";
  pad: number;
  radius: number;
  borderW: number;
  shadow: "none" | "dura" | "glow";
  uppercase: boolean;
  weight: 500 | 700;
  size: number;
  tracking: number;
  label: string;
  kicker: string;
  title: string;
  body: string;
};

export const CSS_KINDS: { id: CssKind; label: string }[] = [
  { id: "boton", label: "BOTÓN" },
  { id: "tarjeta", label: "TARJETA" },
  { id: "alerta", label: "ALERTA" },
  { id: "insignia", label: "INSIGNIA" },
  { id: "campo", label: "CAMPO" },
  { id: "atajo", label: "ATAJO" },
];

export const DEFAULT_CSS: CssDesign = {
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
  body: "Diseña la pieza. El HTML y el CSS salen solos.",
};

export const KIND_PRESET: Record<CssKind, Partial<CssDesign>> = {
  boton: { pad: 14, radius: 0, borderW: 2, uppercase: true, size: 13, tracking: 14, shadow: "glow" },
  tarjeta: { pad: 20, radius: 0, borderW: 2, uppercase: false, size: 14, tracking: 0, shadow: "dura" },
  alerta: { pad: 14, radius: 0, borderW: 1, uppercase: false, size: 13, tracking: 0, shadow: "none" },
  insignia: { pad: 6, radius: 999, borderW: 1, uppercase: true, size: 11, tracking: 12, shadow: "none" },
  campo: { pad: 12, radius: 0, borderW: 1, uppercase: false, size: 13, tracking: 0, shadow: "none" },
  atajo: { pad: 8, radius: 2, borderW: 1, uppercase: true, size: 12, tracking: 8, shadow: "dura" },
};

function slot(hexes: string[], index: number): string {
  return parseHex(hexes[index] ?? "") ?? parseHex(hexes[0] ?? "") ?? "#000000";
}

export function resolveColors(design: CssDesign, hexes: string[]) {
  const bg = slot(hexes, design.bg);
  const border = slot(hexes, design.border);
  const accent = slot(hexes, design.accent);
  const fg = design.fg === "negro" ? "#000000" : design.fg === "blanco" ? "#FFFFFF" : bestText(bg);
  const accentFg = bestText(accent);
  const ratio = contrastRatio(bg, fg);
  return { bg, fg, border, accent, accentFg, ratio, grade: grade(ratio) as Grade };
}

function esc(value: string): string {
  return value
    .replaceAll("&", "&" + "amp;")
    .replaceAll("<", "&" + "lt;")
    .replaceAll(">", "&" + "gt;")
    .replaceAll('"', "&" + "quot;");
}

function shadowCss(kind: CssDesign["shadow"], accent: string): string {
  if (kind === "dura") return `4px 4px 0 ${accent}`;
  if (kind === "glow") return `0 0 18px ${accent}`;
  return "none";
}

export function buildPiece(design: CssDesign, hexes: string[]): { html: string; css: string; grade: Grade; ratio: number } {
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
  if (design.kind === "boton") {
    html = `<button class="meow-ui" type="button">${label}</button>`;
  } else if (design.kind === "insignia") {
    html = `<span class="meow-ui">${label}</span>`;
  } else if (design.kind === "atajo") {
    html = `<kbd class="meow-ui">${label}</kbd>`;
  } else if (design.kind === "alerta") {
    html = `<div class="meow-ui" role="status">
  <strong class="meow-title">${title}</strong>
  <p class="meow-body">${body}</p>
</div>`;
  } else if (design.kind === "campo") {
    html = `<label class="meow-ui">
  <span class="meow-kicker">${title}</span>
  <input class="meow-input" type="text" placeholder="${label}" />
</label>`;
  } else {
    html = `<article class="meow-ui">
  <p class="meow-kicker">${kicker}</p>
  <h2 class="meow-title">${title}</h2>
  <p class="meow-body">${body}</p>
  <button class="meow-action" type="button">${label}</button>
</article>`;
  }

  const css = `/* Meow Generador App · ${design.kind} */\n${shared}\n`;
  return { html, css, grade: c.grade, ratio: c.ratio };
}

export function fullDocument(html: string, css: string): string {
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
${css
  .split("\n")
  .map((line) => (line ? `    ${line}` : line))
  .join("\n")}
  </style>
</head>
<body>
  ${html.split("\n").join("\n  ")}
</body>
</html>
`;
}
