import Link from "next/link";
import { ArrowRight, AudioWaveform, Calendar, Clock, Headphones, Mic, Video } from "lucide-react";
import { formatDate, readingMinutes, type Post } from "@/lib/blog";
import { SiteImage } from "@/components/SiteImage";

const icons = { video: Video, headphones: Headphones, mic: Mic, waves: AudioWaveform };
const gradients = {
  video: "from-[#e8844a] to-ember",
  headphones: "from-brown to-choco",
  mic: "from-[#9b9d5c] to-olive",
  waves: "from-[#d1573a] to-[#a83a22]",
};

export function PostCover({ post, className = "" }: { post: Post; className?: string }) {
  if (post.image)
    return (
      <div className={`overflow-hidden bg-peach ${className}`}>
        <SiteImage name={post.image} decorative sizes="(max-width: 768px) 100vw, 900px" className="h-full object-cover" />
      </div>
    );
  const Icon = icons[post.icon];
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${gradients[post.icon]} ${className}`} aria-hidden="true">
      <div className="absolute -right-8 -bottom-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -top-10 -left-6 h-32 w-32 rounded-full bg-white/10" />
      <Icon className="relative h-14 w-14 text-white drop-shadow" strokeWidth={1.6} />
      <div className="absolute inset-x-6 bottom-4 flex h-6 items-end gap-[3px] opacity-50">
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className="flex-1 rounded-full bg-white" style={{ height: `${25 + Math.round(Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.4)) * 75)}%` }} />
        ))}
      </div>
    </div>
  );
}

export function PostCard({ post, as: Heading = "h2" }: { post: Post; as?: "h2" | "h3" }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-terra">
      <PostCover post={post} className="h-44" />
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-ember">{post.category}</span>
        <Heading className="mt-3 font-display text-lg leading-snug font-bold text-fg group-hover:text-ember">{post.title}</Heading>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">{post.description}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{readingMinutes(post)} min read</span>
          </span>
          <ArrowRight className="h-4 w-4 text-ember transition group-hover:translate-x-1" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
