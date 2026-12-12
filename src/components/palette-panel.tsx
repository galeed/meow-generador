import { useEffect, useState } from "react";
import { Lock, LockOpen, Dices, Copy, Download, Undo2 } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { useLab } from "@/lib/lab-state";
import {
  HARMONIES,
  TEXT_SAMPLES,
  bestText,
  contrastRatio,
  formatHsl,
  formatRgb,
  grade,
  paletteCss,
} from "@/lib/color";

function Ratio({ bg, fg, label }: { bg: string; fg: string; label: string }) {
  const ratio = contrastRatio(bg, fg);
  const mark = grade(ratio);
  const tone = mark === "NO" ? "text-dim" : mark === "AA G" ? "text-fg" : "text-bright";
  return (
    <p className="flex items-center justify-between gap-2 text-xs">
      <span className="text-dim">{label}</span>
      <span className={`font-bold ${tone}`}>
        {ratio.toFixed(1)} {mark}
      </span>
    </p>
  );
}

function HexField({ index, hex }: { index: number; hex: string }) {
  const { setSwatchHex } = useLab();
  const [draft, setDraft] = useState(hex);
  useEffect(() => setDraft(hex), [hex]);
  return (
    <input
      aria-label={`Editar hex de la muestra ${index + 1}`}
      spellCheck={false}
      value={draft}
      onChange={(event) => {
        const next = event.target.value.toUpperCase();
        setDraft(next);
        setSwatchHex(index, next);
      }}
      onBlur={() => setDraft(hex)}
      className={fieldClass + " font-bold tracking-wide"}
    />
  );
}

export function PalettePanel() {
  const lab = useLab();
  const { state, copy } = lab;
  const hexes = state.swatches.map((sw) => sw.hex);
  const css = paletteCss(hexes, state.prefix);

  return (
    <div className="space-y-3">
      <Panel title="PALETA.SH // CINCO MUESTRAS" hint="Clic en un valor para copiarlo">
        <div className="flex flex-wrap items-center gap-2">
          <Btn onClick={lab.randomize} title="Aleatorizar (Espacio)">
            <Dices className="size-4" aria-hidden />
            ALEATORIZAR
          </Btn>
          <Btn onClick={lab.undo} title="Deshacer (Z)">
            <Undo2 className="size-4" aria-hidden />
            DESHACER
          </Btn>
          <Btn onClick={() => lab.setLockAll(true)}>
            <Lock className="size-4" aria-hidden />
            BLOQUEAR
          </Btn>
          <Btn onClick={() => lab.setLockAll(false)}>
            <LockOpen className="size-4" aria-hidden />
            SOLTAR
          </Btn>
          <Btn onClick={lab.resetPalette}>BASE</Btn>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {HARMONIES.map((mode) => (
            <Btn key={mode.id} pressed={state.harmony === mode.id} onClick={() => lab.setHarmony(mode.id)}>
              {mode.label}
            </Btn>
          ))}
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>ESPACIO</Kbd> aleatorizar
          <Kbd>1-5</Kbd> bloqueo
          <Kbd>ENTER</Kbd> hex
          <Kbd>U</Kbd> rgb
          <Kbd>S</Kbd> hsl
          <Kbd>C</Kbd> variables
          <Kbd>Z</Kbd> deshacer
          <Kbd>M</Kbd> armonía
        </p>
      </Panel>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {state.swatches.map((sw, index) => {
          const ink = bestText(sw.hex);
          const active = state.active === index;
          return (
            <article
              key={index}
              className={
                "flex min-w-0 flex-col border bg-card " +
                (active ? "border-border-active" : "border-border")
              }
            >
              <button
                type="button"
                onClick={() => {
                  lab.setActive(index);
                  copy(`swatch-${index}`, sw.hex, `COPIADO ${sw.hex}`);
                }}
                className="flex h-24 items-end justify-between px-3 py-2 text-left sm:h-40"
                style={{ background: sw.hex, color: ink }}
              >
                <span className="text-sm font-bold">0{index + 1}</span>
                <span className="text-xs font-bold">{sw.locked ? "LOCK" : "HEX"}</span>
              </button>
              <div className="flex flex-1 flex-col gap-2 p-2">
                {(
                  [
                    ["hex", sw.hex],
                    ["rgb", formatRgb(sw.hex)],
                    ["hsl", formatHsl(sw.hex)],
                  ] as const
                ).map(([fmt, value]) => {
                  const id = `${fmt}-${index}`;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => {
                        lab.setActive(index);
                        copy(id, value, `COPIADO ${value}`);
                      }}
                      className={
                        "w-full border border-transparent px-1 py-1 text-left hover:border-border " +
                        (state.copiedId === id ? "meow-flash" : "")
                      }
                    >
                      <span className="block text-xs font-bold text-dim">{fmt.toUpperCase()}</span>
                      <span className="block text-xs font-bold break-all text-bright">{value}</span>
                    </button>
                  );
                })}
                <div className="space-y-1 border-t border-border pt-2">
                  <Ratio bg={sw.hex} fg="#000000" label="TEXTO NEGRO" />
                  <Ratio bg={sw.hex} fg="#FFFFFF" label="TEXTO BLANCO" />
                  <p className="text-xs text-dim">
                    IDEAL{" "}
                    <span className="font-bold text-bright">{ink === "#000000" ? "NEGRO" : "BLANCO"}</span>
                  </p>
                </div>
                <div className="mt-auto flex items-center gap-2">
                  <Btn pressed={sw.locked} onClick={() => lab.toggleLock(index)} title={`Bloquear muestra ${index + 1}`}>
                    {sw.locked ? <Lock className="size-4" /> : <LockOpen className="size-4" />}
                    {sw.locked ? "FIJO" : "LIBRE"}
                  </Btn>
                </div>
                <HexField index={index} hex={sw.hex} />
              </div>
            </article>
          );
        })}
      </div>

      <Panel title="CONTRASTE // FONDO × TEXTO" hint="AA 4.5 · AAA 7 · AA G 3 texto grande">
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-max border-collapse text-left text-xs">
            <thead>
              <tr className="text-dim">
                <th className="px-2 py-2 font-bold">FONDO</th>
                {TEXT_SAMPLES.map((sample) => (
                  <th key={sample.id} className="px-2 py-2 font-bold">
                    {sample.label}
                  </th>
                ))}
                {hexes.map((hex, index) => (
                  <th key={hex + index} className="px-2 py-2 font-bold">
                    0{index + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hexes.map((bg, row) => (
                <tr key={bg + row} className="border-t border-border">
                  <th className="px-2 py-2 text-left font-bold text-bright">
                    <span className="mr-2 inline-block size-3 border border-border align-middle" style={{ background: bg }} />
                    0{row + 1}
                  </th>
                  {[...TEXT_SAMPLES.map((sample) => sample.hex), ...hexes].map((fg, col) => {
                    const ratio = contrastRatio(bg, fg);
                    const mark = grade(ratio);
                    return (
                      <td key={`${row}-${col}`} className="px-1 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            copy(
                              `ratio-${row}-${col}`,
                              `${bg} sobre ${fg} · ${ratio.toFixed(2)}:1 ${mark}`,
                              `COPIADO ${ratio.toFixed(1)} ${mark}`,
                            )
                          }
                          className="flex w-full min-w-16 flex-col items-start px-1 py-1 hover:bg-card-hover"
                          style={{ background: bg, color: fg }}
                        >
                          <span className="font-bold">{mark}</span>
                          <span>{ratio.toFixed(1)}</span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="EXPORTAR // VARIABLES CSS" hint="Listas para :root">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-48">
            <Field label="PREFIJO">
              <input
                value={state.prefix}
                spellCheck={false}
                onChange={(event) => lab.setPrefix(event.target.value)}
                className={fieldClass}
              />
            </Field>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <Btn flash={state.copiedId === "css-vars"} onClick={lab.copyCssVars}>
              <Copy className="size-4" aria-hidden />
              COPIAR CSS
            </Btn>
            <Btn onClick={lab.downloadPalette}>
              <Download className="size-4" aria-hidden />
              DESCARGAR .CSS
            </Btn>
          </div>
        </div>
        <pre className="mt-3 min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright">
          {css}
        </pre>
      </Panel>
    </div>
  );
}
