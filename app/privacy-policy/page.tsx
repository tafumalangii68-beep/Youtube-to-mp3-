import Link from "next/link";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How YouTube to MP3 handles your data: files are converted in your browser and never uploaded. Learn about storage, cookies and your rights.",
  path: "/privacy-policy",
});

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" image="privacy">
      <h2>Summary</h2>
      <p>
        {siteConfig.name} is designed to collect as little information as possible. <strong>The files you convert are processed
        entirely inside your web browser and are never uploaded to our servers.</strong>
      </p>
      <h2>Files you convert</h2>
      <p>
        When you choose a file, it is read and converted locally on your device using your browser’s built-in audio decoder
        and a JavaScript MP3 encoder. We never receive, store, view or share your files or their content. Converted files exist
        only in your browser’s memory until you download them or close the page.
      </p>
      <h2>Information stored on your device</h2>
      <ul>
        <li><strong>Theme preference</strong> (light or dark), stored in your browser’s local storage.</li>
        <li><strong>Cookie consent choice</strong>, stored in local storage so we don’t ask again.</li>
      </ul>
      <p>You can clear this data at any time through your browser settings or change your choice in <em>Cookie Settings</em> in the footer.</p>
      <h2>Cookies, analytics and advertising</h2>
      <p>
        We do not currently use analytics, advertising or tracking cookies. If this changes, we will update this policy and
        only load such services after you give consent through Cookie Settings.
      </p>
      <h2>Server logs</h2>
      <p>
        Like any website, our hosting provider may automatically record technical information such as IP address, browser
        type and pages requested, for security and reliability. These logs are not used to identify you.
      </p>
      <h2>Third-party content</h2>
      <p>
        If you use the “Check a YouTube link” feature, your browser loads the video thumbnail directly from YouTube’s image
        servers (i.ytimg.com), which are subject to Google’s privacy policy. No other data is sent.
      </p>
      <h2>Contacting us</h2>
      <p>If you email us, we use your message and address only to reply to you.</p>
      <h2>Children</h2>
      <p>This website is not directed at children under 13, and we do not knowingly collect personal information from them.</p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or CCPA), you may have rights to access, correct or delete
        personal data. Because we hold almost no personal data, most requests can be handled by clearing your browser storage.
        For anything else, contact us <ContactLine />.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last revised. See also our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.</p>
    </LegalPage>
  );
}
