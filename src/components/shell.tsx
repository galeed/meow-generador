import { useEffect, useState } from "react";
import { AsciiPanel } from "@/components/ascii-panel";
import { CssPanel } from "@/components/css-panel";
import { PalettePanel } from "@/components/palette-panel";
import { Btn, Kbd } from "@/components/ui";
import { useLab, type LabId, type ThemeId } from "@/lib/lab-state";

const LABS: { id: LabId; label: string; key: string }[] = [
  { id: "paleta", label: "PALETA", key: "1" },
  { id: "ascii", label: "ASCII", key: "2" },
  { id: "css", label: "CSS", key: "3" },
];

const THEMES: { id: ThemeId; label: string }[] = [
  { id: "green", label: "VERDE" },
  { id: "amber", label: "ÁMBAR" },
  { id: "cyan", label: "CIAN" },
  { id: "mono", label: "MONO" },
];

function Clock() {
  const [now, setNow] = useState("--:--:--");
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString("es-MX", { hour12: false, timeZone: "America/Mexico_City" }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="text-bright">{now} CDMX</span>;
}

export function Shell() {
  const lab = useLab();
  const { state } = lab;

  return (
    <div className="relative min-h-screen">
      <div className="scanlines" aria-hidden />
      <div className="vignette" aria-hidden />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-3 py-4 sm:px-4 sm:py-6">
        <div className="flex min-w-0 flex-1 flex-col border border-border bg-bg">
          <header className="flex flex-wrap items-center gap-3 border-b border-border bg-status px-3 py-2">
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-dim" />
              <span className="size-2.5 rounded-full bg-fg" />
              <span className="size-2.5 rounded-full bg-accent" />
            </span>
            <p className="min-w-0 text-xs font-bold text-bright sm:text-sm">
              meow@generador — <span className="text-accent">MEOW GENERADOR APP</span>
            </p>
            <p className="ml-auto hidden text-xs text-dim sm:block">TUI_ENGINE · paleta / ascii / css</p>
          </header>

          <div className="border-b border-border px-3 py-4 sm:px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-accent">root@meow-lab:~$ ./generador</p>
                <h1 className="mt-1 text-xl font-bold tracking-wide text-bright sm:text-2xl">MEOW GENERADOR APP</h1>
                <p className="mt-1 max-w-xl text-sm text-fg">
                  Cinco muestras con candado, contraste y variables CSS. ASCII con o sin color. La pieza se diseña y el HTML aparece.
                </p>
              </div>
              <pre className="hidden text-xs leading-none text-fg md:block" aria-hidden>
                {`  /\\_/\\
 ( o.o )
  > ^ <`}
              </pre>
            </div>
            <nav className="mt-4 flex flex-wrap gap-2" aria-label="Laboratorios">
              {LABS.map((item) => (
                <Btn key={item.id} pressed={state.lab === item.id} onClick={() => lab.setLab(item.id)}>
                  {item.label}
                  <span className="text-dim">ALT+{item.key}</span>
                </Btn>
              ))}
              <Btn onClick={() => lab.toggleHelp(true)}>
                ATAJOS <span className="text-dim">?</span>
              </Btn>
            </nav>
          </div>

          <main className="min-w-0 flex-1 bg-card p-3 sm:p-4">
            <p className="sr-only" aria-live="polite">
              {state.notice}
            </p>
            {state.lab === "paleta" ? <PalettePanel /> : null}
            {state.lab === "ascii" ? <AsciiPanel /> : null}
            {state.lab === "css" ? <CssPanel /> : null}
          </main>

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-status px-3 py-2 text-xs text-dim">
            <span className="font-bold text-fg">STATUS 200 · {state.notice}</span>
            <span className="flex flex-wrap items-center gap-3">
              <span className="flex gap-1">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => lab.setTheme(theme.id)}
                    className={
                      "min-h-11 px-2 font-bold " +
                      (state.theme === theme.id ? "text-accent" : "text-dim hover:text-bright")
                    }
                  >
                    {theme.label}
                  </button>
                ))}
              </span>
              <Clock />
              <span className="font-bold text-accent">MEOW v1.0</span>
            </span>
          </footer>
        </div>
      </div>

      {state.help ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-3 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-title"
          onClick={() => lab.toggleHelp(false)}
        >
          <div
            className="max-h-full w-full max-w-lg overflow-auto border border-border-active bg-card p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="help-title" className="text-sm font-bold text-bright">
              <span className="text-accent">{"> "}</span>ATAJOS
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-fg">
              <li><Kbd>ALT</Kbd> + <Kbd>1</Kbd> <Kbd>2</Kbd> <Kbd>3</Kbd> cambiar laboratorio</li>
              <li><Kbd>ESPACIO</Kbd> / <Kbd>R</Kbd> aleatorizar lo que no esté bloqueado</li>
              <li><Kbd>1-5</Kbd> bloqueo · <Kbd>←</Kbd> <Kbd>→</Kbd> muestra activa</li>
              <li><Kbd>ENTER</Kbd> hex · <Kbd>U</Kbd> rgb · <Kbd>S</Kbd> hsl · <Kbd>C</Kbd> variables</li>
              <li><Kbd>Z</Kbd> deshacer · <Kbd>M</Kbd> siguiente armonía</li>
              <li>ASCII: <Kbd>C</Kbd> plano · <Kbd>A</Kbd> ANSI · <Kbd>D</Kbd> txt</li>
              <li>CSS: <Kbd>C</Kbd> copia HTML y CSS juntos</li>
              <li><Kbd>ESC</Kbd> cierra esto</li>
            </ul>
            <div className="mt-4">
              <Btn onClick={() => lab.toggleHelp(false)}>CERRAR</Btn>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
