import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Light hero used on supporting pages (breadcrumb + H1 + intro + illustration). */
export function PageHero({
  crumbs,
  title,
  intro,
  illustration,
}: {
  crumbs: Crumb[];
  title: string;
  intro: React.ReactNode;
  illustration?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-surface-2 via-bg to-accent-soft">
      <div className="container-site grid items-center gap-6 py-8 sm:py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-4 font-display text-3xl font-extrabold text-brown sm:text-4xl lg:text-[2.75rem] lg:leading-tight dark:text-terra">
            {title}
          </h1>
          <div className="mt-3 max-w-xl text-[15px] leading-7 text-muted">{intro}</div>
        </div>
        {illustration && <div className="mx-auto w-full max-w-[240px] sm:max-w-[280px] md:mr-0 md:ml-auto md:max-w-[320px]">{illustration}</div>}
      </div>
    </section>
  );
}
