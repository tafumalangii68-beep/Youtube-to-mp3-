import Link from "next/link";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Disclaimer & Non-Affiliation Notice",
  description: "Important information about the use of YouTube to MP3, its tools, guides and its independence from YouTube and Google.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <LegalPage title="Disclaimer" path="/disclaimer">
      <h2>No affiliation</h2>
      <p>
        {siteConfig.name} is an independent website. It is <strong>not affiliated with, endorsed by, or sponsored by YouTube or
        Google LLC</strong>. “YouTube” is a trademark of Google LLC and is used only to describe the purpose of the site.
      </p>
      <h2>Lawful use</h2>
      <p>
        The tools are intended only for converting files you own or are authorized to use. We do not encourage or support
        downloading or converting copyrighted material without permission. You are responsible for how you use the tools.
      </p>
      <h2>Accuracy of information</h2>
      <p>
        Our guides and the audio file size calculator are provided for general information. Estimates are approximate and
        real-world results may differ. While we aim for accuracy, we make no guarantees about completeness or correctness.
      </p>
      <h2>Results</h2>
      <p>
        Conversion relies on your browser’s capabilities. We cannot guarantee that every file will convert or that output will
        meet your needs. Always keep your original files.
      </p>
      <h2>External links</h2>
      <p>
        Some pages link to other websites, such as YouTube Studio help or browser download pages. We do not control those
        sites and are not responsible for their content, availability or privacy practices.
      </p>
      <h2>No professional advice</h2>
      <p>
        Nothing on this website is legal advice. If you are unsure whether you may use a recording, check its license or ask
        the rights holder. Our <Link href="/copyright-policy">copyright policy</Link> explains what the tools are designed for.
      </p>
      <h2>Availability</h2>
      <p>
        We aim to keep the tools online and free, but features may change and the website may occasionally be unavailable for
        maintenance. Converted files are created on your own device, so please save them before closing the page.
      </p>
      <h2>Questions</h2>
      <p>If you have any questions about this disclaimer, contact us <ContactLine />.</p>
    </LegalPage>
  );
}
