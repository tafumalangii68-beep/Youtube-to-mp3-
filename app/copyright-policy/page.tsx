import { ContactLine, LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Copyright Policy",
  description: "Our commitment to respecting copyright: YouTube to MP3 converts only local files you are authorized to use and never downloads from YouTube.",
  path: "/copyright-policy",
});

export default function Page() {
  return (
    <LegalPage title="Copyright Policy" path="/copyright-policy">
      <h2>Our approach</h2>
      <p>
        {siteConfig.name} respects the rights of artists, creators and copyright owners. Our tools are built for converting
        files you already have the right to use — your own recordings, videos you created, royalty-free or licensed audio.
      </p>
      <h2>What we do not do</h2>
      <ul>
        <li>We do not download, stream-rip or cache videos or audio from YouTube or any other platform.</li>
        <li>We do not host, index or distribute any copyrighted media.</li>
        <li>We do not circumvent DRM, encryption or other copy-protection measures.</li>
      </ul>
      <p>
        Because conversion happens only on your device, we never receive or store the files you convert. Users are solely
        responsible for ensuring they have the rights to any file they convert.
      </p>
      <h2>Getting audio from your own YouTube videos</h2>
      <p>
        If you are the owner of a YouTube channel, you can download your uploaded videos from YouTube Studio and then convert
        those files here.
      </p>
      <h2>Using licensed and free content correctly</h2>
      <ul>
        <li><strong>Creative Commons:</strong> follow the license terms — many require attribution, and some forbid commercial use or changes.</li>
        <li><strong>Royalty-free libraries:</strong> keep a copy of the license or receipt for the tracks you download.</li>
        <li><strong>Your own recordings:</strong> you can convert them freely, but get permission from other people featured in them before publishing.</li>
        <li><strong>Music in your videos:</strong> owning a video does not always mean you own its background music — check the music license before reusing the audio.</li>
      </ul>
      <h2>Reporting a concern</h2>
      <p>
        If you believe any content on this website itself (text, images or code) infringes your copyright, please contact us{" "}
        <ContactLine /> with: your contact details, a description of the copyrighted work, the URL of the material on our site,
        a statement of good-faith belief that the use is unauthorized, and a statement that the information is accurate and that
        you are the owner or authorized to act on the owner’s behalf. We will review and respond promptly.
      </p>
    </LegalPage>
  );
}
