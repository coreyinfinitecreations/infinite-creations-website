import { Section, Container } from "@/components/craft";
import Balancer from "react-wrap-balancer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getCompanySite } from "@/lib/company-site";

export const revalidate = 60;

export default async function Home() {
  const site = await getCompanySite();
  const ctaIsExternal = /^(https?:|mailto:)/i.test(site.ctaHref);

  return (
    <Section>
      <Container>
        <article className="prose-m-none max-w-3xl">
          {site.eyebrow ? (
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              {site.eyebrow}
            </p>
          ) : null}
          <h1>
            <Balancer>{site.headline}</Balancer>
          </h1>
          <p className="text-lg text-muted-foreground">
            <Balancer>{site.lede}</Balancer>
          </p>
          {site.ctaLabel && site.ctaHref ? (
            <p>
              <Button asChild size="lg">
                {ctaIsExternal ? (
                  <a href={site.ctaHref}>{site.ctaLabel}</a>
                ) : (
                  <Link href={site.ctaHref}>{site.ctaLabel}</Link>
                )}
              </Button>
            </p>
          ) : null}
        </article>
      </Container>
    </Section>
  );
}
