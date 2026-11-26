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
  return (
    <Link to={to} className={`flex items-center gap-3 group ${className}`}>
      <LoopMark size={size} className="transition-transform group-hover:rotate-[-6deg]" />
      <div className="flex flex-col leading-none">
        <span className="font-extrabold text-[22px] text-foreground tracking-tight">Loopr</span>
      </div>
    </Link>
  );
}
