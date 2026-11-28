import { ReactNode } from "react";

export function LoadingScreen({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      className="min-h-[50vh] w-full flex flex-col items-center justify-center p-6"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="w-9 h-9 border-3 border-[#8a1836]/20 border-t-[#8a1836] rounded-full animate-spin mb-3" />
      <p className="text-xs text-stone-500 font-medium tracking-wide">{label}</p>
    </div>
  );
}

export function EmptyState({
  icon = "🍰",
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="glass rounded-3xl p-12 text-center max-w-md mx-auto">
      <div className="text-6xl mb-4 float-y inline-block">{icon}</div>
      <h3 className="font-display text-2xl mb-2 text-[#2a1d2e]">{title}</h3>
      {description && <p className="text-sm text-[#5a4a5e] mb-5">{description}</p>}
      {action}
    </div>
  );
}
