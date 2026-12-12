import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { useLab } from "@/lib/lab-state";
import { ASCII_LAYOUTS, colorAtFactory, paintLine, renderAscii } from "@/lib/ascii";

export function AsciiPanel() {
  const lab = useLab();
  const { state } = lab;
  const lines = renderAscii(state.asciiText, state.asciiLayout);
  const colors = state.swatches.map((sw) => sw.hex);

  return (
    <div className="space-y-3">
      <Panel title="ASCII.SH // BANNER" hint="Clic en el bloque para copiar plano">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1">
            <Field label="TEXTO">
              <input
                value={state.asciiText}
                maxLength={42}
                spellCheck={false}
                onChange={(event) => lab.setAsciiText(event.target.value)}
                className={fieldClass}
                placeholder="MEOW"
              />
            </Field>
          </div>
          <p className="pb-2 text-xs text-dim">{state.asciiText.length}/42</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {ASCII_LAYOUTS.map((layout) => (
            <Btn
              key={layout.id}
              pressed={state.asciiLayout === layout.id}
              onClick={() => lab.setAsciiLayout(layout.id)}
            >
              {layout.label}
            </Btn>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Btn pressed={state.asciiColor} onClick={() => lab.setAsciiColor(!state.asciiColor)}>
            {state.asciiColor ? "CON COLOR" : "SIN COLOR"}
          </Btn>
          {(["linea", "caracter", "solido"] as const).map((mode) => (
            <Btn key={mode} pressed={state.asciiMode === mode} onClick={() => lab.setAsciiMode(mode)} disabled={!state.asciiColor}>
              {mode === "linea" ? "POR LÍNEA" : mode === "caracter" ? "POR SIGNO" : "SÓLIDO"}
            </Btn>
          ))}
        </div>
        {state.asciiColor && state.asciiMode === "solido" ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {colors.map((hex, index) => (
              <button
                key={hex + index}
                type="button"
                aria-label={`Color sólido ${index + 1}`}
                onClick={() => lab.setAsciiSolid(index)}
                className={
                  "size-11 border " + (state.asciiSolid === index ? "border-border-active" : "border-border")
                }
                style={{ background: hex }}
              />
            ))}
          </div>
        ) : null}
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copiar plano
          <Kbd>A</Kbd> copiar ANSI
          <Kbd>D</Kbd> descargar txt
        </p>
      </Panel>

      <Panel title="VISTA // COPIAR O DESCARGAR" hint={lines.length ? `${lines.length} líneas` : "Escribe un texto"}>
        <button
          type="button"
          onClick={() => lab.copyAscii(false)}
          className={
            "block w-full overflow-x-auto border border-border bg-bg p-3 text-left " +
            (state.copiedId === "ascii-plain" ? "meow-flash" : "")
          }
        >
          {lines.length === 0 ? (
            <span className="text-sm text-dim">Nada que dibujar todavía.</span>
          ) : (
            <pre className="text-xs leading-none text-bright sm:text-sm">
              {lines.map((line, lineIndex) => {
                if (!line) return <div key={lineIndex}>&nbsp;</div>;
                const colorAt = colorAtFactory(state.asciiMode, colors, state.asciiSolid, lineIndex);
                const runs = state.asciiColor ? paintLine(line, (i) => colorAt(i)) : [{ text: line, color: null }];
                return (
                  <div key={lineIndex}>
                    {runs.map((run, runIndex) => (
                      <span key={runIndex} style={run.color ? { color: run.color } : undefined}>
                        {run.text}
                      </span>
                    ))}
                  </div>
                );
              })}
            </pre>
          )}
        </button>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn flash={state.copiedId === "ascii-plain"} onClick={() => lab.copyAscii(false)}>
            <Copy className="size-4" aria-hidden />
            COPIAR
          </Btn>
          <Btn flash={state.copiedId === "ascii-ansi"} onClick={() => lab.copyAscii(true)}>
            <Copy className="size-4" aria-hidden />
            COPIAR ANSI
          </Btn>
          <Btn onClick={() => lab.downloadAscii(false)}>
            <Download className="size-4" aria-hidden />
            TXT
          </Btn>
          <Btn onClick={() => lab.downloadAscii(true)}>
            <Download className="size-4" aria-hidden />
            TXT COLOR
          </Btn>
        </div>
      </Panel>
    </div>
  );
}
