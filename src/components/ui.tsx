import type { ReactNode } from "react";

export function Panel({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 border border-border bg-card">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2 sm:px-4">
        <h2 className="text-sm font-bold tracking-wide text-bright">
          <span className="text-accent">{"> "}</span>
          {title}
        </h2>
        {hint ? <p className="text-xs text-dim">{hint}</p> : null}
      </header>
      <div className="min-w-0 p-3 sm:p-4">{children}</div>
    </section>
  );
}

export function Btn({
  children,
  onClick,
  pressed,
  flash,
  disabled,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  pressed?: boolean;
  flash?: boolean;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      aria-pressed={pressed}
      onClick={onClick}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-xs font-bold tracking-wide transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 " +
        (pressed
          ? "border-border-active bg-card-hover text-accent "
          : "border-border bg-bg text-bright hover:border-border-active hover:bg-card-hover ") +
        (flash ? "meow-flash" : "")
      }
    >
      {children}
    </button>
  );
}

export function Kbd({ children }: { children: string }) {
  return (
    <kbd className="border border-border bg-status px-1.5 py-0.5 text-xs font-bold text-bright">{children}</kbd>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block min-w-0 space-y-1">
      <span className="text-xs font-bold tracking-wide text-dim">{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "w-full min-w-0 border border-border bg-bg px-3 py-2 text-sm text-bright outline-none focus:border-border-active";
