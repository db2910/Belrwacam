import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  const logo = inverse ? company.brand.lightLogo ?? company.brand.logo : company.brand.logo;

  return (
    <Link href="/" className="brand">
      {logo ? (
        <span className="brand-image">
          <Image src={logo.src} alt={logo.alt} fill sizes="200px" />
        </span>
      ) : (
        <>
          <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-type">
            <strong>{company.brand.wordmark}</strong>
            <small>{company.brand.descriptor}</small>
          </span>
        </>
      )}
      <span className="sr-only"> home</span>
    </Link>
  );
}
