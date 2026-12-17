import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { HeroImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Get in touch with the YouTube to MP3 team for questions, feedback, bug reports or copyright notices.",
  path: "/contact",
});

export default function Page() {
  const { email, address } = siteConfig.owner;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact", href: "/contact" }]}
        title="Contact Us"
        illustration={<HeroImage name="contact" />}
        intro={<p>Questions, feedback or found a bug? We’d love to hear from you. Many answers are already in our <Link href="/faq" className="font-semibold text-ember hover:underline">FAQ</Link>.</p>}
      />
      <div className="container-site grid max-w-5xl gap-6 py-10 md:grid-cols-[1fr_1.6fr]">
        <aside className="card space-y-5 p-6">
          <h2 className="font-display text-lg font-bold text-fg">Get in touch</h2>
          {email ? (
            <p className="flex items-start gap-3 text-sm text-muted">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
              <a href={`mailto:${email}`} className="font-medium break-all text-ember hover:underline">{email}</a>
            </p>
          ) : (
            <p className="text-sm text-muted">Contact details will be published here soon.</p>
          )}
          {address && (
            <p className="flex items-start gap-3 text-sm whitespace-pre-line text-muted">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
              {address}
            </p>
          )}
          <div className="border-t border-line pt-4 text-sm text-muted">
            <p className="font-semibold text-fg">Copyright notices</p>
            <p className="mt-1">Please see our <Link href="/copyright-policy" className="text-ember hover:underline">copyright policy</Link> before sending a notice.</p>
          </div>
        </aside>
        {email ? (
          <ContactForm email={email} />
        ) : (
          <div className="card grid place-items-center p-8 text-center text-sm text-muted">
            The contact form will be available once a contact email address is configured.
          </div>
        )}
      </div>
    </>
  );
}
