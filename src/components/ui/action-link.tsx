import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function ActionLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "text";
}) {
  return (
    <Link href={href} className={variant === "text" ? "text-link" : `button button-${variant}`}>
      {children}
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  );
}
