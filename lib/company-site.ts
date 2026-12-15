export type CompanySite = {
  eyebrow: string;
  headline: string;
  lede: string;
  ctaLabel: string;
  ctaHref: string;
};

export const defaultCompanySite: CompanySite = {
  eyebrow: "Infinite Creations",
  headline: "Websites and studios that keep your work in front of people.",
  lede: "Infinite Creations designs, hosts, and looks after the sites and tools your team relies on.",
  ctaLabel: "Talk with us",
  ctaHref: "mailto:hello@infinitecreations.io",
};

export function manageApiUrl() {
  return (
    process.env.MANAGE_API_URL || "https://manage.infinitecreations.io"
  ).replace(/\/$/, "");
}

function asSite(value: unknown): CompanySite | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.headline !== "string" || !row.headline.trim()) return null;
  if (typeof row.lede !== "string" || !row.lede.trim()) return null;
  return {
    eyebrow: typeof row.eyebrow === "string" ? row.eyebrow : "",
    headline: row.headline,
    lede: row.lede,
    ctaLabel: typeof row.ctaLabel === "string" ? row.ctaLabel : "",
    ctaHref: typeof row.ctaHref === "string" ? row.ctaHref : "",
  };
}

/** Homepage copy from Infinite Studio (via the admin portal). Falls back to defaults. */
export async function getCompanySite(): Promise<CompanySite> {
  try {
    const response = await fetch(`${manageApiUrl()}/api/company-site`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) return defaultCompanySite;
    const body = (await response.json()) as { data?: unknown };
    return asSite(body.data) ?? defaultCompanySite;
  } catch {
    return defaultCompanySite;
  }
}
