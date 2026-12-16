import Image from "next/image";
import Link from "next/link";
import { TOOLS } from "@/data/tools";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground transition-opacity hover:opacity-95",
        className
      )}
      aria-label="DevTool.quest Home"
    >
      <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center">
        <Image
          src="/logo.png"
          alt=""
          width={36}
          height={36}
          priority
          className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight">
          DevTool
          <span className="text-gradient-universe font-extrabold">.quest</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[11px] font-normal text-muted-foreground">
            The Developer Universe · {TOOLS.length} Free Utilities
          </span>
        )}
      </span>
    </Link>
  );
}
