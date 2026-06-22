import { cn } from "@/lib/utils";

export function AlfMark({ className }: { className?: string }) {
  return (
    <div className={cn("group flex items-center gap-3", className)}>
      <span className="alf-mark-badge inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-alf-ink font-heading text-[18px] font-black tracking-[-0.04em] transition-transform duration-300 group-hover:scale-105">
        <span className="alf-mark-text relative z-10">ALF</span>
      </span>
      <span className="flex flex-col font-heading text-[9.5px] font-bold leading-[1.3] uppercase tracking-[0.16em]">
        <span className="text-alf-text">Engineering</span>
        <span className="alf-mark-text">Pvt Ltd</span>
      </span>
    </div>
  );
}
