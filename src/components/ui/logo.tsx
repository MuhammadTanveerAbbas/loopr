import { Link } from "@tanstack/react-router";

/** Loopr brand mark - CRM people icon. */
export function LoopMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <img 
      src="/Loopr.png" 
      alt="Loopr" 
      width={size} 
      height={size} 
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

export function BrandLockup({
  size = 40,
  to = "/",
  showTag = true,
  className = "",
}: {
  size?: number;
  to?: string;
  showTag?: boolean;
  className?: string;
}) {
  const tile = Math.round(size * 0.95);
  const mark = Math.round(size * 0.6);

  return (
    <Link to={to} className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span
        className="flex items-center justify-center bg-brand-white border-[2.5px] border-black rounded-xl shrink-0"
        style={{ width: tile, height: tile, boxShadow: "0 3px 0 var(--brand-black)" }}
      >
        <LoopMark size={mark} />
      </span>
      <span className="font-extrabold text-xl text-foreground tracking-tight leading-none">
        Loopr
      </span>
    </Link>
  );
}
