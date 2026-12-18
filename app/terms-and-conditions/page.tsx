import Link from "next/link";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use YouTube to MP3 and its free audio tools: acceptable use, copyright responsibilities, liability limits and changes to the terms.",
  path: "/terms-and-conditions",
});

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms-and-conditions">
      <h2>1. Acceptance of terms</h2>
      <p>By using {siteConfig.name} (the “Site”), you agree to these Terms. If you do not agree, please do not use the Site.</p>
      <h2>2. The service</h2>
      <p>
        The Site provides free, browser-based tools to convert audio and video files stored on your own device, plus
        informational guides and calculators. The Site does not download content from YouTube or any other third-party
        platform.
      </p>
      <h2>3. Your responsibilities</h2>
      <ul>
        <li>You may only convert files that you own or have permission to use.</li>
        <li>You must comply with copyright law and with the terms of any platform from which you obtained a file, including YouTube’s Terms of Service.</li>
        <li>You must not use the Site to circumvent DRM or other technical protection measures.</li>
        <li>You must not attempt to disrupt, overload or reverse-engineer the Site for malicious purposes.</li>
      </ul>
      <h2>4. Intellectual property</h2>
      <p>
        The Site’s design, text, illustrations and code are protected by copyright. Files you convert remain yours — we claim
        no rights over them. “YouTube” is a trademark of Google LLC; the Site is not affiliated with or endorsed by Google.
      </p>
      <h2>5. No warranty</h2>
      <p>
        The Site is provided “as is” without warranties of any kind. Conversion results depend on your browser and device, and
        we do not guarantee that every file will convert or that the Site will always be available.
      </p>
      <h2>6. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for any loss of data, files or profits, or any indirect or
        consequential damages arising from your use of the Site. Always keep a copy of your original files.
      </p>
      <h2>7. Links</h2>
      <p>The Site may link to third-party websites. We are not responsible for their content or practices.</p>
      <h2>8. Changes</h2>
      <p>We may update these Terms at any time. Continued use of the Site after changes means you accept the revised Terms.</p>
      <h2>9. Contact</h2>
      <p>Questions about these Terms? Reach us <ContactLine />. See also our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/disclaimer">Disclaimer</Link>.</p>
    </LegalPage>
  );
}
