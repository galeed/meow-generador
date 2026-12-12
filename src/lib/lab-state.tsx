import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  HARMONIES,
  INITIAL_SWATCHES,
  paletteCss,
  parseHex,
  remix,
  formatHsl,
  formatRgb,
  type Harmony,
  type Swatch,
} from "@/lib/color";
import { ASCII_LAYOUTS, toAnsi, renderAscii, type AsciiColorMode, type AsciiLayout } from "@/lib/ascii";
import { CSS_KINDS, DEFAULT_CSS, KIND_PRESET, buildPiece, fullDocument, type CssDesign, type CssKind } from "@/lib/css-studio";
import { copyText, downloadText } from "@/lib/clipboard";

export type LabId = "paleta" | "ascii" | "css";
export type ThemeId = "green" | "amber" | "cyan" | "mono";

const STORE_KEY = "meow-gen-state";
const THEME_KEY = "meow-gen-theme";

type Persisted = {
  swatches: Swatch[];
  harmony: Harmony;
  prefix: string;
  theme: ThemeId;
  lab: LabId;
  active: number;
  asciiText: string;
  asciiLayout: AsciiLayout;
  asciiColor: boolean;
  asciiMode: AsciiColorMode;
  asciiSolid: number;
  css: CssDesign;
};

type State = Persisted & {
  help: boolean;
  notice: string;
  copiedId: string | null;
  ready: boolean;
};

const INITIAL: Persisted = {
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
  css: DEFAULT_CSS,
};

function isOneOf<T extends string>(value: unknown, options: readonly T[]): value is T {
  return typeof value === "string" && (options as readonly string[]).includes(value);
}

function clamp(n: unknown, min: number, max: number, fallback: number): number {
  const v = typeof n === "number" && Number.isFinite(n) ? n : fallback;
  return Math.min(max, Math.max(min, Math.round(v)));
}

function clip(value: unknown, fallback: string, max: number): string {
  if (typeof value !== "string") return fallback;
  return value.slice(0, max);
}

function sanitizeCss(value: unknown): CssDesign {
  const raw = (value && typeof value === "object" ? value : {}) as Partial<CssDesign>;
  const kind = isOneOf(raw.kind, CSS_KINDS.map((k) => k.id)) ? raw.kind : DEFAULT_CSS.kind;
  return {
    kind,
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
    body: clip(raw.body, DEFAULT_CSS.body, 160),
  };
}

function sanitize(raw: unknown): Persisted {
  const data = (raw && typeof raw === "object" ? raw : {}) as Partial<Persisted>;
  const swatches = Array.isArray(data.swatches) ? data.swatches : [];
  const next = INITIAL_SWATCHES.map((fallback, i) => {
    const item = swatches[i];
    const hex = item && typeof item === "object" ? parseHex(String((item as Swatch).hex ?? "")) : null;
    const locked = Boolean(item && typeof item === "object" && (item as Swatch).locked);
    return { hex: hex ?? fallback.hex, locked };
  });
  return {
    swatches: next,
    harmony: isOneOf(data.harmony, HARMONIES.map((h) => h.id)) ? data.harmony : INITIAL.harmony,
    prefix: clip(data.prefix, "meow", 24) || "meow",
    theme: isOneOf(data.theme, ["green", "amber", "cyan", "mono"] as const) ? data.theme : "green",
    lab: isOneOf(data.lab, ["paleta", "ascii", "css"] as const) ? data.lab : "paleta",
    active: clamp(data.active, 0, 4, 0),
    asciiText: clip(data.asciiText, "MEOW", 42),
    asciiLayout: isOneOf(data.asciiLayout, ASCII_LAYOUTS.map((l) => l.id)) ? data.asciiLayout : "gato",
    asciiColor: data.asciiColor !== false,
    asciiMode: isOneOf(data.asciiMode, ["solido", "linea", "caracter"] as const) ? data.asciiMode : "linea",
    asciiSolid: clamp(data.asciiSolid, 0, 4, 3),
    css: sanitizeCss(data.css),
  };
}

type LabContextValue = {
  state: State;
  setLab: (lab: LabId) => void;
  setTheme: (theme: ThemeId) => void;
  setHarmony: (harmony: Harmony) => void;
  cycleHarmony: (dir: 1 | -1) => void;
  setPrefix: (prefix: string) => void;
  setActive: (index: number) => void;
  toggleLock: (index: number) => void;
  setLockAll: (locked: boolean) => void;
  setSwatchHex: (index: number, hex: string) => void;
  randomize: () => void;
  undo: () => void;
  resetPalette: () => void;
  setAsciiText: (text: string) => void;
  setAsciiLayout: (layout: AsciiLayout) => void;
  setAsciiColor: (on: boolean) => void;
  setAsciiMode: (mode: AsciiColorMode) => void;
  setAsciiSolid: (index: number) => void;
  setKind: (kind: CssKind) => void;
  patchCss: (patch: Partial<CssDesign>) => void;
  toggleHelp: (open?: boolean) => void;
  copy: (id: string, text: string, notice: string) => void;
  copyCssVars: () => void;
  copyActive: (format: "hex" | "rgb" | "hsl") => void;
  downloadPalette: () => void;
  copyAscii: (colored: boolean) => void;
  downloadAscii: (colored: boolean) => void;
  copyPiece: (part: "html" | "css" | "both") => void;
  downloadPiece: () => void;
};

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({
    ...INITIAL,
    help: false,
    notice: "LISTO",
    copiedId: null,
    ready: false,
  });
  const stateRef = useRef(state);
  stateRef.current = state;
  const history = useRef<Swatch[][]>([]);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    let persisted: Persisted = INITIAL;
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) persisted = sanitize(JSON.parse(raw));
    } catch {
      persisted = INITIAL;
    }
    document.documentElement.setAttribute("data-theme", persisted.theme);
    setState((s) => ({ ...s, ...persisted, ready: true }));
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    const { help: _help, notice: _notice, copiedId: _copied, ready: _ready, ...persisted } = state;
    localStorage.setItem(STORE_KEY, JSON.stringify(persisted));
    localStorage.setItem(THEME_KEY, persisted.theme);
    document.documentElement.setAttribute("data-theme", persisted.theme);
  }, [state]);

  const flash = useCallback((id: string, notice: string) => {
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    setState((s) => ({ ...s, copiedId: id, notice }));
    copyTimer.current = window.setTimeout(() => {
      setState((s) => (s.copiedId === id ? { ...s, copiedId: null } : s));
    }, 700);
  }, []);

  const copy = useCallback(
    (id: string, text: string, notice: string) => {
      flash(id, notice);
      void copyText(text).then((ok) => {
        if (!ok) flash(id, "NO SE PUDO COPIAR");
      });
    },
    [flash],
  );

  const pushHistory = (swatches: Swatch[]) => {
    history.current.push(swatches.map((s) => ({ ...s })));
    if (history.current.length > 30) history.current.shift();
  };

  const setLab = (lab: LabId) => setState((s) => ({ ...s, lab, notice: lab.toUpperCase() }));
  const setTheme = (theme: ThemeId) => setState((s) => ({ ...s, theme, notice: `TEMA ${theme.toUpperCase()}` }));
  const setHarmony = (harmony: Harmony) => setState((s) => ({ ...s, harmony }));
  const cycleHarmony = (dir: 1 | -1) =>
    setState((s) => {
      const ids = HARMONIES.map((h) => h.id);
      const i = ids.indexOf(s.harmony);
      const next = ids[(i + dir + ids.length) % ids.length];
      return { ...s, harmony: next, notice: `ARMONÍA ${next.toUpperCase()}` };
    });
  const setPrefix = (prefix: string) => setState((s) => ({ ...s, prefix: prefix.slice(0, 24) }));
  const setActive = (index: number) => setState((s) => ({ ...s, active: index }));

  const toggleLock = (index: number) =>
    setState((s) => {
      const swatches = s.swatches.map((sw, i) => (i === index ? { ...sw, locked: !sw.locked } : sw));
      const locked = swatches[index].locked;
      return { ...s, swatches, active: index, notice: locked ? `BLOQUEADA 0${index + 1}` : `LIBRE 0${index + 1}` };
    });

  const setLockAll = (locked: boolean) =>
    setState((s) => ({
      ...s,
      swatches: s.swatches.map((sw) => ({ ...sw, locked })),
      notice: locked ? "TODAS BLOQUEADAS" : "TODAS LIBRES",
    }));

  const setSwatchHex = (index: number, hex: string) => {
    const next = parseHex(hex);
    if (!next) return;
    setState((s) => {
      if (s.swatches[index].hex === next) return s;
      pushHistory(s.swatches);
      const swatches = s.swatches.map((sw, i) => (i === index ? { hex: next, locked: true } : sw));
      return { ...s, swatches, active: index, notice: `HEX 0${index + 1} · BLOQUEADA` };
    });
  };

  const randomize = () =>
    setState((s) => {
      if (s.swatches.every((sw) => sw.locked)) return { ...s, notice: "TODO BLOQUEADO" };
      pushHistory(s.swatches);
      return { ...s, swatches: remix(s.swatches, s.harmony), notice: "PALETA NUEVA" };
    });

  const undo = () => {
    const prev = history.current.pop();
    if (!prev) {
      setState((s) => ({ ...s, notice: "NADA QUE DESHACER" }));
      return;
    }
    setState((s) => ({ ...s, swatches: prev, notice: "DESHECHO" }));
  };

  const resetPalette = () =>
    setState((s) => {
      pushHistory(s.swatches);
      return { ...s, swatches: INITIAL_SWATCHES.map((sw) => ({ ...sw })), harmony: "analoga", notice: "PALETA BASE" };
    });

  const setAsciiText = (asciiText: string) => setState((s) => ({ ...s, asciiText: asciiText.slice(0, 42) }));
  const setAsciiLayout = (asciiLayout: AsciiLayout) => setState((s) => ({ ...s, asciiLayout }));
  const setAsciiColor = (asciiColor: boolean) => setState((s) => ({ ...s, asciiColor, notice: asciiColor ? "COLOR ON" : "COLOR OFF" }));
  const setAsciiMode = (asciiMode: AsciiColorMode) => setState((s) => ({ ...s, asciiMode }));
  const setAsciiSolid = (asciiSolid: number) => setState((s) => ({ ...s, asciiSolid }));

  const setKind = (kind: CssKind) =>
    setState((s) => ({ ...s, css: { ...s.css, ...KIND_PRESET[kind], kind }, notice: `PIEZA ${kind.toUpperCase()}` }));

  const patchCss = (patch: Partial<CssDesign>) => setState((s) => ({ ...s, css: sanitizeCss({ ...s.css, ...patch }) }));

  const toggleHelp = (open?: boolean) => setState((s) => ({ ...s, help: open ?? !s.help }));

  const cssVars = () => paletteCss(stateRef.current.swatches.map((sw) => sw.hex), stateRef.current.prefix);

  const copyCssVars = () => copy("css-vars", cssVars(), "VARIABLES CSS COPIADAS");

  const copyActive = (format: "hex" | "rgb" | "hsl") => {
    const s = stateRef.current;
    const hex = s.swatches[s.active]?.hex ?? "#000000";
    const text = format === "rgb" ? formatRgb(hex) : format === "hsl" ? formatHsl(hex) : hex;
    copy(`active-${format}`, text, `COPIADO ${text}`);
  };

  const downloadPalette = () => {
    downloadText("meow-paleta.css", cssVars(), "text/css;charset=utf-8");
    setState((s) => ({ ...s, notice: "CSS DESCARGADO" }));
  };

  const asciiLines = () => renderAscii(stateRef.current.asciiText, stateRef.current.asciiLayout);

  const copyAscii = (colored: boolean) => {
    const s = stateRef.current;
    const lines = asciiLines();
    if (!lines.length) {
      setState((cur) => ({ ...cur, notice: "NADA QUE COPIAR" }));
      return;
    }
    const text = colored
      ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid)
      : lines.join("\n");
    copy(colored ? "ascii-ansi" : "ascii-plain", text, colored ? "ANSI COPIADO" : "ASCII COPIADO");
  };

  const downloadAscii = (colored: boolean) => {
    const s = stateRef.current;
    const lines = asciiLines();
    if (!lines.length) {
      setState((cur) => ({ ...cur, notice: "NADA QUE DESCARGAR" }));
      return;
    }
    const text = colored
      ? toAnsi(lines, s.asciiMode, s.swatches.map((sw) => sw.hex), s.asciiSolid)
      : lines.join("\n");
    downloadText(colored ? "meow-ascii-color.txt" : "meow-ascii.txt", `${text}\n`);
    setState((cur) => ({ ...cur, notice: colored ? "TXT ANSI" : "TXT PLANO" }));
  };

  const piece = () => buildPiece(stateRef.current.css, stateRef.current.swatches.map((sw) => sw.hex));

  const copyPiece = (part: "html" | "css" | "both") => {
    const built = piece();
    const text = part === "html" ? built.html : part === "css" ? built.css : `${built.html}\n\n<style>\n${built.css}</style>\n`;
    const notice = part === "html" ? "HTML COPIADO" : part === "css" ? "CSS COPIADO" : "HTML+CSS COPIADO";
    copy(`piece-${part}`, text, notice);
  };

  const downloadPiece = () => {
    const built = piece();
    downloadText("meow-pieza.html", fullDocument(built.html, built.css), "text/html;charset=utf-8");
    setState((s) => ({ ...s, notice: "HTML DESCARGADO" }));
  };

  useEffect(() => {
    function typingTarget(target: EventTarget | null): boolean {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
    }

    function onKey(event: KeyboardEvent) {
      const s = stateRef.current;
      if (event.key === "Escape" && s.help) {
        setState((cur) => ({ ...cur, help: false }));
        return;
      }
      if ((event.key === "?" || event.key === "F1") && !typingTarget(event.target)) {
        event.preventDefault();
        setState((cur) => ({ ...cur, help: !cur.help }));
        return;
      }
      if (event.altKey && /^[123]$/.test(event.key)) {
        event.preventDefault();
        const lab: LabId = event.key === "1" ? "paleta" : event.key === "2" ? "ascii" : "css";
        setState((cur) => ({ ...cur, lab, help: false, notice: lab.toUpperCase() }));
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
          setState((cur) => ({ ...cur, active: (cur.active + dir + 5) % 5 }));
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

  const value: LabContextValue = {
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
    downloadPiece,
  };

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab(): LabContextValue {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error("useLab fuera de LabProvider");
  return ctx;
}
