import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Author card with photo, name, role and bio. Renders nothing if no author name is configured. */
export function AuthorBox({ heading = "About the Author", showLink = true }: { heading?: string; showLink?: boolean }) {
  const { name, role, image, bio } = siteConfig.owner;
  if (!name) return null;
  return (
    <aside aria-label={heading} className="card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:items-start sm:p-8 sm:text-left">
      {image && (
        <Image
          src={image}
          alt={`Photo of ${name}`}
          width={112}
          height={112}
          className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-accent-soft sm:h-28 sm:w-28"
        />
      )}
      <div>
        <p className="text-xs font-semibold tracking-wider text-ember uppercase">{heading}</p>
        <h2 className="mt-1 font-display text-xl font-bold text-fg">{name}</h2>
        {role && <p className="text-sm font-medium text-muted">{role}</p>}
        {bio && <p className="mt-3 text-[15px] leading-7 text-muted">{bio}</p>}
        {showLink && (
          <Link href="/about#author" className="mt-3 inline-block text-sm font-semibold text-ember hover:underline">
            More about {name.split(" ")[0]} →
          </Link>
        )}
      </div>
    </aside>
  );
}
