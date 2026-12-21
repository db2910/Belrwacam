import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function Brand() {
  const { logo, wordmark, descriptor } = company.brand;

  return (
    <Link href="/" className="brand">
      {logo && (
        <span className="brand-image">
          <Image src={logo.src} alt="" fill sizes="(min-width: 64rem) 64px, 51px" />
        </span>
      )}
      <span className="brand-type">
        <strong>{wordmark}</strong>
        <small>{descriptor}</small>
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}
