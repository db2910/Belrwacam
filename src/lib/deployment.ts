export function isIndexableDeployment() {
  if (process.env.NODE_ENV !== "production") return false;

  // A known Vercel environment takes precedence over a self-hosting opt-in.
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return process.env.SEO_INDEXABLE === "true";
}
