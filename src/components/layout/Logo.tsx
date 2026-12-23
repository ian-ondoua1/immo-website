import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function Logo({ label, className }: { label: string; className?: string }) {
  return (
    <Link href="/" aria-label={label} className={cn("flex shrink-0 items-center gap-3", className)}>
      <Image
        src="/images/logo.png"
        width={44}
        height={44}
        alt=""
        aria-hidden="true"
        className="size-11 shrink-0 rounded-full select-none"
        draggable={false}
      />
      <span aria-hidden="true" className="flex flex-col leading-none">
        <span className="text-muted text-[10px] font-bold tracking-[3.5px] uppercase">
          Complexe
        </span>
        <span className="font-display mt-1 text-[22px] tracking-[0.5px] uppercase">
          Immo<span className="text-brand-red-light">fitness</span> Club
        </span>
      </span>
    </Link>
  );
}
