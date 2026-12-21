import type { company } from "@/data/company";

export function BrandName({ brand, labelId }: {
  brand: Pick<typeof company.brand, "wordmark" | "nameParts">;
  labelId: string;
}) {
  return (
    <>
      <p className="eyebrow" id={labelId}>{brand.wordmark} stands for</p>
      <ul className="brand-name-parts" aria-labelledby={labelId} role="list">
        {brand.nameParts.map(({ letters, country, lang }) => (
          <li key={letters}>
            <span className="brand-name-letters" aria-hidden="true">{letters}</span>
            <span className="brand-name-country" lang={lang}>{country}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
