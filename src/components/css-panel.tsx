import { useEffect, useMemo, useRef } from "react";
import { Copy, Download } from "lucide-react";
import { Btn, Field, Kbd, Panel, fieldClass } from "@/components/ui";
import { useLab } from "@/lib/lab-state";
import { CSS_KINDS, buildPiece, resolveColors } from "@/lib/css-studio";
import type { CssDesign } from "@/lib/css-studio";

function Stage({ html, css }: { html: string; css: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{display:grid;place-items:center;min-height:220px;padding:20px;box-sizing:border-box}${css}</style>${html}`;
  }, [html, css]);
  return <div ref={host} className="min-h-56" />;
}

function SlotRow({
  label,
  value,
  hexes,
  onPick,
}: {
  label: string;
  value: number;
  hexes: string[];
  onPick: (index: number) => void;
}) {
  return (
    <div className="space-y-1">
      <span className="text-xs font-bold tracking-wide text-dim">{label}</span>
      <div className="flex flex-wrap gap-2">
        {hexes.map((hex, index) => (
          <button
            key={`${label}-${index}`}
            type="button"
            aria-label={`${label} muestra ${index + 1}`}
            aria-pressed={value === index}
            onClick={() => onPick(index)}
            className={"size-11 border " + (value === index ? "border-border-active" : "border-border")}
            style={{ background: hex }}
          />
        ))}
      </div>
    </div>
  );
}

export function CssPanel() {
  const lab = useLab();
  const { state, patchCss } = lab;
  const design = state.css;
  const hexes = state.swatches.map((sw) => sw.hex);
  const piece = useMemo(() => buildPiece(design, hexes), [design, hexes]);
  const colors = resolveColors(design, hexes);

  function set<K extends keyof CssDesign>(key: K, value: CssDesign[K]) {
    patchCss({ [key]: value } as Partial<CssDesign>);
  }

  return (
    <div className="space-y-3">
      <div className="grid min-w-0 gap-3 lg:grid-cols-2">
        <Panel title="VISTA PREVIA // LA PIEZA" hint={`${piece.ratio.toFixed(1)}:1 ${piece.grade}`}>
          <div className="border border-border bg-bg">
            <Stage html={piece.html} css={piece.css} />
          </div>
          <p className="mt-3 text-xs text-dim">
            El diseño manda. El código de abajo es exactamente esta pieza
            {piece.grade === "NO" ? " · el texto no llega a AA" : ` · contraste ${piece.grade}`}.
          </p>
        </Panel>

        <Panel title="CONTROLES" hint="Se reescribe al vuelo">
          <div className="flex flex-wrap gap-2">
            {CSS_KINDS.map((kind) => (
              <Btn key={kind.id} pressed={design.kind === kind.id} onClick={() => lab.setKind(kind.id)}>
                {kind.label}
              </Btn>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <SlotRow label="FONDO" value={design.bg} hexes={hexes} onPick={(bg) => set("bg", bg)} />
            <SlotRow label="BORDE" value={design.border} hexes={hexes} onPick={(border) => set("border", border)} />
            <SlotRow label="ACENTO" value={design.accent} hexes={hexes} onPick={(accent) => set("accent", accent)} />
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["auto", "TEXTO AUTO"],
                  ["negro", "NEGRO"],
                  ["blanco", "BLANCO"],
                ] as const
              ).map(([id, label]) => (
                <Btn key={id} pressed={design.fg === id} onClick={() => set("fg", id)}>
                  {label}
                </Btn>
              ))}
            </div>
            <p className="text-xs text-dim">
              Texto resuelto <span className="font-bold text-bright">{colors.fg}</span>
              {" · "}
              acento <span className="font-bold text-bright">{colors.accentFg}</span>
            </p>
            <Field label={`RELLENO ${design.pad}`}>
              <input
                type="range"
                min={4}
                max={40}
                value={design.pad}
                onChange={(event) => set("pad", Number(event.target.value))}
              />
            </Field>
            <Field label={`RADIO ${design.radius}`}>
              <input
                type="range"
                min={0}
                max={32}
                value={Math.min(design.radius, 32)}
                onChange={(event) => set("radius", Number(event.target.value))}
              />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Btn pressed={design.radius === 999} onClick={() => set("radius", design.radius === 999 ? 0 : 999)}>
                PÍLDORA
              </Btn>
              {(
                [
                  ["none", "SIN SOMBRA"],
                  ["dura", "SOMBRA DURA"],
                  ["glow", "GLOW"],
                ] as const
              ).map(([id, label]) => (
                <Btn key={id} pressed={design.shadow === id} onClick={() => set("shadow", id)}>
                  {label}
                </Btn>
              ))}
            </div>
            <Field label={`BORDE ${design.borderW}PX`}>
              <input
                type="range"
                min={0}
                max={6}
                value={design.borderW}
                onChange={(event) => set("borderW", Number(event.target.value))}
              />
            </Field>
            <Field label={`TAMAÑO ${design.size}`}>
              <input
                type="range"
                min={11}
                max={28}
                value={design.size}
                onChange={(event) => set("size", Number(event.target.value))}
              />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Btn pressed={design.uppercase} onClick={() => set("uppercase", !design.uppercase)}>
                MAYÚSCULAS
              </Btn>
              <Btn pressed={design.weight === 700} onClick={() => set("weight", design.weight === 700 ? 500 : 700)}>
                {design.weight === 700 ? "NEGRITA" : "MEDIA"}
              </Btn>
            </div>
            <Field label={design.kind === "tarjeta" ? "BOTÓN" : "ETIQUETA"}>
              <input value={design.label} onChange={(event) => set("label", event.target.value)} className={fieldClass} />
            </Field>
            {design.kind === "tarjeta" ? (
              <Field label="KICKER">
                <input value={design.kicker} onChange={(event) => set("kicker", event.target.value)} className={fieldClass} />
              </Field>
            ) : null}
            {design.kind === "tarjeta" || design.kind === "alerta" || design.kind === "campo" ? (
              <Field label="TÍTULO">
                <input value={design.title} onChange={(event) => set("title", event.target.value)} className={fieldClass} />
              </Field>
            ) : null}
            {design.kind === "tarjeta" || design.kind === "alerta" ? (
              <Field label="CUERPO">
                <textarea
                  value={design.body}
                  rows={3}
                  onChange={(event) => set("body", event.target.value)}
                  className={fieldClass + " resize-y"}
                />
              </Field>
            ) : null}
          </div>
        </Panel>
      </div>

      <Panel title="CÓDIGO // HTML + CSS" hint="Sale de la vista, no al revés">
        <div className="flex flex-wrap gap-2">
          <Btn flash={state.copiedId === "piece-html"} onClick={() => lab.copyPiece("html")}>
            <Copy className="size-4" aria-hidden />
            COPIAR HTML
          </Btn>
          <Btn flash={state.copiedId === "piece-css"} onClick={() => lab.copyPiece("css")}>
            <Copy className="size-4" aria-hidden />
            COPIAR CSS
          </Btn>
          <Btn flash={state.copiedId === "piece-both"} onClick={() => lab.copyPiece("both")}>
            <Copy className="size-4" aria-hidden />
            AMBOS
          </Btn>
          <Btn onClick={lab.downloadPiece}>
            <Download className="size-4" aria-hidden />
            DESCARGAR HTML
          </Btn>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-dim">
          <Kbd>C</Kbd> copiar HTML+CSS cuando no estás escribiendo
        </p>
        <div className="mt-3 grid min-w-0 gap-3 lg:grid-cols-2">
          <pre className="min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright">{piece.html}</pre>
          <pre className="max-h-80 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-fg">{piece.css}</pre>
        </div>
      </Panel>
    </div>
  );
}
