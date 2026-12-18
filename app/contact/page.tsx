import Link from "next/link";
import { CalendarClock, ChevronRight, CircleHelp, Clock, Mail, MapPin, MessageSquare, Timer } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact Us – Support & Feedback",
  description: "Get in touch with the YouTube to MP3 team for questions, feedback, bug reports, partnership requests or copyright notices.",
  path: "/contact",
});

const topics = [
  "Technical support and troubleshooting",
  "Questions about MP3 quality and formats",
  "Privacy and data security concerns",
  "Feature requests and suggestions",
  "Partnership and collaboration inquiries",
  "Media and press requests",
];

function SideCard({ icon: Icon, title, children }: { icon: typeof Mail; title: string; children: React.ReactNode }) {
  return (
    <section className="card p-6">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-ember">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="font-display font-bold text-fg">{title}</h2>
      </div>
      <div className="pt-4">{children}</div>
    </section>
  );
}

export default function Page() {
  const { email, address } = siteConfig.owner;
  const { responseTime, businessHours, responseTimes } = siteConfig.contact;

  const infoCards = [
    { icon: Mail, label: "Email", value: email || "Coming soon", href: email ? `mailto:${email}` : undefined },
    { icon: Timer, label: "Response time", value: responseTime },
    ...(businessHours ? [{ icon: CalendarClock, label: "Business hours", value: businessHours }] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${siteConfig.name}`,
          url: absoluteUrl("/contact"),
          ...(email
            ? { mainEntity: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url, email, contactPoint: { "@type": "ContactPoint", contactType: "customer support", email } } }
            : {}),
        }}
      />

      {/* Header */}
      <section className="border-b border-line bg-surface">
        <div className="container-site py-8 sm:py-10">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent-soft text-ember">
              <Mail className="h-8 w-8" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-terra/40 bg-accent-soft px-3 py-0.5 text-xs font-bold tracking-widest text-ember uppercase">
                  Support
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-olive" aria-hidden="true" /> Typically replies {responseTime.toLowerCase()}
                </span>
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold text-brown sm:text-5xl dark:text-terra">Contact Us</h1>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted sm:text-base">
                Have a question, found a bug, or want to share feedback? Fill in the form and we’ll get back to you promptly.
              </p>
            </div>
          </div>

          <ul className={`mt-8 grid gap-4 ${infoCards.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
            {infoCards.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-line bg-bg p-4">
                <Icon className="h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">{label}</p>
                  {href ? (
                    <a href={href} className="block truncate font-semibold text-fg hover:text-ember">
                      {value}
                    </a>
                  ) : (
                    <p className="truncate font-semibold text-fg">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form + sidebar */}
      <div className="bg-bg-soft/40">
        <div className="container-site grid items-start gap-6 py-10 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm email={email} />

          <aside className="space-y-5" aria-label="More ways to reach us">
            <SideCard icon={Mail} title="Email Us Directly">
              <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">General inquiries</p>
              {email ? (
                <a href={`mailto:${email}`} className="mt-1 block font-semibold break-all text-ember hover:underline">
                  {email}
                </a>
              ) : (
                <p className="mt-1 text-sm text-muted">Our email address will be published here soon.</p>
              )}
              {address && (
                <p className="mt-4 flex items-start gap-2 text-sm whitespace-pre-line text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                  {address}
                </p>
              )}
            </SideCard>

            <SideCard icon={Clock} title="Response Times">
              <dl className="space-y-3 text-sm">
                {responseTimes.map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-3">
                    <dt className="text-fg">{r.label}</dt>
                    <dd className="flex items-center gap-1.5 text-xs text-muted">
                      <span className={`h-2 w-2 rounded-full ${r.fast ? "bg-olive" : "bg-terra"}`} aria-hidden="true" />
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SideCard>

            <SideCard icon={MessageSquare} title="Common Topics">
              <ul className="space-y-2.5 text-sm text-fg">
                {topics.map((t) => (
                  <li key={t} className="flex gap-2">
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-terra" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </SideCard>

            <section className="rounded-2xl border border-terra/30 bg-accent-soft p-6">
              <h2 className="flex items-center gap-2 font-display font-bold text-fg">
                <CircleHelp className="h-5 w-5 text-ember" aria-hidden="true" /> Check the FAQ first
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Many questions about formats, quality, privacy and file limits are already answered in our FAQ.
              </p>
              <Link href="/faq" className="btn-secondary mt-4 w-full text-sm">
                Browse FAQ
              </Link>
              <p className="mt-3 text-center text-xs text-muted">
                Copyright notice? See our <Link href="/copyright-policy" className="font-semibold text-ember hover:underline">copyright policy</Link>.
              </p>
            </section>
          </aside>
        </div>
      </div>
      <RelatedLinks path="/contact" title="Find Answers Faster" />
    </>
  );
}
